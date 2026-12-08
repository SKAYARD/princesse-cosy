"use client";
import { useEffect, useState } from "react";

interface Res { number: string; status: string; createdAt: string; shippedAt: string | null; trackingNumber: string | null; trackingUrl: string | null; carrier: string | null; items: { name: string; quantity: number }[]; firstName: string }

const STEP: Record<string, number> = { paid: 1, shipped: 2, delivered: 3 };

export function TrackForm() {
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
      const r = await fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ number, email }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Erreur");
      setRes(j);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  const s = res ? STEP[res.status] ?? 0 : 0;
  return (
    <>
      <form onSubmit={submit}>
        <input value={number} onChange={(e) => setNumber(e.target.value)} placeholder="Numéro de commande (ex. PC-1024)" required autoComplete="off" />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Adresse e-mail" required autoComplete="email" />
        <button disabled={busy}>{busy ? "Recherche…" : "Voir ma commande"}</button>
      </form>
      {err && <p className="er" style={{ marginTop: 10 }}>{err}</p>}
      {res && (
        <div style={{ marginTop: 14 }}>
          <p><strong>Commande {res.number}</strong> · passée le {new Date(res.createdAt).toLocaleDateString("fr-FR", { dateStyle: "long" })}</p>
          <p>{res.items.map((i) => `${i.quantity > 1 ? i.quantity + " × " : ""}${i.name}`).join(", ")}</p>
          {res.status === "cancelled" || res.status === "refunded" ? (
            <p className="er">Cette commande a été {res.status === "refunded" ? "remboursée" : "annulée"}.</p>
          ) : (
            <div className="tl2">
              <div className={s >= 1 ? "on" : ""}><i>✓</i><span><strong>Commande confirmée.</strong> Votre peignoir est réservé dans le lot en cours.</span></div>
              <div className={s >= 2 ? "on" : ""}><i>{s >= 2 ? "✓" : "2"}</i><span><strong>Expédiée.</strong> {s >= 2 ? <>Remise au transporteur{res.shippedAt ? ` le ${new Date(res.shippedAt).toLocaleDateString("fr-FR")}` : ""}{res.carrier ? ` (${res.carrier})` : ""}. {res.trackingNumber && <>Suivi <strong>{res.trackingNumber}</strong>{res.trackingUrl && <> — <a href={res.trackingUrl} target="_blank" rel="noreferrer">suivre le colis</a></>}</>}</> : "Sous 2 semaines : vous recevrez un e-mail avec le numéro de suivi."}</span></div>
              <div className={s >= 3 ? "on" : ""}><i>{s >= 3 ? "✓" : "3"}</i><span><strong>Livrée.</strong> {s >= 3 ? "Bon cocooning !" : "6 à 9 jours ouvrés après l'expédition."}</span></div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
