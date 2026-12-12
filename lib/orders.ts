import { sql, type OrderRow, type OrderStatus } from "./db";
import { shippedEmail, sendMail } from "./email";

export async function listOrders(opts: { status?: string; q?: string; limit?: number } = {}): Promise<OrderRow[]> {
  const where: string[] = [];
  const params: unknown[] = [];
  if (opts.status && opts.status !== "all") {
    params.push(opts.status);
    where.push(`status = $${params.length}`);
  }
  if (opts.q) {
    params.push(`%${opts.q.trim()}%`);
    where.push(`(number ILIKE $${params.length} OR email ILIKE $${params.length} OR name ILIKE $${params.length} OR tracking_number ILIKE $${params.length})`);
  }
  const limit = Math.min(500, opts.limit ?? 200);
  const rows = (await sql().query(`SELECT * FROM orders ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY created_at DESC LIMIT ${limit}`, params)) as OrderRow[];
  return rows;
}

export async function getOrder(id: number): Promise<OrderRow | null> {
  const rows = (await sql().query("SELECT * FROM orders WHERE id = $1", [id])) as OrderRow[];
  return rows[0] ?? null;
}

export async function getEvents(id: number) {
  return (await sql().query("SELECT type, payload, created_at FROM order_events WHERE order_id = $1 ORDER BY created_at DESC", [id])) as Array<{ type: string; payload: Record<string, unknown> | null; created_at: string }>;
}

export async function countByStatus(): Promise<Record<string, number>> {
  const rows = (await sql().query("SELECT status, count(*)::int AS n FROM orders GROUP BY status")) as Array<{ status: string; n: number }>;
  return Object.fromEntries(rows.map((r) => [r.status, r.n]));
}

/** Plusieurs numéros (colis séparés) peuvent être donnés séparés par virgule, « + » ou espace. */
export function trackingNumbers(number: string): string[] {
  return number.split(/[,+;\s]+/).map((x) => x.trim()).filter(Boolean);
}

export function trackingUrlFor(number: string, carrier?: string | null): string {
  const parts = trackingNumbers(number);
  if (parts.length > 1) return `https://t.17track.net/fr#nums=${parts.map(encodeURIComponent).join(",")}`;
  const n = encodeURIComponent(number.trim());
  const c = (carrier || "").toLowerCase();
  if (c.includes("colissimo") || c.includes("la poste")) return `https://www.laposte.fr/outils/suivre-vos-envois?code=${n}`;
  if (c.includes("chronopost")) return `https://www.chronopost.fr/tracking-no-cms/suivi-page?listeNumerosLT=${n}`;
  if (c.includes("mondial")) return `https://www.mondialrelay.fr/suivi-de-colis/?numeroExpedition=${n}`;
  if (c.includes("dhl")) return `https://www.dhl.com/fr-fr/home/tracking.html?tracking-id=${n}`;
  if (c.includes("ups")) return `https://www.ups.com/track?loc=fr_FR&tracknum=${n}`;
  if (c.includes("fedex")) return `https://www.fedex.com/fedextrack/?trknbr=${n}`;
  if (c.includes("gls")) return `https://gls-group.eu/FR/fr/suivi-colis?match=${n}`;
  if (c.includes("dpd")) return `https://www.dpd.fr/trace/${n}`;
  return `https://t.17track.net/fr#nums=${n}`;
}

/** Enregistre le suivi, passe la commande en « expédiée » et envoie l'e-mail au client. */
export async function markShipped(id: number, data: { tracking: string; carrier?: string; url?: string; sendEmail: boolean }): Promise<{ order: OrderRow; emailId: string | null; emailError: string | null }> {
  const q = sql();
  const tracking = data.tracking.trim();
  const carrier = (data.carrier || "").trim() || null;
  const url = (data.url || "").trim() || trackingUrlFor(tracking, carrier);
  const rows = (await q.query(
    "UPDATE orders SET tracking_number = $2, carrier = $3, tracking_url = $4, status = CASE WHEN status IN ('paid','shipped') THEN 'shipped' ELSE status END, shipped_at = COALESCE(shipped_at, now()) WHERE id = $1 RETURNING *",
    [id, tracking, carrier, url],
  )) as OrderRow[];
  const order = rows[0];
  if (!order) throw new Error("Commande introuvable");
  await q.query("INSERT INTO order_events (order_id, type, payload) VALUES ($1, 'shipped', $2)", [id, JSON.stringify({ tracking, carrier, url })]);
  let emailId: string | null = null;
  let emailError: string | null = null;
  if (data.sendEmail) {
    try {
      emailId = await sendMail(order.email, shippedEmail(order));
      await q.query("INSERT INTO order_events (order_id, type, payload) VALUES ($1, 'email_shipped', $2)", [id, JSON.stringify({ id: emailId })]);
    } catch (e) {
      emailError = (e as Error).message;
      await q.query("INSERT INTO order_events (order_id, type, payload) VALUES ($1, 'email_shipped_failed', $2)", [id, JSON.stringify({ error: emailError })]);
    }
  }
  return { order, emailId, emailError };
}

export async function setStatus(id: number, status: OrderStatus) {
  await sql().query("UPDATE orders SET status = $2 WHERE id = $1", [id, status]);
  await sql().query("INSERT INTO order_events (order_id, type, payload) VALUES ($1, 'status', $2)", [id, JSON.stringify({ status })]);
}

export async function setNotes(id: number, notes: string) {
  await sql().query("UPDATE orders SET notes = $2 WHERE id = $1", [id, notes.slice(0, 4000)]);
}

/* ---------- Import d'un fichier de suivi fournisseur ---------- */
export interface TrackingRow {
  raw: Record<string, string>;
  orderNumber: string | null;
  email: string | null;
  tracking: string | null;
  carrier: string | null;
}

const ORDER_RE = /\bPC-?\s?(\d{3,8})\b/i;

/** Devine les colonnes d'un tableau (en-têtes variés : fournisseur chinois, Excel, CSV…). */
export function interpretRows(rows: Record<string, unknown>[]): TrackingRow[] {
  return rows.map((r) => {
    const raw: Record<string, string> = {};
    for (const [k, v] of Object.entries(r)) raw[String(k)] = v == null ? "" : String(v).trim();
    const entries = Object.entries(raw);
    const pick = (test: (k: string, v: string) => boolean) => entries.find(([k, v]) => v && test(k.toLowerCase(), v))?.[1] ?? null;

    let orderNumber: string | null = null;
    for (const [, v] of entries) {
      const m = v.match(ORDER_RE);
      if (m) {
        orderNumber = `PC-${m[1]}`;
        break;
      }
    }
    if (!orderNumber) {
      const v = pick((k) => /order|commande|n°|numero|numéro|ref/.test(k) && !/track|suivi|tracking/.test(k));
      if (v && /^\d{3,8}$/.test(v)) orderNumber = `PC-${v}`;
    }
    const email = pick((k, v) => /mail|courriel/.test(k) || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
    const tracking =
      pick((k) => /track|suivi|tracking|waybill|awb|logistic|express no|colis|parcel|运单|单号/.test(k)) ??
      pick((k, v) => !/order|commande|mail|phone|tel|name|nom|address|adresse|price|prix|qty|quant|date/.test(k) && /^[A-Z0-9]{8,30}$/i.test(v) && /\d/.test(v) && v.toUpperCase() !== orderNumber);
    const carrier = pick((k) => /carrier|transporteur|courier|logistics|company|service|channel|物流/.test(k) && !/track|no|number/.test(k));
    return { raw, orderNumber, email: email ? email.toLowerCase() : null, tracking, carrier };
  });
}

/** Lit un collage texte libre : une ligne = « PC-1024 ; LP123456789CN » (séparateurs , ; tab espace). */
export function parsePasted(text: string): Record<string, string>[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const parts = l.split(/[;,\t]+|\s{2,}|\s+/).filter(Boolean);
      const o: Record<string, string> = {};
      parts.forEach((p, i) => (o[`col${i + 1}`] = p));
      return o;
    });
}

export async function matchTracking(rows: TrackingRow[]): Promise<Array<TrackingRow & { order: OrderRow | null; reason: string }>> {
  const q = sql();
  const out = [];
  for (const r of rows) {
    let order: OrderRow | null = null;
    let reason = "";
    if (!r.tracking) reason = "Numéro de suivi introuvable sur la ligne";
    else if (r.orderNumber) {
      const rows = (await q.query("SELECT * FROM orders WHERE number = $1", [r.orderNumber])) as OrderRow[];
      order = rows[0] ?? null;
      if (!order) reason = `Commande ${r.orderNumber} inconnue`;
    } else if (r.email) {
      const rows = (await q.query("SELECT * FROM orders WHERE lower(email) = $1 AND status = 'paid' ORDER BY created_at DESC", [r.email])) as OrderRow[];
      if (rows.length === 1) order = rows[0];
      else reason = rows.length ? `Plusieurs commandes en attente pour ${r.email} : précisez le numéro` : `Aucune commande en attente pour ${r.email}`;
    } else reason = "Ni numéro de commande ni e-mail sur la ligne";
    if (order && order.tracking_number && order.tracking_number !== r.tracking) reason = `Déjà expédiée avec le suivi ${order.tracking_number} (sera remplacé)`;
    else if (order && order.tracking_number === r.tracking) reason = "Déjà enregistré, e-mail déjà envoyé";
    out.push({ ...r, order, reason });
  }
  return out;
}
