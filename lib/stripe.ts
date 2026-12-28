import { PRIMARY_SITE } from "@/lib/site";
import Stripe from "stripe";

let client: Stripe | null = null;
export function stripe(): Stripe {
  if (client) return client;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY manquant");
  client = new Stripe(key, { typescript: true });
  return client;
}

export function siteUrl(): string {
  return process.env.NODE_ENV === "development" ? "http://localhost:3000" : PRIMARY_SITE;
}
