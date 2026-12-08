import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe, siteUrl } from "@/lib/stripe";
import { normalizeCart, priceCart, SHIPPING_COUNTRIES } from "@/lib/catalog";

export const runtime = "nodejs";

/**
 * Crée une session Stripe Checkout à partir du panier envoyé par le navigateur.
 * Les prix ne viennent jamais du client : tout est recalculé depuis lib/catalog.ts.
 */
export async function POST(req: NextRequest) {
  let cart;
  try {
    cart = normalizeCart(await req.json());
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message || "Panier invalide" }, { status: 400 });
  }
  const priced = priceCart(cart);
  const base = siteUrl();

  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = priced.lines.map((l) => ({
    quantity: l.quantity,
    price_data: {
      currency: "eur",
      unit_amount: l.unitAmount,
      product_data: {
        name: l.name,
        description: l.description,
        images: l.image ? [`${base}${l.image}`] : undefined,
        metadata: { sku: l.sku, kind: l.kind },
      },
    },
  }));

  const discounts: Stripe.Checkout.SessionCreateParams.Discount[] = [];
  if (priced.discount > 0) {
    const coupon = await stripe().coupons.create({
      amount_off: priced.discount,
      currency: "eur",
      duration: "once",
      name: `Lot de ${priced.bundle} peignoirs`,
      max_redemptions: 1,
    });
    discounts.push({ coupon: coupon.id });
  }

  const params: Stripe.Checkout.SessionCreateParams = {
      mode: "payment",
      locale: "fr",
      line_items,
      discounts,
      currency: "eur",
      shipping_address_collection: { allowed_countries: [...SHIPPING_COUNTRIES] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: 0, currency: "eur" },
            display_name: "Livraison offerte",
            delivery_estimate: { minimum: { unit: "week", value: 1 }, maximum: { unit: "week", value: 3 } },
          },
        },
      ],
      phone_number_collection: { enabled: true },
      billing_address_collection: "auto",
      allow_promotion_codes: false,
      submit_type: "pay",
      consent_collection: { terms_of_service: "required" },
      custom_text: {
        terms_of_service_acceptance: { message: `J'accepte les [conditions générales de vente](${base}/cgv) et la [politique de retour](${base}/retours).` },
        shipping_address: { message: "Livraison offerte. Votre peignoir est préparé et arrive sous 2 semaines environ ; vous recevrez un e-mail de suivi dès l'expédition." },
      },
      metadata: {
        cart: JSON.stringify(cart),
        bundle: String(priced.bundle),
        discount: String(priced.discount),
      },
      success_url: `${base}/merci?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/?panier=1`,
      expires_at: Math.floor(Date.now() / 1000) + 60 * 60, // 1 h
  };

  try {
    let session: Stripe.Checkout.Session;
    try {
      session = await stripe().checkout.sessions.create(params);
    } catch (e) {
      // Tant que l'URL des CGV n'est pas renseignée dans le Dashboard Stripe, la case d'acceptation est refusée :
      // on recrée la session sans elle plutôt que de bloquer la vente.
      const msg = (e as Error).message || "";
      if (!/terms of service/i.test(msg)) throw e;
      console.warn("checkout: consentement CGV désactivé —", msg);
      delete params.consent_collection;
      if (params.custom_text) delete params.custom_text.terms_of_service_acceptance;
      session = await stripe().checkout.sessions.create(params);
    }
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("checkout", (e as Error).message, e);
    return NextResponse.json({ error: "Impossible de démarrer le paiement. Réessayez dans un instant." }, { status: 500 });
  }
}
