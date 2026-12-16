import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-guard";
import { getOrder, getEvents } from "@/lib/orders";
import { euros } from "@/lib/catalog";
import { ShipForm, StatusForm, NotesForm, ResendForm } from "./forms";

export const dynamic = "force-dynamic";

const EV: Record<string, string> = {
  created: "Commande créée (paiement Stripe confirmé)",
  email_confirmation: "E-mail de confirmation envoyé",
  email_confirmation_failed: "Échec de l'e-mail de confirmation",
  shipped: "Suivi enregistré",
  email_shipped: "E-mail d'expédition envoyé",
  email_shipped_failed: "Échec de l'e-mail d'expédition",
  status: "Statut modifié",
};

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isFinite(id)) notFound();
  const o = await getOrder(id);
  if (!o) notFound();
  const events = await getEvents(id);
  const a = (o.shipping ?? {}) as Record<string, string>;
  return (
    <>
      <p><Link href="/admin">‹ Toutes les commandes</Link></p>
      <h1>Commande {o.number} <span className={`st ${o.status}`} style={{ verticalAlign: "middle", marginLeft: 8 }}>{o.status}</span></h1>
      <p className="muted">
        Passée le {new Date(o.created_at).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" })} ·
        {" "}<a href={`https://dashboard.stripe.com/${process.env.STRIPE_SECRET_KEY?.startsWith("sk_test") ? "test/" : ""}payments/${o.stripe_payment_intent ?? ""}`} target="_blank" rel="noreferrer">Voir le paiement dans Stripe</a>
      </p>
      <div className="grid2">
        <div>
          <div className="box">
            <h2 style={{ marginTop: 0 }}>Articles</h2>
            <table>
              <tbody>
                {o.items.map((it, i) => (
                  <tr key={i}>
                    <td>{it.name}{it.description ? <><br /><span className="muted">{it.description}</span></> : null}</td>
                    <td>× {it.quantity}</td>
                    <td style={{ textAlign: "right" }}>{it.unitAmount === 0 ? "Offert" : euros(it.unitAmount * it.quantity)}</td>
                  </tr>
                ))}
                <tr><td colSpan={2}>Sous-total</td><td style={{ textAlign: "right" }}>{euros(o.subtotal)}</td></tr>
                {o.discount > 0 && <tr><td colSpan={2}>Remise lot</td><td style={{ textAlign: "right" }}>−{euros(o.discount)}</td></tr>}
                <tr><td colSpan={2}>Livraison</td><td style={{ textAlign: "right" }}>{o.shipping_amount ? euros(o.shipping_amount) : "Offerte"}</td></tr>
                <tr><td colSpan={2}><strong>Total payé</strong></td><td style={{ textAlign: "right" }}><strong>{euros(o.total)}</strong></td></tr>
              </tbody>
            </table>
          </div>
          <div className="box" style={{ marginTop: 14 }}>
            <h2 style={{ marginTop: 0 }}>Cliente</h2>
            <p><strong>{o.name}</strong></p>
            <p><a href={`mailto:${o.email}`}>{o.email}</a>{o.phone ? ` · ${o.phone}` : ""}{o.lang && o.lang !== "fr" ? ` · Site ${o.lang.toUpperCase()} (e-mails en ${({ es: "espagnol", it: "italien", de: "allemand", en: "anglais" } as Record<string, string>)[o.lang] ?? o.lang})` : ""}</p>
            <p style={{ marginTop: 10 }}>{[a.line1, a.line2].filter(Boolean).join(", ")}<br />{[a.postal_code, a.city].filter(Boolean).join(" ")}{a.state ? `, ${a.state}` : ""}<br />{a.country}</p>
            <ResendForm id={o.id} hasTracking={!!o.tracking_number} />
          </div>
          <NotesForm id={o.id} notes={o.notes || ""} />
        </div>
        <div>
          <ShipForm id={o.id} tracking={o.tracking_number || ""} carrier={o.carrier || ""} url={o.tracking_url || ""} />
          <div className="box" style={{ marginTop: 14 }}>
            <h2 style={{ marginTop: 0 }}>Statut</h2>
            <StatusForm id={o.id} status={o.status} />
          </div>
          <div className="box" style={{ marginTop: 14 }}>
            <h2 style={{ marginTop: 0 }}>Historique</h2>
            {events.map((e, i) => (
              <p className="ev" key={i}>{new Date(e.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })} · {EV[e.type] || e.type}{e.payload && (e.payload as { tracking?: string }).tracking ? ` (${(e.payload as { tracking?: string }).tracking})` : ""}{e.payload && (e.payload as { error?: string }).error ? ` — ${(e.payload as { error?: string }).error}` : ""}</p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
