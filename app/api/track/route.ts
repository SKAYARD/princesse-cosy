import { NextRequest, NextResponse } from "next/server";
import { sql, ensureSchema, type OrderRow } from "@/lib/db";

export const runtime = "nodejs";

/** Suivi public : numéro de commande + e-mail obligatoires, aucune énumération possible. */
export async function POST(req: NextRequest) {
  await ensureSchema();
  let body: { number?: string; email?: string; lang?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
  const MSG: Record<string, [string, string]> = {
    fr: ["Vérifiez le numéro de commande (ex. PC-1024) et l'adresse e-mail.", "Aucune commande ne correspond à ces informations."],
    es: ["Comprueba el número de pedido (ej. PC-1024) y el correo electrónico.", "Ningún pedido coincide con estos datos."],
    it: ["Controlla il numero d'ordine (es. PC-1024) e l'indirizzo e-mail.", "Nessun ordine corrisponde a questi dati."],
    de: ["Überprüfe die Bestellnummer (z. B. PC-1024) und die E-Mail-Adresse.", "Keine Bestellung passt zu diesen Angaben."],
    en: ["Check the order number (e.g. PC-1024) and the email address.", "No order matches these details."],
  };
  const lang = typeof body.lang === "string" && MSG[body.lang] ? body.lang : "fr";
  const m = MSG[lang];
  const number = String(body.number || "").trim().toUpperCase().replace(/^#/, "");
  const email = String(body.email || "").trim().toLowerCase();
  if (!/^PC-\d{3,8}$/.test(number) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: m[0] }, { status: 400 });
  }
  const rows = (await sql().query("SELECT number, status, created_at, shipped_at, tracking_number, tracking_url, carrier, items, name, country FROM orders WHERE number = $1 AND lower(email) = $2", [number, email])) as OrderRow[];
  if (!rows.length) return NextResponse.json({ error: m[1] }, { status: 404 });
  const o = rows[0];
  return NextResponse.json({
    number: o.number,
    status: o.status,
    createdAt: o.created_at,
    shippedAt: o.shipped_at,
    trackingNumber: o.tracking_number,
    trackingUrl: o.tracking_url || (o.tracking_number ? `https://t.17track.net/${lang}#nums=${encodeURIComponent(o.tracking_number)}` : null),
    carrier: o.carrier,
    items: o.items.map((i) => ({ name: i.name, quantity: i.quantity, sku: i.sku })),
    firstName: (o.name || "").split(" ")[0],
  });
}
