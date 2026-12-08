import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { normalizeCart, priceCart, SHIPPING_COUNTRIES } from "@/lib/catalog";

export const runtime = "nodejs";

/**
 * Paiement intégré (page /paiement).
 * POST  { cart }  → crée un PaymentIntent, renvoie clientSecret + lignes recalculées côté serveur.
 * PUT   { id, clientSecret, email, name, phone, shipping } → enregistre les coordonnées sur le PaymentIntent avant confirmation.
 * Les prix ne viennent jamais du navigateur : tout est recalculé depuis lib/catalog.ts.
 */
export async function POST(req: NextRequest) {
  let cart;
  try {
    const body = await req.json();
    cart = normalizeCart(body.cart ?? body);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message || "Panier invalide" }, { status: 400 });
  }
  const priced = priceCart(cart);
  try {
    const pi = await stripe().paymentIntents.create({
      amount: priced.total,
      currency: "eur",
      automatic_payment_methods: { enabled: true },
      description: `Princesse Cosy – ${priced.bundle} peignoir${priced.bundle > 1 ? "s" : ""}`,
      metadata: {
        source: "site",
        cart: JSON.stringify(cart),
        bundle: String(priced.bundle),
        discount: String(priced.discount),
        subtotal: String(priced.subtotal),
      },
    });
    return NextResponse.json({ id: pi.id, clientSecret: pi.client_secret, priced });
  } catch (e) {
    console.error("payment-intent create", (e as Error).message);
    return NextResponse.json({ error: "Impossible de démarrer le paiement. Réessayez dans un instant." }, { status: 500 });
  }
}

interface Details {
  id?: string;
  clientSecret?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  phone?: string;
  shipping?: { line1?: string; line2?: string; postal_code?: string; city?: string; country?: string; state?: string };
}

const clean = (v: unknown, max = 200) => String(v ?? "").trim().slice(0, max);

export async function PUT(req: NextRequest) {
  let d: Details;
  try { d = await req.json(); } catch { return NextResponse.json({ error: "Requête invalide" }, { status: 400 }); }
  const id = clean(d.id, 100);
  if (!/^pi_[A-Za-z0-9]+$/.test(id) || !d.clientSecret) return NextResponse.json({ error: "Paiement introuvable" }, { status: 400 });

  const email = clean(d.email).toLowerCase();
  const name = clean(d.name) || `${clean(d.firstName)} ${clean(d.lastName)}`.trim();
  const phone = clean(d.phone, 40);
  const s = d.shipping ?? {};
  const country = clean(s.country, 2).toUpperCase();
  const errors: string[] = [];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("E-mail invalide");
  if (!name) errors.push("Nom manquant");
  if (!clean(s.line1)) errors.push("Adresse manquante");
  if (!clean(s.postal_code, 20)) errors.push("Code postal manquant");
  if (!clean(s.city, 100)) errors.push("Ville manquante");
  if (!(SHIPPING_COUNTRIES as readonly string[]).includes(country)) errors.push("Pays non livrable");
  if (errors.length) return NextResponse.json({ error: errors.join(", ") }, { status: 400 });

  try {
    const pi = await stripe().paymentIntents.retrieve(id);
    // Seul le navigateur qui a créé le paiement connaît son client_secret.
    if (pi.client_secret !== d.clientSecret) return NextResponse.json({ error: "Paiement introuvable" }, { status: 403 });
    if (pi.status === "succeeded") return NextResponse.json({ ok: true });

    const shipping: Stripe.PaymentIntentUpdateParams.Shipping = {
      name,
      phone: phone || undefined,
      address: {
        line1: clean(s.line1),
        line2: clean(s.line2) || undefined,
        postal_code: clean(s.postal_code, 20),
        city: clean(s.city, 100),
        state: clean(s.state, 100) || undefined,
        country,
      },
    };
    await stripe().paymentIntents.update(id, {
      receipt_email: email,
      shipping,
      metadata: { email, phone, name },
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("payment-intent update", (e as Error).message);
    return NextResponse.json({ error: "Impossible d'enregistrer vos coordonnées. Réessayez." }, { status: 500 });
  }
}
