"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang-context";
import { lineName, LOCALE } from "@/lib/i18n";

interface Res { number: string; status: string; createdAt: string; shippedAt: string | null; trackingNumber: string | null; trackingUrl: string | null; carrier: string | null; items: { name: string; quantity: number; sku?: string }[]; firstName: string }

const STEP: Record<string, number> = { paid: 1, shipped: 2, delivered: 3 };

export function TrackForm() {
  const { lang, t } = useLang();
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<Res | null>(null);
  useEffect(() => {
    try {
      const q = new URLSearchParams(location.search);
      if (q.get("commande")) setNumber(q.get("commande")!);
      if (q.get("email")) setEmail(q.get("email")!);
    } catch {}
  }, []);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(""); setRes(null);
    try {
      const r = await fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ number, email, lang }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || t.error);
      setRes(j);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  const s = res ? STEP[res.status] ?? 0 : 0;
  return (
    <>
      <form onSubmit={submit}>
        <input value={number} onChange={(e) => setNumber(e.target.value)} placeholder={t.orderNumberPh} required autoComplete="off" />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailPh} required autoComplete="email" />
        <button disabled={busy}>{busy ? t.searching : t.seeOrder}</button>
      </form>
      {err && <p className="er" style={{ marginTop: 10 }}>{err}</p>}
      {res && (
        <div style={{ marginTop: 14 }}>
          <p><strong>{t.order} {res.number}</strong> · {t.placedOn} {new Date(res.createdAt).toLocaleDateString(LOCALE[lang], { dateStyle: "long" })}</p>
          <p>{res.items.map((i) => `${i.quantity > 1 ? i.quantity + " × " : ""}${lineName(i.sku || "", lang)?.name ?? i.name}`).join(", ")}</p>
          {res.status === "cancelled" || res.status === "refunded" ? (
            <p className="er">{res.status === "refunded" ? t.refunded : t.cancelled}</p>
          ) : (
            <div className="tl2">
              <div className={s >= 1 ? "on" : ""}><i>✓</i><span><strong>{t.tr1[0]}</strong>{t.tr1[1]}</span></div>
              <div className={s >= 2 ? "on" : ""}><i>{s >= 2 ? "✓" : "2"}</i><span><strong>{t.tr2}</strong> {s >= 2 ? <>{t.handedOn}{res.shippedAt ? ` ${t.on} ${new Date(res.shippedAt).toLocaleDateString(LOCALE[lang])}` : ""}{res.carrier ? ` (${res.carrier})` : ""}. {res.trackingNumber && <>{t.tracking} <strong>{res.trackingNumber}</strong>{res.trackingUrl && <> — <a href={res.trackingUrl} target="_blank" rel="noreferrer">{t.followParcel}</a></>}</>}</> : t.tr2wait}</span></div>
              <div className={s >= 3 ? "on" : ""}><i>{s >= 3 ? "✓" : "3"}</i><span><strong>{t.tr3}</strong> {s >= 3 ? t.enjoy : t.tr3wait}</span></div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
