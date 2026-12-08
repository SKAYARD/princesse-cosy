import { isAdmin } from "@/lib/auth";
import { listOrders } from "@/lib/orders";

export const dynamic = "force-dynamic";

function csv(v: unknown) {
  const s = v == null ? "" : String(v);
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET() {
  if (!(await isAdmin())) return new Response("Non autorisé", { status: 401 });
  const orders = await listOrders({ status: "all", limit: 5000 });
  const head = ["Commande", "Date", "Statut", "Nom", "E-mail", "Téléphone", "Adresse", "Code postal", "Ville", "Pays", "Articles", "Sous-total", "Remise", "Total", "Suivi", "Transporteur", "Expédiée le", "Notes"];
  const rows = orders.map((o) => {
    const a = (o.shipping ?? {}) as Record<string, string>;
    return [
      o.number, new Date(o.created_at).toLocaleString("fr-FR"), o.status, o.name, o.email, o.phone ?? "",
      [a.line1, a.line2].filter(Boolean).join(" "), a.postal_code ?? "", a.city ?? "", a.country ?? "",
      o.items.map((i) => `${i.quantity}× ${i.name}`).join(" | "),
      (o.subtotal / 100).toFixed(2).replace(".", ","), (o.discount / 100).toFixed(2).replace(".", ","), (o.total / 100).toFixed(2).replace(".", ","),
      o.tracking_number ?? "", o.carrier ?? "", o.shipped_at ? new Date(o.shipped_at).toLocaleString("fr-FR") : "", o.notes ?? "",
    ].map(csv).join(";");
  });
  const body = "﻿" + [head.join(";"), ...rows].join("\r\n");
  return new Response(body, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="commandes-princesse-cosy-${new Date().toISOString().slice(0, 10)}.csv"` },
  });
}
