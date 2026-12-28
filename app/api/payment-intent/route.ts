import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { normalizeCart, priceCart, SHIPPING_COUNTRIES } from "@/lib/catalog";
import { isLang } from "@/lib/i18n";

export const runtime = "nodejs";

interface Body {
  cart?: unknown;
  email?: string;
  name?: string;
  phone?: string;
  shipping?: { line1?: string; line2?: string; postal_code?: string; city?: string; country?: string; state?: string };
  lang?: string;
}
const clean = (v: unknown, max = 200) => String(v ?? "").trim().slice(0, max);

/**
 * Page de paiement intégrée (/paiement), mode différé :
 * POST { cart, email, name, phone, shipping } → crée le PaymentIntent au moment où le client valide.
 * Les prix ne viennent jamais du navigateur : tout est recalculé depuis lib/catalog.ts.
 */
export async function POST(req: NextRequest) {
  let body: Body;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Requête invalide" }, { status: 400 }); }

  let cart;
  try { cart = normalizeCart(body.cart); } catch (e) { return NextResponse.json({ error: (e as Error).message || "Panier invalide" }, { status: 400 }); }
  const priced = priceCart(cart);
  const lang = isLang(body.lang) ? body.lang : "fr";
  const site = siteFromRequest(req);

  const email = clean(body.email).toLowerCase();
  const name = clean(body.name);
  const phone = clean(body.phone, 40);
  const s = body.shipping ?? {};
  const country = clean(s.country, 2).toUpperCase();
  const errors: string[] = [];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("E-mail invalide");
  if (!name) errors.push("Nom manquant");
  if (!clean(s.line1)) errors.push("Adresse manquante");
  if (!clean(s.postal_code, 20)) errors.push("Code postal manquant");
  if (!clean(s.city, 100)) errors.push("Ville manquante");
  if (!(SHIPPING_COUNTRIES as readonly string[]).includes(country)) errors.push("Pays non livrable");
  if (errors.length) return NextResponse.json({ error: errors.join(", ") }, { status: 400 });

  const shipping = {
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

  try {
    const pi = await stripe().paymentIntents.create({
      amount: priced.total,
      currency: "eur",
      automatic_payment_methods: { enabled: true },
      receipt_email: email,
      // L'adresse est posée par Stripe.js à la confirmation (Address Element / confirmParams.shipping) ;
      // elle est aussi gardée en métadonnée par sécurité.
      description: `Princesse Cosy – ${priced.bundle} peignoir${priced.bundle > 1 ? "s" : ""}`,
      metadata: {
        source: "site",
        cart: JSON.stringify(cart),
        bundle: String(priced.bundle),
        discount: String(priced.discount),
        subtotal: String(priced.subtotal),
        email, name, phone, lang, site,
        shipping: JSON.stringify(shipping),
      },
    });
    return NextResponse.json({ id: pi.id, clientSecret: pi.client_secret });
  } catch (e) {
    console.error("payment-intent create", (e as Error).message);
    return NextResponse.json({ error: "Impossible de démarrer le paiement. Réessayez dans un instant." }, { status: 500 });
  }
}

const KNOWN_SITES = ["https://www.princessecosy.fr", "https://www.princessecosy.com", "https://princesse-cosy.vercel.app"];
function siteFromRequest(req: Request): string {
  const o = (req.headers.get("origin") || "").replace(/\/$/, "");
  return KNOWN_SITES.includes(o) ? o : "";
}
