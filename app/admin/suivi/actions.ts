"use server";
import * as XLSX from "xlsx";
import { requireAdmin } from "@/lib/admin-guard";
import { interpretRows, parsePasted, matchTracking, markShipped, type TrackingRow } from "@/lib/orders";

export interface PreviewLine {
  orderId: number | null;
  orderNumber: string | null;
  email: string | null;
  tracking: string | null;
  carrier: string | null;
  customer: string | null;
  reason: string;
  ok: boolean;
}
export interface PreviewState { lines?: PreviewLine[]; error?: string; done?: { sent: number; failed: string[] } }

function fromFile(buf: ArrayBuffer, name: string): Record<string, unknown>[] {
  const wb = XLSX.read(buf, { type: "array", raw: false });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: "" });
  if (rows.length) return rows;
  // pas d'en-tête : lire en tableau brut
  const arr = XLSX.utils.sheet_to_json<unknown[]>(ws, { header: 1 });
  return arr.filter((r) => r.length).map((r) => Object.fromEntries(r.map((v, i) => [`col${i + 1}`, v])));
}

export async function previewAction(_p: PreviewState, form: FormData): Promise<PreviewState> {
  await requireAdmin();
  let rows: Record<string, unknown>[] = [];
  const file = form.get("file");
  const pasted = String(form.get("pasted") || "").trim();
  try {
    if (file instanceof File && file.size > 0) rows = fromFile(await file.arrayBuffer(), file.name);
    else if (pasted) rows = parsePasted(pasted);
    else return { error: "Déposez le fichier du fournisseur ou collez les lignes." };
  } catch (e) {
    return { error: "Fichier illisible : " + (e as Error).message };
  }
  const interpreted: TrackingRow[] = interpretRows(rows);
  const matched = await matchTracking(interpreted);
  const lines: PreviewLine[] = matched.map((m) => ({
    orderId: m.order?.id ?? null,
    orderNumber: m.order?.number ?? m.orderNumber,
    email: m.order?.email ?? m.email,
    tracking: m.tracking,
    carrier: m.carrier,
    customer: m.order?.name ?? null,
    reason: m.reason,
    ok: !!m.order && !!m.tracking && m.reason !== "Déjà enregistré, e-mail déjà envoyé",
  }));
  return { lines };
}

export async function applyAction(_p: PreviewState, form: FormData): Promise<PreviewState> {
  await requireAdmin();
  const raw = String(form.get("payload") || "[]");
  let lines: PreviewLine[] = [];
  try { lines = JSON.parse(raw); } catch { return { error: "Données invalides" }; }
  const send = form.get("send") === "on";
  let sent = 0;
  const failed: string[] = [];
  for (const l of lines) {
    if (!l.ok || !l.orderId || !l.tracking) continue;
    try {
      const r = await markShipped(l.orderId, { tracking: l.tracking, carrier: l.carrier || "", sendEmail: send });
      if (r.emailError) failed.push(`${l.orderNumber} : ${r.emailError}`);
      else sent++;
    } catch (e) {
      failed.push(`${l.orderNumber} : ${(e as Error).message}`);
    }
  }
  return { done: { sent, failed } };
}
