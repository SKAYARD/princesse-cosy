import Link from "next/link";
import { requireAdmin } from "@/lib/admin-guard";
import { listOrders, countByStatus } from "@/lib/orders";
import { euros } from "@/lib/catalog";

export const dynamic = "force-dynamic";

const LABEL: Record<string, string> = { paid: "À expédier", shipped: "Expédiée", delivered: "Livrée", cancelled: "Annulée", refunded: "Remboursée" };

export default async function AdminHome({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const status = sp.status || "all";
  const q = sp.q || "";
  const [orders, counts] = await Promise.all([listOrders({ status, q }), countByStatus()]);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return (
    <>
      <h1>Commandes</h1>
      <div className="cards">
        <div className="card"><b>{total}</b><span>Total</span></div>
        <div className="card"><b>{counts.paid ?? 0}</b><span>À expédier</span></div>
        <div className="card"><b>{counts.shipped ?? 0}</b><span>Expédiées</span></div>
        <div className="card"><b>{counts.delivered ?? 0}</b><span>Livrées</span></div>
        <div className="card"><b>{(counts.refunded ?? 0) + (counts.cancelled ?? 0)}</b><span>Annulées / remboursées</span></div>
      </div>
      <form className="bar" method="get">
        <select name="status" defaultValue={status}>
          <option value="all">Tous les statuts</option>
          <option value="paid">À expédier</option>
          <option value="shipped">Expédiées</option>
          <option value="delivered">Livrées</option>
          <option value="refunded">Remboursées</option>
          <option value="cancelled">Annulées</option>
        </select>
        <input name="q" defaultValue={q} placeholder="N° de commande, e-mail, nom, suivi…" style={{ flex: 1, minWidth: 220 }} />
        <button>Filtrer</button>
        <a className="btn sec" href="/admin/export?type=fournisseur">Export fournisseur (à expédier)</a>
        <Link className="btn sec" href="/admin/suivi">Importer les suivis</Link>
      </form>
      {orders.length === 0 ? (
        <div className="box">Aucune commande pour l&apos;instant.</div>
      ) : (
        <table>
          <thead>
            <tr><th>Commande</th><th>Date</th><th>Client</th><th>Articles</th><th>Total</th><th>Statut</th><th>Suivi</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td><Link href={`/admin/commandes/${o.id}`}><strong>{o.number}</strong></Link></td>
                <td>{new Date(o.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}</td>
                <td>{o.name}<br /><span className="muted">{o.email}{o.country ? " · " + o.country : ""}</span></td>
                <td>{o.items.filter((i) => i.kind !== "gift").map((i) => `${i.quantity > 1 ? i.quantity + "× " : ""}${i.name.replace("Peignoir chauffant ", "")}`).join(", ")}</td>
                <td><strong>{euros(o.total)}</strong></td>
                <td><span className={`st ${o.status}`}>{LABEL[o.status] || o.status}</span></td>
                <td>{o.tracking_number ? <a href={o.tracking_url || "#"} target="_blank" rel="noreferrer">{o.tracking_number}</a> : <span className="muted">—</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
