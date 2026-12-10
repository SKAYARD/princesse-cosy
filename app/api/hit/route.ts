import { NextRequest, NextResponse } from "next/server";
import { sql, ensureSchema } from "@/lib/db";

export const runtime = "nodejs";

const TYPES = new Set(["view", "add_to_cart", "begin_checkout"]);

/** Classe la source de trafic à partir du référent et des paramètres utm/ref. */
function sourceOf(ref: string, qs: string): string {
  const q = new URLSearchParams(qs);
  const utm = (q.get("utm_source") || q.get("ref") || "").toLowerCase();
  const r = ref.toLowerCase();
  const t = utm || r;
  if (!t) return "direct";
  if (/tiktok/.test(t)) return "tiktok";
  if (/instagram|ig\b|l\.instagram/.test(t)) return "instagram";
  if (/facebook|fb\.|l\.facebook|messenger/.test(t)) return "facebook";
  if (/youtube|youtu\.be/.test(t)) return "youtube";
  if (/snapchat/.test(t)) return "snapchat";
  if (/pinterest/.test(t)) return "pinterest";
  if (/google/.test(t)) return "google";
  if (/bing|duckduckgo|qwant|yahoo/.test(t)) return "recherche";
  if (utm) return utm.slice(0, 40);
  try { return new URL(ref).hostname.replace(/^www\./, "").slice(0, 40); } catch { return "autre"; }
}

export async function POST(req: NextRequest) {
  let d: { type?: string; sid?: string; path?: string; ref?: string; qs?: string; value?: number; sw?: number; lang?: string };
  try { d = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const type = String(d.type || "");
  const sid = String(d.sid || "").slice(0, 40);
  if (!TYPES.has(type) || !/^[a-z0-9]{8,40}$/.test(sid)) return NextResponse.json({ ok: false }, { status: 400 });
  const path = String(d.path || "/").slice(0, 200);
  if (path.startsWith("/admin")) return NextResponse.json({ ok: true });
  const ref = String(d.ref || "").slice(0, 300);
  const ua = req.headers.get("user-agent") || "";
  // Robots et outils : exclus (ils n'exécutent normalement pas le JS, mais certains le font).
  if (!ua || /bot|crawl|spider|preview|vercel-screenshot|lighthouse|headless|facebookexternalhit|facebookcatalog|meta-externalagent|bytespider|petalbot|semrush|ahrefs|mj12|dataforseo|python|curl|wget|java\/|okhttp|axios|node-fetch|go-http|scrapy|phantom|slurp|applebot|duckduck|yandex|baidu|bingpreview|google-read-aloud|mediapartners|adsbot|pingdom|uptime|monitor/i.test(ua)) return NextResponse.json({ ok: true });
  const mobile = /Mobi|Android|iPhone/i.test(ua);
  const value = Number.isFinite(Number(d.value)) ? Math.round(Number(d.value)) : null;
  try {
    await ensureSchema();
    await sql().query("INSERT INTO hits (type, sid, path, ref, source, value, ua_mobile, ua, lang) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)", [type, sid, path, ref || null, sourceOf(ref, String(d.qs || "")), value, mobile, ua.slice(0, 300), String(d.lang || "").slice(0, 20)]);
  } catch (e) { console.error("hit", e); }
  return NextResponse.json({ ok: true });
}
