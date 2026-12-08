"use client";
import { useActionState } from "react";
import Link from "next/link";
import { previewAction, applyAction, type PreviewState } from "./actions";

export function ImportUI() {
  const [prev, doPreview, p1] = useActionState(previewAction, {} as PreviewState);
  const [res, doApply, p2] = useActionState(applyAction, {} as PreviewState);
  const lines = prev.lines ?? [];
  const okCount = lines.filter((l) => l.ok).length;

  if (res.done) {
    return (
      <div className="box">
        <div className="msg ok">{res.done.sent} commande{res.done.sent > 1 ? "s" : ""} marquée{res.done.sent > 1 ? "s" : ""} expédiée{res.done.sent > 1 ? "s" : ""}.</div>
        {res.done.failed.length > 0 && (
          <div className="msg err">Problèmes :<br />{res.done.failed.map((f, i) => <span key={i}>{f}<br /></span>)}</div>
        )}
        <p><Link className="btn" href="/admin">Retour aux commandes</Link> <a className="btn sec" href="/admin/suivi">Nouvel import</a></p>
      </div>
    );
  }

  return (
    <>
      <form action={doPreview} className="box">
        {prev.error && <div className="msg err">{prev.error}</div>}
        <p><label><strong>Fichier du fournisseur</strong> (.xlsx, .xls, .csv)<br /><input type="file" name="file" accept=".xlsx,.xls,.csv,.txt" /></label></p>
        <p className="muted">ou</p>
        <p><label><strong>Collez les lignes</strong> (une par ligne : numéro de commande ou e-mail, puis numéro de suivi)<br />
          <textarea name="pasted" placeholder={"PC-1001  LP123456789CN\nmarie@exemple.fr  YT987654321\n…"} /></label></p>
        <button disabled={p1}>{p1 ? "Analyse…" : "Analyser le fichier"}</button>
      </form>

      {lines.length > 0 && (
        <form action={doApply} className="box" style={{ marginTop: 14 }}>
          <h2 style={{ marginTop: 0 }}>Aperçu — {okCount} / {lines.length} ligne{lines.length > 1 ? "s" : ""} prête{okCount > 1 ? "s" : ""}</h2>
          {res.error && <div className="msg err">{res.error}</div>}
          <table>
            <thead><tr><th></th><th>Commande</th><th>Cliente</th><th>Suivi</th><th>Transporteur</th><th>Remarque</th></tr></thead>
            <tbody>
              {lines.map((l, i) => (
                <tr key={i} style={{ opacity: l.ok ? 1 : 0.6 }}>
                  <td>{l.ok ? "✅" : "⚠️"}</td>
                  <td>{l.orderId ? <Link href={`/admin/commandes/${l.orderId}`}>{l.orderNumber}</Link> : (l.orderNumber || "—")}</td>
                  <td>{l.customer || ""}<br /><span className="muted">{l.email || ""}</span></td>
                  <td><code>{l.tracking || "—"}</code></td>
                  <td>{l.carrier || <span className="muted">auto</span>}</td>
                  <td className="muted">{l.reason || "OK"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <input type="hidden" name="payload" value={JSON.stringify(lines)} />
          <p style={{ marginTop: 12 }}><label><input type="checkbox" name="send" defaultChecked /> Envoyer l&apos;e-mail d&apos;expédition aux {okCount} cliente{okCount > 1 ? "s" : ""}</label></p>
          <button disabled={p2 || okCount === 0}>{p2 ? "Envoi en cours…" : `Valider et envoyer (${okCount})`}</button>
        </form>
      )}
    </>
  );
}
