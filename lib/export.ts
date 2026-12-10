import * as XLSX from "xlsx";
import type { OrderRow } from "@/lib/db";

const ROBE_NAMES = ["Blanche-Neige", "Tiana", "Cendrillon", "Belle", "Raiponce"];
const COUNTRY_EN: Record<string, string> = { FR: "France", BE: "Belgium", LU: "Luxembourg", CH: "Switzerland", DE: "Germany", ES: "Spain", IT: "Italy", NL: "Netherlands", MC: "Monaco", PT: "Portugal", AT: "Austria" };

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
    const robes = o.items.filter((i) => i.kind === "robe");
    let pbLeft = pb;
    robes.forEach((r, idx) => {
      for (let k = 0; k < r.quantity; k++) {
        const model = ROBE_NAMES.find((n) => r.name.includes(n)) ?? r.name;
        const withPb = pbLeft > 0 ? 1 : 0; pbLeft -= withPb;
        rows.push({
          "Order no.": o.number,
          "Date": new Date(o.created_at).toISOString().slice(0, 10),
          "Customer name": o.name ?? "",
          "Address line 1": a.line1 ?? "",
          "Address line 2": a.line2 ?? "",
          "Postal code": a.postal_code ?? "",
          "City": a.city ?? "",
          "Country": COUNTRY_EN[a.country ?? ""] ?? (a.country ?? ""),
          "Phone": o.phone ?? "",
          "Email": o.email,
          "Model": model,
          "Quantity": 1,
          "Battery (1 = yes)": withPb,
          "Order total (EUR)": idx === 0 && k === 0 ? (o.total / 100).toFixed(2) : "",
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
