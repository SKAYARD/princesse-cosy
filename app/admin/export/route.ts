import { NextRequest } from "next/server";
import * as XLSX from "xlsx";
import { isAdmin } from "@/lib/auth";
import { listOrders } from "@/lib/orders";
import type { OrderRow } from "@/lib/db";

export const dynamic = "force-dynamic";

const ROBE_NAMES = ["Blanche-Neige", "Tiana", "Cendrillon", "Belle", "Raiponce"];

function csvCell(v: unknown) {
  const s = v == null ? "" : String(v);
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Export fournisseur : une ligne par peignoir, avec adresse complète et options. */
function supplierRows(orders: OrderRow[]) {
  const rows: Record<string, string | number>[] = [];
  for (const o of orders) {
    const a = (o.shipping ?? {}) as Record<string, string>;
    const pb = o.items.filter((i) => i.kind === "powerbank").reduce((s, i) => s + i.quantity, 0);
    const gifts = o.items.filter((i) => i.kind === "gift").map((i) => i.name).join(" + ");
    const addons = o.items.filter((i) => i.kind === "addon").map((i) => i.name).join(" + ");
    const robes = o.items.filter((i) => i.kind === "robe");
    let pbLeft = pb;
    robes.forEach((r, idx) => {
      for (let k = 0; k < r.quantity; k++) {
        const model = ROBE_NAMES.find((n) => r.name.includes(n)) ?? r.name;
        const withPb = pbLeft > 0 ? 1 : 0; pbLeft -= withPb;
        rows.push({
          "N° commande": o.number,
          "Date": new Date(o.created_at).toLocaleDateString("fr-FR"),
          "Nom": o.name ?? "",
          "Adresse 1": a.line1 ?? "",
          "Adresse 2": a.line2 ?? "",
          "Code postal": a.postal_code ?? "",
          "Ville": a.city ?? "",
          "Pays": a.country ?? "",
          "Téléphone": o.phone ?? "",
          "E-mail": o.email,
          "Modèle": model,
          "Quantité": 1,
          "Batterie": withPb ? "OUI" : "",
          "Cadeaux (1 fois par commande)": idx === 0 && k === 0 ? gifts : "",
          "Options": idx === 0 && k === 0 ? addons : "",
          "Total commande (€)": idx === 0 && k === 0 ? (o.total / 100).toFixed(2).replace(".", ",") : "",
          "Notes": idx === 0 && k === 0 ? (o.notes ?? "") : "",
        });
      }
    });
  }
  return rows;
}

export async function GET(req: NextRequest) {
  if (!(await isAdmin())) return new Response("Non autorisé", { status: 401 });
  const type = req.nextUrl.searchParams.get("type") || "csv";
  const date = new Date().toISOString().slice(0, 10);

  if (type === "fournisseur") {
    const status = req.nextUrl.searchParams.get("statut") || "paid";
    const orders = await listOrders({ status, limit: 5000 });
    const rows = supplierRows(orders);
    const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{ "N° commande": "", "Information": "Aucune commande à expédier" }]);
    ws["!cols"] = [12, 11, 22, 30, 16, 11, 18, 8, 16, 28, 16, 9, 9, 34, 30, 16, 30].map((w) => ({ wch: w }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Commandes");
    const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" }) as Buffer;
    return new Response(new Uint8Array(buf), {
      headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": `attachment; filename="princesse-cosy-fournisseur-${date}.xlsx"` },
    });
  }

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
    ].map(csvCell).join(";");
  });
  const body = "﻿" + [head.join(";"), ...rows].join("\r\n");
  return new Response(body, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="commandes-princesse-cosy-${date}.csv"` } });
}
