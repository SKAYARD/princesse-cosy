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
  const es = body.lang === "es";
  const number = String(body.number || "").trim().toUpperCase().replace(/^#/, "");
  const email = String(body.email || "").trim().toLowerCase();
  if (!/^PC-\d{3,8}$/.test(number) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: es ? "Comprueba el número de pedido (ej. PC-1024) y el correo electrónico." : "Vérifiez le numéro de commande (ex. PC-1024) et l'adresse e-mail." }, { status: 400 });
  }
  const rows = (await sql().query("SELECT number, status, created_at, shipped_at, tracking_number, tracking_url, carrier, items, name, country FROM orders WHERE number = $1 AND lower(email) = $2", [number, email])) as OrderRow[];
  if (!rows.length) return NextResponse.json({ error: es ? "Ningún pedido coincide con estos datos." : "Aucune commande ne correspond à ces informations." }, { status: 404 });
  const o = rows[0];
  return NextResponse.json({
    number: o.number,
    status: o.status,
    createdAt: o.created_at,
    shippedAt: o.shipped_at,
    trackingNumber: o.tracking_number,
    trackingUrl: o.tracking_url || (o.tracking_number ? `https://t.17track.net/${es ? "es" : "fr"}#nums=${encodeURIComponent(o.tracking_number)}` : null),
    carrier: o.carrier,
    items: o.items.map((i) => ({ name: i.name, quantity: i.quantity, sku: i.sku })),
    firstName: (o.name || "").split(" ")[0],
  });
}
