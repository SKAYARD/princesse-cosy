import * as XLSX from "xlsx";
import type { OrderRow } from "@/lib/db";

const ROBE_NAMES = ["Blanche-Neige", "Tiana", "Cendrillon", "Belle", "Raiponce"];

export function csvCell(v: unknown) {
  const s = v == null ? "" : String(v);
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Export fournisseur : une ligne par commande, modèles regroupés. */
export function supplierRows(orders: OrderRow[]) {
  const COUNTRY: Record<string, string> = { FR: "France", BE: "Belgique", LU: "Luxembourg", CH: "Suisse", DE: "Allemagne", ES: "Espagne", IT: "Italie", NL: "Pays-Bas", MC: "Monaco", PT: "Portugal", AT: "Autriche" };
  return orders.map((o) => {
    const a = (o.shipping ?? {}) as Record<string, string>;
    const robes = o.items.filter((i) => i.kind === "robe");
    const models = robes.map((r) => { const m = ROBE_NAMES.find((n) => r.name.includes(n)) ?? r.name; return r.quantity > 1 ? `${r.quantity} × ${m}` : m; }).join(" + ");
    return {
      "N° commande": o.number,
      "Date": new Date(o.created_at).toLocaleDateString("fr-FR"),
      "Nom": o.name ?? "",
      "Adresse 1": a.line1 ?? "",
      "Adresse 2": a.line2 ?? "",
      "Code postal": a.postal_code ?? "",
      "Ville": a.city ?? "",
      "Pays": COUNTRY[a.country ?? ""] ?? (a.country ?? ""),
      "Téléphone": o.phone ?? "",
      "E-mail": o.email,
      "Modèles": models,
      "Nb peignoirs": robes.reduce((s, r) => s + r.quantity, 0),
      "Nb batteries": o.items.filter((i) => i.kind === "powerbank").reduce((s, i) => s + i.quantity, 0),
      "Total commande (€)": (o.total / 100).toFixed(2).replace(".", ","),
    } as Record<string, string | number>;
  });
}

export function supplierWorkbook(orders: OrderRow[]): Buffer {
  const rows = supplierRows(orders);
  const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{ "N° commande": "", "Information": "Aucune commande à expédier" }]);
  ws["!cols"] = [12, 11, 22, 30, 16, 11, 18, 8, 16, 28, 16, 9, 9, 34, 30, 16, 30].map((w) => ({ wch: w }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Commandes");
  return XLSX.write(wb, { type: "buffer", bookType: "xlsx" }) as Buffer;
}
