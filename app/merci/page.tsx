import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ClearCart } from "@/components/ClearCart";
import { sql, type OrderRow } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { euros } from "@/lib/catalog";

export const metadata: Metadata = { title: "Merci pour votre commande", robots: { index: false } };
export const dynamic = "force-dynamic";

async function load(sessionId: string): Promise<{ order: OrderRow | null; email: string | null; total: number | null; paid: boolean }> {
  let order: OrderRow | null = null;
  try {
    const rows = (await sql().query("SELECT * FROM orders WHERE stripe_session_id = $1", [sessionId])) as OrderRow[];
    order = rows[0] ?? null;
  } catch (e) { console.error("merci db", e); }
  if (order) return { order, email: order.email, total: order.total, paid: true };
  try {
    const s = await stripe().checkout.sessions.retrieve(sessionId);
    return { order: null, email: s.customer_details?.email ?? null, total: s.amount_total ?? null, paid: s.payment_status === "paid" };
  } catch { return { order: null, email: null, total: null, paid: false }; }
}

export default async function Merci({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const sid = (await searchParams).session_id || "";
  const ok = /^cs_(test|live)_[A-Za-z0-9]+$/.test(sid);
  const d = ok ? await load(sid) : { order: null, email: null, total: null, paid: false };
  const first = (d.order?.name || "").split(" ")[0];
  return (
    <PageShell title={d.paid ? `Merci${first ? ", " + first : ""} !` : "Commande"} subtitle={d.paid ? "Votre peignoir est réservé dans le lot en cours." : undefined}>
      {d.paid && <ClearCart />}
      {!d.paid ? (
        <div className="card"><p>Nous n&apos;avons pas retrouvé ce paiement. Si vous avez été débité, écrivez-nous : nous vérifions tout de suite.</p></div>
      ) : (
        <>
          <div className="card">
            <h2>Commande {d.order ? d.order.number : "confirmée"}</h2>
            <p>Un e-mail de confirmation {d.email ? <>est envoyé à <strong>{d.email}</strong></> : "vous est envoyé"}. Pensez à vérifier vos courriers indésirables.</p>
            {d.order && (
              <div className="sum"><table><tbody>
                {d.order.items.map((it, i) => <tr key={i}><td>{it.quantity > 1 ? `${it.quantity} × ` : ""}{it.name}</td><td>{it.unitAmount === 0 ? "Offert" : euros(it.unitAmount * it.quantity)}</td></tr>)}
                {d.order.discount > 0 && <tr><td>Remise lot</td><td>−{euros(d.order.discount)}</td></tr>}
                <tr><td>Livraison</td><td>Offerte</td></tr>
                <tr><td>Total payé</td><td>{euros(d.order.total)}</td></tr>
              </tbody></table></div>
            )}
            {!d.order && d.total != null && <p><strong>Total payé : {euros(d.total)}</strong></p>}
          </div>
          <div className="card">
            <h2>Et maintenant ?</h2>
            <div className="tl2">
              <div className="on"><i>1</i><span><strong>Aujourd&apos;hui :</strong> votre peignoir est bloqué dans ce lot au prix du jour.</span></div>
              <div><i>2</i><span><strong>Sous 2 semaines :</strong> il est terminé, contrôlé puis remis au transporteur. Vous recevez alors un e-mail avec votre numéro de suivi.</span></div>
              <div><i>3</i><span><strong>6 à 9 jours plus tard :</strong> il arrive chez vous. Suivez-le depuis la page <a href="/suivi">Suivre ma commande</a>{d.order ? <> avec le numéro <strong>{d.order.number}</strong></> : null}.</span></div>
            </div>
          </div>
        </>
      )}
    </PageShell>
  );
}
