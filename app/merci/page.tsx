import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ClearCart } from "@/components/ClearCart";
import { sql, ensureSchema, type OrderRow } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { euros } from "@/lib/catalog";

export const metadata: Metadata = { title: "Merci pour votre commande", robots: { index: false } };
export const dynamic = "force-dynamic";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function findOrder(sessionId: string): Promise<OrderRow | null> {
  try { await ensureSchema(); } catch (e) { console.error("schema", e); }
  // Le webhook Stripe crée la commande quelques instants après le paiement : on patiente un peu si besoin.
  for (let i = 0; i < 5; i++) {
    try {
      const rows = (await sql().query("SELECT * FROM orders WHERE stripe_session_id = $1 OR stripe_payment_intent = $1", [sessionId])) as OrderRow[];
      if (rows[0]) return rows[0];
    } catch (e) { console.error("merci db", e); }
    await sleep(1200);
  }
  return null;
}

export default async function Merci({ searchParams }: { searchParams: Promise<{ session_id?: string; payment_intent?: string; redirect_status?: string }> }) {
  const sp = await searchParams;
  const sid = sp.session_id || sp.payment_intent || "";
  if (!/^(cs_(test|live)_|pi_)[A-Za-z0-9]+$/.test(sid)) {
    return <PageShell title="Commande" question={false}><div className="card"><p>Lien invalide.</p></div></PageShell>;
  }
  const order = await findOrder(sid);
  let email: string | null = order?.email ?? null;
  let paid = !!order;
  let total = order?.total ?? null;
  let first = (order?.name || "").split(" ")[0];
  if (!order) {
    try {
      if (sid.startsWith("pi_")) {
        const pi = await stripe().paymentIntents.retrieve(sid);
        paid = pi.status === "succeeded" || pi.status === "processing";
        email = pi.receipt_email ?? pi.metadata?.email ?? null;
        total = pi.amount ?? null;
        first = (pi.shipping?.name || pi.metadata?.name || "").split(" ")[0];
      } else {
        const s = await stripe().checkout.sessions.retrieve(sid);
        paid = s.payment_status === "paid";
        email = s.customer_details?.email ?? null;
        total = s.amount_total ?? null;
        first = (s.customer_details?.name || "").split(" ")[0];
      }
    } catch {}
  }
  if (!paid) {
    return <PageShell title="Commande" question={true}><div className="card"><p>Nous n&apos;avons pas retrouvé ce paiement. Si vous avez été débitée, écrivez-nous : nous vérifions tout de suite.</p></div></PageShell>;
  }
  return (
    <PageShell title={`Merci${first ? ` ${first}` : ""} !`} subtitle="Votre commande est confirmée." question={false}>
      <ClearCart />
      <div className="card">
        {order && <h2>Commande {order.number}</h2>}
        <p>Un e-mail de confirmation a été envoyé à <strong>{email}</strong>. Vous recevrez un second e-mail avec votre numéro de suivi dès l&apos;expédition de votre colis.</p>
      </div>
      {order && (
        <div className="card">
          <h2>Récapitulatif</h2>
          <div className="sum"><table><tbody>
            {order.items.map((it, i) => <tr key={i}><td>{it.quantity > 1 ? `${it.quantity} × ` : ""}{it.name}</td><td>{it.unitAmount === 0 ? "Offert" : euros(it.unitAmount * it.quantity)}</td></tr>)}
            {order.discount > 0 && <tr><td>Remise lot</td><td>−{euros(order.discount)}</td></tr>}
            <tr><td>Livraison</td><td>Offerte</td></tr>
            <tr><td>Total</td><td>{euros(order.total)}</td></tr>
          </tbody></table></div>
        </div>
      )}
      {!order && total != null && <div className="card"><p><strong>Total : {euros(total)}</strong></p></div>}
      <p style={{ marginTop: 14 }}><a className="bk" href="/">Continuer mes achats</a></p>
    </PageShell>
  );
}
