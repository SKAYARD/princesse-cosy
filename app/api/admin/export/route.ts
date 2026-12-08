import { NextRequest, NextResponse } from "next/server";
import { apiAuthorized } from "@/lib/api-auth";
import { listOrders } from "@/lib/orders";
import { supplierWorkbook } from "@/lib/export";
import { ensureSchema } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Export fournisseur (Excel) des commandes à expédier (accès technique). ?statut=paid|shipped|all */
export async function GET(req: NextRequest) {
  if (!apiAuthorized(req)) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  await ensureSchema();
  const status = req.nextUrl.searchParams.get("statut") || "paid";
  const orders = await listOrders({ status, limit: 5000 });
  const buf = supplierWorkbook(orders);
  return new Response(new Uint8Array(buf), {
    headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": `attachment; filename="princesse-cosy-fournisseur-${new Date().toISOString().slice(0, 10)}.xlsx"`, "X-Orders": String(orders.length) },
  });
}
