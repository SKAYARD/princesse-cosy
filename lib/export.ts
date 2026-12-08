import * as XLSX from "xlsx";
import type { OrderRow } from "@/lib/db";

const ROBE_NAMES = ["Blanche-Neige", "Tiana", "Cendrillon", "Belle", "Raiponce"];

export function csvCell(v: unknown) {
  const s = v == null ? "" : String(v);
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Export fournisseur : une ligne par peignoir, avec adresse complète et options. */
export function supplierRows(orders: OrderRow[]) {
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


export function supplierWorkbook(orders: OrderRow[]): Buffer {
  const rows = supplierRows(orders);
  const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{ "N° commande": "", "Information": "Aucune commande à expédier" }]);
  ws["!cols"] = [12, 11, 22, 30, 16, 11, 18, 8, 16, 28, 16, 9, 9, 34, 30, 16, 30].map((w) => ({ wch: w }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Commandes");
  return XLSX.write(wb, { type: "buffer", bookType: "xlsx" }) as Buffer;
}
