"use client";
import { useState } from "react";

export function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", order: "", message: "", website: "" });
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Erreur");
      setOk(true);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  if (ok) return <p className="ok">Merci, votre message est bien envoyé. Nous vous répondons sous un jour ouvré.</p>;
  return (
    <form onSubmit={submit}>
      {err && <p className="er">{err}</p>}
      <input value={f.name} onChange={set("name")} placeholder="Nom" autoComplete="name" />
      <input type="email" value={f.email} onChange={set("email")} placeholder="E-mail *" autoComplete="email" required />
      <input value={f.order} onChange={set("order")} placeholder="Numéro de commande (si vous en avez un)" />
      <textarea value={f.message} onChange={set("message")} placeholder="Message *" required />
      <input value={f.website} onChange={set("website")} tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: -9999, width: 1, height: 1 }} aria-hidden="true" />
      <button disabled={busy}>{busy ? "Envoi…" : "Envoyer le message"}</button>
    </form>
  );
}
