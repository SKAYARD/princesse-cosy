import { NextRequest, NextResponse } from "next/server";
import { sql, ensureSchema } from "@/lib/db";
import { apiAuthorized } from "@/lib/api-auth";

export const runtime = "nodejs";

/** Outils de maintenance (accès technique uniquement). */
export async function GET(req: NextRequest) {
  if (!apiAuthorized(req)) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  await ensureSchema();
  const q = sql();
  const byDay = await q.query(`SELECT to_char(created_at AT TIME ZONE 'Europe/Paris','YYYY-MM-DD HH24') AS hour, type, count(*)::int AS n, count(DISTINCT sid)::int AS sids FROM hits GROUP BY 1,2 ORDER BY 1,2`);
  const bySource = await q.query(`SELECT source, count(*)::int AS n, count(DISTINCT sid)::int AS sids FROM hits WHERE type='view' GROUP BY 1 ORDER BY n DESC`);
  const byPath = await q.query(`SELECT path, count(*)::int AS n FROM hits WHERE type='view' GROUP BY 1 ORDER BY n DESC LIMIT 20`);
  const topSids = await q.query(`SELECT sid, count(*)::int AS n, min(created_at) AS first, max(created_at) AS last, bool_or(ua_mobile) AS mobile FROM hits GROUP BY 1 ORDER BY n DESC LIMIT 15`);
  const live = await q.query(`SELECT count(DISTINCT sid)::int AS n FROM hits WHERE created_at >= now() - interval '5 minutes'`);
  const orders = await q.query(`SELECT id, number, email, status, total, created_at FROM orders ORDER BY id`);
  const today = `((now() AT TIME ZONE 'Europe/Paris')::date::timestamp AT TIME ZONE 'Europe/Paris')`;
  const todaySource = await q.query(`SELECT source, count(DISTINCT sid)::int AS sids, count(*)::int AS views FROM hits WHERE type='view' AND created_at >= ${today} GROUP BY 1 ORDER BY sids DESC`);
  const todayDepth = await q.query(`WITH s AS (SELECT sid, count(*) AS n FROM hits WHERE type='view' AND created_at >= ${today} GROUP BY 1) SELECT count(*) FILTER (WHERE n=1)::int AS one_page, count(*) FILTER (WHERE n>1)::int AS multi FROM s`);
  const todayUa = await q.query(`SELECT substring(coalesce(ua,'(inconnu)') from 1 for 60) AS ua, count(DISTINCT sid)::int AS sids FROM hits WHERE type='view' AND created_at >= ${today} GROUP BY 1 ORDER BY sids DESC LIMIT 12`);
  const todayLang = await q.query(`SELECT coalesce(lang,'?') AS lang, count(DISTINCT sid)::int AS sids FROM hits WHERE type='view' AND created_at >= ${today} GROUP BY 1 ORDER BY sids DESC LIMIT 8`);
  return NextResponse.json({ byDay, bySource, byPath, topSids, live, orders, todaySource, todayDepth, todayUa, todayLang });
}

export async function POST(req: NextRequest) {
  if (!apiAuthorized(req)) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  await ensureSchema();
  const q = sql();
  const body = await req.json().catch(() => ({}));
  const action = String(body.action || "");
  if (action === "delete_orders") {
    const numbers: string[] = Array.isArray(body.numbers) ? body.numbers.map(String) : [];
    if (!numbers.length) return NextResponse.json({ error: "numbers manquant" }, { status: 400 });
    const rows = (await q.query("SELECT id FROM orders WHERE number = ANY($1)", [numbers])) as Array<{ id: number }>;
    const ids = rows.map((r) => r.id);
    if (ids.length) {
      await q.query("DELETE FROM order_events WHERE order_id = ANY($1)", [ids]);
      await q.query("DELETE FROM orders WHERE id = ANY($1)", [ids]);
    }
    if (body.resetSequence) {
      const [m] = (await q.query("SELECT coalesce(max(substring(number from 4)::int), 1000) AS mx FROM orders")) as Array<{ mx: number }>;
      await q.query("SELECT setval('order_number_seq', $1, true)", [Math.max(1000, Number(m.mx))]);
    }
    return NextResponse.json({ deleted: ids.length });
  }
  if (action === "delete_hits_before") {
    const before = String(body.before || "");
    if (!/^\d{4}-\d{2}-\d{2}T/.test(before)) return NextResponse.json({ error: "before invalide" }, { status: 400 });
    const r = (await q.query("WITH d AS (DELETE FROM hits WHERE created_at < $1 RETURNING 1) SELECT count(*)::int AS n FROM d", [before])) as Array<{ n: number }>;
    return NextResponse.json({ deleted: r[0].n });
  }
  if (action === "delete_hits_sids") {
    const sids: string[] = Array.isArray(body.sids) ? body.sids.map(String) : [];
    const r = (await q.query("WITH d AS (DELETE FROM hits WHERE sid = ANY($1) RETURNING 1) SELECT count(*)::int AS n FROM d", [sids])) as Array<{ n: number }>;
    return NextResponse.json({ deleted: r[0].n });
  }
  return NextResponse.json({ error: "action inconnue" }, { status: 400 });
}
