import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { sql, ensureSchema, nextOrderNumber, type OrderRow } from "@/lib/db";
import { normalizeCart, priceCart } from "@/lib/catalog";
import { isLang } from "@/lib/i18n";
import { confirmationEmail, adminNewOrderEmail, sendMail, ADMIN_EMAIL } from "@/lib/email";

export const runtime = "nodejs";

/** Reçoit les événements Stripe. Seul checkout.session.completed crée une commande. */
export async function POST(req: NextRequest) {
  await ensureSchema();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const sig = req.headers.get("stripe-signature");
  if (!secret || !sig) return NextResponse.json({ error: "Webhook non configuré" }, { status: 400 });

  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(raw, sig, secret);
  } catch (e) {
    return NextResponse.json({ error: `Signature invalide : ${(e as Error).message}` }, { status: 400 });
  }

  const q = sql();
  // Idempotence : un même événement n'est traité qu'une fois.
  const seen = (await q.query("INSERT INTO stripe_events (id, type) VALUES ($1, $2) ON CONFLICT (id) DO NOTHING RETURNING id", [event.id, event.type])) as unknown[];
  if (seen.length === 0) return NextResponse.json({ received: true, duplicate: true });

  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const s = event.data.object as Stripe.Checkout.Session;
      if (s.payment_status === "paid") await createOrder(s);
    } else if (event.type === "payment_intent.succeeded") {
      const pi = event.data.object as Stripe.PaymentIntent;
      if (pi.metadata?.source === "site") await createOrderFromIntent(pi);
    } else if (event.type === "checkout.session.async_payment_failed") {
      // Paiement différé refusé : rien à créer.
    } else if (event.type === "charge.refunded") {
      const ch = event.data.object as Stripe.Charge;
      const pi = typeof ch.payment_intent === "string" ? ch.payment_intent : ch.payment_intent?.id;
      if (pi && ch.refunded) {
        await q.query("UPDATE orders SET status = 'refunded' WHERE stripe_payment_intent = $1 AND status <> 'refunded'", [pi]);
      }
    }
  } catch (e) {
    console.error("webhook", event.type, e);
    // On libère l'événement pour que Stripe réessaie.
    await q.query("DELETE FROM stripe_events WHERE id = $1", [event.id]);
    return NextResponse.json({ error: "Erreur de traitement" }, { status: 500 });
  }
  return NextResponse.json({ received: true });
}

/** Commande issue de la page de paiement intégrée (/paiement). */
async function createOrderFromIntent(intent: Stripe.PaymentIntent) {
  const q = sql();
  const existing = (await q.query("SELECT id FROM orders WHERE stripe_session_id = $1 OR stripe_payment_intent = $1", [intent.id])) as unknown[];
  if (existing.length) return;
  const pi = await stripe().paymentIntents.retrieve(intent.id, { expand: ["latest_charge"] });
  if (pi.status !== "succeeded") return;

  let cart;
  try { cart = normalizeCart(JSON.parse(pi.metadata?.cart || "{}")); } catch { cart = null; }
  const priced = cart ? priceCart(cart) : null;
  const items = priced
    ? priced.lines.map((l) => ({ sku: l.sku, name: l.name, description: l.description, quantity: l.quantity, unitAmount: l.unitAmount, kind: l.kind }))
    : [{ sku: "", name: pi.description || "Commande", quantity: 1, unitAmount: pi.amount, kind: "robe" }];

  const charge = pi.latest_charge && typeof pi.latest_charge !== "string" ? pi.latest_charge : null;
  let metaShip: { name?: string; phone?: string; address?: Stripe.Address } | null = null;
  try { metaShip = pi.metadata?.shipping ? JSON.parse(pi.metadata.shipping) : null; } catch { metaShip = null; }
  const addr = pi.shipping?.address ?? metaShip?.address ?? charge?.billing_details?.address ?? null;
  const name = pi.shipping?.name || metaShip?.name || charge?.billing_details?.name || pi.metadata?.name || null;
  const email = pi.receipt_email || charge?.billing_details?.email || pi.metadata?.email || "";
  const phone = pi.shipping?.phone || metaShip?.phone || charge?.billing_details?.phone || pi.metadata?.phone || null;
  const number = await nextOrderNumber();

  const rows = (await q.query(
    `INSERT INTO orders (number, stripe_session_id, stripe_payment_intent, email, name, phone, shipping, items, subtotal, discount, shipping_amount, total, currency, status, country, lang, site)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,'paid',$14,$15,$16) RETURNING *`,
    [number, pi.id, pi.id, email, name, phone, JSON.stringify(addr ?? {}), JSON.stringify(items),
      priced?.subtotal ?? pi.amount, priced?.discount ?? 0, 0, pi.amount_received || pi.amount, pi.currency || "eur", addr?.country ?? null, isLang(pi.metadata?.lang) ? pi.metadata.lang : "fr", pi.metadata?.site || null],
  )) as OrderRow[];
  const order = rows[0];
  await q.query("INSERT INTO order_events (order_id, type, payload) VALUES ($1, 'created', $2)", [order.id, JSON.stringify({ payment_intent: pi.id, method: charge?.payment_method_details?.type ?? null })]);
  await notify(order);
}

async function notify(order: OrderRow) {
  const q = sql();
  // E-mails : confirmation au client, notification à l'admin. Un échec d'e-mail ne doit pas annuler la commande.
  try {
    const id = await sendMail(order.email, confirmationEmail(order));
    await q.query("INSERT INTO order_events (order_id, type, payload) VALUES ($1, 'email_confirmation', $2)", [order.id, JSON.stringify({ id })]);
  } catch (e) {
    console.error("email confirmation", e);
    await q.query("INSERT INTO order_events (order_id, type, payload) VALUES ($1, 'email_confirmation_failed', $2)", [order.id, JSON.stringify({ error: String(e) })]);
  }
  try {
    await sendMail(ADMIN_EMAIL, adminNewOrderEmail(order), order.email);
  } catch (e) {
    console.error("email admin", e);
  }
}

async function createOrder(session: Stripe.Checkout.Session) {
  const q = sql();
  const existing = (await q.query("SELECT id FROM orders WHERE stripe_session_id = $1", [session.id])) as unknown[];
  if (existing.length) return;

  const full = await stripe().checkout.sessions.retrieve(session.id, { expand: ["line_items", "payment_intent", "shipping_cost.shipping_rate"] });
  let cart;
  try {
    cart = normalizeCart(JSON.parse(full.metadata?.cart || "{}"));
  } catch {
    cart = null;
  }
  const priced = cart ? priceCart(cart) : null;
  const items = priced
    ? priced.lines.map((l) => ({ sku: l.sku, name: l.name, description: l.description, quantity: l.quantity, unitAmount: l.unitAmount, kind: l.kind }))
    : (full.line_items?.data ?? []).map((li) => ({ sku: li.price?.product && typeof li.price.product !== "string" && "metadata" in li.price.product ? String(li.price.product.metadata?.sku || "") : "", name: li.description || "", quantity: li.quantity || 1, unitAmount: li.price?.unit_amount || 0, kind: "robe" }));

  const details = full.collected_information?.shipping_details ?? null;
  const addr = details?.address ?? null;
  const name = details?.name || full.customer_details?.name || null;
  const email = full.customer_details?.email || full.customer_email || "";
  const phone = full.customer_details?.phone || null;
  const pi = typeof full.payment_intent === "string" ? full.payment_intent : full.payment_intent?.id ?? null;
  const number = await nextOrderNumber();

  const rows = (await q.query(
    `INSERT INTO orders (number, stripe_session_id, stripe_payment_intent, email, name, phone, shipping, items, subtotal, discount, shipping_amount, total, currency, status, country)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,'paid',$14) RETURNING *`,
    [
      number,
      full.id,
      pi,
      email,
      name,
      phone,
      JSON.stringify(addr ?? {}),
      JSON.stringify(items),
      full.amount_subtotal ?? priced?.subtotal ?? 0,
      full.total_details?.amount_discount ?? priced?.discount ?? 0,
      full.total_details?.amount_shipping ?? 0,
      full.amount_total ?? priced?.total ?? 0,
      full.currency || "eur",
      addr?.country ?? null,
    ],
  )) as OrderRow[];
  const order = rows[0];
  await q.query("INSERT INTO order_events (order_id, type, payload) VALUES ($1, 'created', $2)", [order.id, JSON.stringify({ session: full.id })]);

  await notify(order);
}
