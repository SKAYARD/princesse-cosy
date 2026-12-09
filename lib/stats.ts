import { sql } from "./db";

export interface DayRow { day: string; views: number; visitors: number; orders: number; revenue: number }
export interface Stats {
  days: number;
  views: number; visitors: number; addToCart: number; checkouts: number; orders: number; revenue: number; avg: number;
  mobileShare: number;
  conv: number; // commandes / visiteurs
  series: DayRow[];
  sources: Array<{ source: string; visitors: number; orders: number }>;
  products: Array<{ name: string; qty: number }>;
  prev: { visitors: number; orders: number; revenue: number };
}

/** Visiteurs actifs : sessions ayant envoyé un événement dans les 5 dernières minutes. */
export async function getLiveVisitors(): Promise<number> {
  const [r] = (await sql().query("SELECT count(DISTINCT sid)::int AS n FROM hits WHERE created_at >= now() - interval '5 minutes'")) as Array<{ n: number }>;
  return r?.n ?? 0;
}

/**
 * days = 0 → « Aujourd'hui » (depuis minuit, heure de Paris), série par heure, comparaison avec hier.
 * days ≥ 1 → N derniers jours, série par jour.
 */
export async function getStats(days: number): Promise<Stats> {
  const q = sql();
  const today = days === 0;
  const parisMidnight = `((now() AT TIME ZONE 'Europe/Paris')::date::timestamp AT TIME ZONE 'Europe/Paris')`;
  const since = today ? parisMidnight : `now() - interval '${days} days'`;
  const prevSince = today ? `(${parisMidnight} - interval '1 day')` : `now() - interval '${days * 2} days'`;
  const [h] = (await q.query(`
    SELECT
      count(*) FILTER (WHERE type='view')::int AS views,
      count(DISTINCT sid) FILTER (WHERE type='view')::int AS visitors,
      count(DISTINCT sid) FILTER (WHERE type='add_to_cart')::int AS add_to_cart,
      count(DISTINCT sid) FILTER (WHERE type='begin_checkout')::int AS checkouts,
      count(DISTINCT sid) FILTER (WHERE type='view' AND ua_mobile)::int AS mobile
    FROM hits WHERE created_at >= ${since}`)) as Array<Record<string, number>>;
  const [o] = (await q.query(`SELECT count(*)::int AS n, coalesce(sum(total),0)::int AS revenue FROM orders WHERE created_at >= ${since} AND status NOT IN ('cancelled','refunded')`)) as Array<{ n: number; revenue: number }>;
  const [ph] = (await q.query(`SELECT count(DISTINCT sid) FILTER (WHERE type='view')::int AS visitors FROM hits WHERE created_at >= ${prevSince} AND created_at < ${since}`)) as Array<{ visitors: number }>;
  const [po] = (await q.query(`SELECT count(*)::int AS n, coalesce(sum(total),0)::int AS revenue FROM orders WHERE created_at >= ${prevSince} AND created_at < ${since} AND status NOT IN ('cancelled','refunded')`)) as Array<{ n: number; revenue: number }>;
  const series = today
    ? ((await q.query(`
    WITH d AS (SELECT generate_series(0, 23) AS h),
    h AS (SELECT extract(hour FROM created_at AT TIME ZONE 'Europe/Paris')::int AS h, count(*) FILTER (WHERE type='view')::int AS views, count(DISTINCT sid) FILTER (WHERE type='view')::int AS visitors FROM hits WHERE created_at >= ${since} GROUP BY 1),
    o AS (SELECT extract(hour FROM created_at AT TIME ZONE 'Europe/Paris')::int AS h, count(*)::int AS orders, coalesce(sum(total),0)::int AS revenue FROM orders WHERE created_at >= ${since} AND status NOT IN ('cancelled','refunded') GROUP BY 1)
    SELECT lpad(d.h::text, 2, '0') || 'h' AS day, coalesce(h.views,0) AS views, coalesce(h.visitors,0) AS visitors, coalesce(o.orders,0) AS orders, coalesce(o.revenue,0) AS revenue
    FROM d LEFT JOIN h ON h.h=d.h LEFT JOIN o ON o.h=d.h ORDER BY d.h`)) as DayRow[])
    : ((await q.query(`
    WITH d AS (SELECT generate_series((now() AT TIME ZONE 'Europe/Paris')::date - ${days - 1}, (now() AT TIME ZONE 'Europe/Paris')::date, '1 day')::date AS day),
    h AS (SELECT (created_at AT TIME ZONE 'Europe/Paris')::date AS day, count(*) FILTER (WHERE type='view')::int AS views, count(DISTINCT sid) FILTER (WHERE type='view')::int AS visitors FROM hits WHERE created_at >= ${since} GROUP BY 1),
    o AS (SELECT (created_at AT TIME ZONE 'Europe/Paris')::date AS day, count(*)::int AS orders, coalesce(sum(total),0)::int AS revenue FROM orders WHERE created_at >= ${since} AND status NOT IN ('cancelled','refunded') GROUP BY 1)
    SELECT to_char(d.day,'YYYY-MM-DD') AS day, coalesce(h.views,0) AS views, coalesce(h.visitors,0) AS visitors, coalesce(o.orders,0) AS orders, coalesce(o.revenue,0) AS revenue
    FROM d LEFT JOIN h ON h.day=d.day LEFT JOIN o ON o.day=d.day ORDER BY d.day`)) as DayRow[]);
  const sources = (await q.query(`
    WITH first AS (SELECT DISTINCT ON (sid) sid, source FROM hits WHERE created_at >= ${since} ORDER BY sid, created_at),
    buyers AS (SELECT DISTINCT sid FROM hits WHERE type='begin_checkout' AND created_at >= ${since})
    SELECT f.source, count(*)::int AS visitors, count(b.sid)::int AS orders FROM first f LEFT JOIN buyers b ON b.sid=f.sid GROUP BY f.source ORDER BY visitors DESC LIMIT 10`)) as Array<{ source: string; visitors: number; orders: number }>;
  const products = (await q.query(`
    SELECT it->>'name' AS name, sum((it->>'quantity')::int)::int AS qty
    FROM orders, jsonb_array_elements(items) it
    WHERE created_at >= ${since} AND status NOT IN ('cancelled','refunded') AND it->>'kind' IN ('robe','powerbank','addon')
    GROUP BY 1 ORDER BY qty DESC LIMIT 10`)) as Array<{ name: string; qty: number }>;
  const visitors = h.visitors || 0;
  return {
    days, views: h.views || 0, visitors, addToCart: h.add_to_cart || 0, checkouts: h.checkouts || 0,
    orders: o.n, revenue: o.revenue, avg: o.n ? Math.round(o.revenue / o.n) : 0,
    mobileShare: visitors ? Math.round(((h.mobile || 0) / visitors) * 100) : 0,
    conv: visitors ? Math.round((o.n / visitors) * 1000) / 10 : 0,
    series, sources, products, prev: { visitors: ph.visitors || 0, orders: po.n, revenue: po.revenue },
  };
}
