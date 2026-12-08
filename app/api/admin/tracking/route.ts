import { NextRequest, NextResponse } from "next/server";
import { apiAuthorized } from "@/lib/api-auth";
import { interpretRows, matchTracking, markShipped } from "@/lib/orders";
import { ensureSchema } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Import des numéros de suivi (accès technique).
 * Body : { rows: [ { ...colonnes du fichier fournisseur... } ], send: true, dryRun: false }
 * dryRun = aperçu sans rien enregistrer ; send = envoyer l'e-mail d'expédition aux clientes.
 */
export async function POST(req: NextRequest) {
  if (!apiAuthorized(req)) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  await ensureSchema();
  let body: { rows?: Record<string, unknown>[]; send?: boolean; dryRun?: boolean };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "JSON invalide" }, { status: 400 }); }
  const rows = Array.isArray(body.rows) ? body.rows : [];
  if (!rows.length) return NextResponse.json({ error: "Aucune ligne" }, { status: 400 });
  const matched = await matchTracking(interpretRows(rows));
  const preview = matched.map((m) => ({
    orderNumber: m.order?.number ?? m.orderNumber, email: m.order?.email ?? m.email, customer: m.order?.name ?? null,
    tracking: m.tracking, carrier: m.carrier, status: m.order?.status ?? null, reason: m.reason,
    ok: !!m.order && !!m.tracking && m.reason !== "Déjà enregistré, e-mail déjà envoyé",
  }));
  if (body.dryRun) return NextResponse.json({ preview });
  const results: Array<{ orderNumber: string | null; ok: boolean; emailSent: boolean; error?: string }> = [];
  for (let i = 0; i < matched.length; i++) {
    const m = matched[i];
    if (!preview[i].ok || !m.order || !m.tracking) { results.push({ orderNumber: preview[i].orderNumber, ok: false, emailSent: false, error: m.reason }); continue; }
    try {
      const r = await markShipped(m.order.id, { tracking: m.tracking, carrier: m.carrier || "", sendEmail: body.send !== false });
      results.push({ orderNumber: m.order.number, ok: true, emailSent: !!r.emailId, error: r.emailError ?? undefined });
    } catch (e) {
      results.push({ orderNumber: m.order.number, ok: false, emailSent: false, error: (e as Error).message });
    }
  }
  return NextResponse.json({ results });
}
