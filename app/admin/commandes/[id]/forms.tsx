"use client";
import { useActionState } from "react";
import { shipAction, statusAction, notesAction, resendAction, type ActionState } from "./actions";

function Msg({ s }: { s: ActionState }) {
  if (s.error) return <div className="msg err">{s.error}</div>;
  if (s.ok) return <div className="msg ok">{s.ok}</div>;
  return null;
}

export function ShipForm({ id, tracking, carrier, url }: { id: number; tracking: string; carrier: string; url: string }) {
  const [s, act, pending] = useActionState(shipAction, {});
  return (
    <form action={act} className="box">
      <input type="hidden" name="id" value={id} />
      <h2 style={{ marginTop: 0 }}>Expédition</h2>
      <Msg s={s} />
      <p><label>Numéro de suivi<br /><input name="tracking" defaultValue={tracking} required style={{ width: "100%" }} placeholder="LP123456789CN" /></label></p>
      <p><label>Transporteur (facultatif)<br /><input name="carrier" defaultValue={carrier} style={{ width: "100%" }} placeholder="Colissimo, La Poste, Yun Express…" /></label></p>
      <p><label>Lien de suivi (facultatif, sinon généré automatiquement)<br /><input name="url" defaultValue={url} style={{ width: "100%" }} placeholder="https://…" /></label></p>
      <p><label><input type="checkbox" name="send" defaultChecked /> Envoyer l&apos;e-mail « votre peignoir est en route » au client</label></p>
      <button disabled={pending}>{pending ? "Enregistrement…" : tracking ? "Mettre à jour le suivi" : "Marquer comme expédiée"}</button>
    </form>
  );
}

export function StatusForm({ id, status }: { id: number; status: string }) {
  const [s, act, pending] = useActionState(statusAction, {});
  return (
    <form action={act} className="inline" style={{ marginTop: 10 }}>
      <input type="hidden" name="id" value={id} />
      <select name="status" defaultValue={status}>
        <option value="paid">À expédier</option>
        <option value="shipped">Expédiée</option>
        <option value="delivered">Livrée</option>
        <option value="cancelled">Annulée</option>
        <option value="refunded">Remboursée</option>
      </select>
      <button className="sec" disabled={pending}>Changer le statut</button>
      <Msg s={s} />
    </form>
  );
}

export function NotesForm({ id, notes }: { id: number; notes: string }) {
  const [s, act, pending] = useActionState(notesAction, {});
  return (
    <form action={act} className="box" style={{ marginTop: 14 }}>
      <input type="hidden" name="id" value={id} />
      <h2 style={{ marginTop: 0 }}>Notes internes</h2>
      <Msg s={s} />
      <textarea name="notes" defaultValue={notes} placeholder="Échanges avec la cliente, retour, remarque…" />
      <button className="sec" disabled={pending} style={{ marginTop: 8 }}>Enregistrer la note</button>
    </form>
  );
}

export function ResendForm({ id, hasTracking }: { id: number; hasTracking: boolean }) {
  const [s, act, pending] = useActionState(resendAction, {});
  return (
    <form action={act} className="inline" style={{ marginTop: 10 }}>
      <input type="hidden" name="id" value={id} />
      <select name="which" defaultValue="confirmation">
        <option value="confirmation">E-mail de confirmation</option>
        {hasTracking && <option value="shipped">E-mail d&apos;expédition</option>}
      </select>
      <button className="sec" disabled={pending}>Renvoyer</button>
      <Msg s={s} />
    </form>
  );
}
