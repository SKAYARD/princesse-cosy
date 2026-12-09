import { requireAdmin } from "@/lib/admin-guard";
import { getStats, getLiveVisitors } from "@/lib/stats";
import { euros } from "@/lib/catalog";

export const dynamic = "force-dynamic";

function delta(now: number, prev: number) {
  if (!prev) return null;
  const d = Math.round(((now - prev) / prev) * 100);
  return <span className={`dl ${d >= 0 ? "up" : "down"}`}>{d >= 0 ? "▲" : "▼"} {Math.abs(d)} %</span>;
}

export default async function StatsPage({ searchParams }: { searchParams: Promise<{ j?: string }> }) {
  await requireAdmin();
  const jRaw = (await searchParams).j;
  const days = jRaw === "0" ? 0 : Math.max(1, Math.min(365, Number(jRaw) || 30));
  const today = days === 0;
  const [s, live] = await Promise.all([getStats(days), getLiveVisitors()]);
  const maxV = Math.max(1, ...s.series.map((d) => d.visitors));
  const maxO = Math.max(1, ...s.series.map((d) => d.orders));
  const label = (d: string) => today ? d : new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  const step = today ? 3 : Math.ceil(s.series.length / 8);
  return (
    <>
      <div className="bar" style={{ justifyContent: "space-between" }}>
        <h1 style={{ margin: 0 }}>Statistiques</h1>
        <div className="bar" style={{ margin: 0 }}>
          {[0, 7, 30, 90, 365].map((n) => <a key={n} className={`btn ${days === n ? "" : "sec"}`} href={`/admin/statistiques?j=${n}`}>{n === 0 ? "Aujourd'hui" : n === 365 ? "1 an" : `${n} jours`}</a>)}
        </div>
      </div>
      <meta httpEquiv="refresh" content="60" />
      <div className="cards">
        <div className="card live"><b><i className="dot" />{live}</b><span>En direct (5 dernières min)</span></div>
        <div className="card"><b>{s.visitors.toLocaleString("fr-FR")}</b><span>Visiteurs {delta(s.visitors, s.prev.visitors)}{today && <small className="muted"> vs hier</small>}</span></div>
        <div className="card"><b>{s.views.toLocaleString("fr-FR")}</b><span>Pages vues</span></div>
        <div className="card"><b>{s.orders}</b><span>Commandes {delta(s.orders, s.prev.orders)}</span></div>
        <div className="card"><b>{euros(s.revenue)}</b><span>Chiffre d&apos;affaires {delta(s.revenue, s.prev.revenue)}</span></div>
        <div className="card"><b>{euros(s.avg)}</b><span>Panier moyen</span></div>
        <div className="card"><b>{s.conv.toLocaleString("fr-FR")} %</b><span>Taux de conversion</span></div>
      </div>

      <div className="grid2">
        <div className="box">
          <h2 style={{ marginTop: 0 }}>Visiteurs et commandes {today ? "par heure" : "par jour"}</h2>
          <div className="chart">
            {s.series.map((d, i) => (
              <div className="col" key={d.day} title={`${label(d.day)} · ${d.visitors} visiteurs · ${d.orders} commande${d.orders > 1 ? "s" : ""} · ${euros(d.revenue)}`}>
                <div className="bars">
                  <i className="v" style={{ height: `${(d.visitors / maxV) * 100}%` }} />
                  <i className="o" style={{ height: `${(d.orders / maxO) * 100}%` }} />
                </div>
                <small>{i % step === 0 ? label(d.day) : ""}</small>
              </div>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 12 }}><i className="lg v" /> Visiteurs &nbsp; <i className="lg o" /> Commandes</p>
        </div>
        <div className="box">
          <h2 style={{ marginTop: 0 }}>Entonnoir de conversion</h2>
          {[
            ["Visiteurs", s.visitors],
            ["Ajout au panier", s.addToCart],
            ["Paiement démarré", s.checkouts],
            ["Commandes payées", s.orders],
          ].map(([l, v], i, arr) => {
            const base = Number(arr[0][1]) || 1;
            const pct = Math.round((Number(v) / base) * 100);
            return (
              <div className="fn" key={String(l)}>
                <span>{l}</span>
                <div className="fb"><i style={{ width: `${Math.max(2, pct)}%` }} /></div>
                <b>{Number(v).toLocaleString("fr-FR")} <small>({pct} %)</small></b>
              </div>
            );
          })}
          <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>{s.mobileShare} % des visiteurs sur mobile.</p>
        </div>
      </div>

      <div className="grid2" style={{ marginTop: 14 }}>
        <div className="box">
          <h2 style={{ marginTop: 0 }}>Sources de trafic</h2>
          {s.sources.length === 0 ? <p className="muted">Pas encore de données.</p> : (
            <table><thead><tr><th>Source</th><th>Visiteurs</th><th>Paiements démarrés</th></tr></thead><tbody>
              {s.sources.map((r) => <tr key={r.source}><td style={{ textTransform: "capitalize" }}>{r.source}</td><td>{r.visitors}</td><td>{r.orders}</td></tr>)}
            </tbody></table>
          )}
        </div>
        <div className="box">
          <h2 style={{ marginTop: 0 }}>Meilleures ventes</h2>
          {s.products.length === 0 ? <p className="muted">Pas encore de ventes sur la période.</p> : (
            <table><thead><tr><th>Article</th><th>Quantité</th></tr></thead><tbody>
              {s.products.map((r) => <tr key={r.name}><td>{r.name}</td><td>{r.qty}</td></tr>)}
            </tbody></table>
          )}
        </div>
      </div>
      <p className="muted" style={{ fontSize: 12, marginTop: 16 }}>Mesure interne sans cookie : les visites sont comptées à partir de la mise en ligne du nouveau site. Les robots connus sont exclus. Les commandes annulées ou remboursées ne comptent pas dans le chiffre d&apos;affaires.</p>
    </>
  );
}
