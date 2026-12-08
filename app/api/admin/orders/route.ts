import { NextRequest, NextResponse } from "next/server";
import { apiAuthorized } from "@/lib/api-auth";
import { listOrders, countByStatus } from "@/lib/orders";
import { ensureSchema } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Liste des commandes (accès technique). ?status=paid|shipped|all&q=… */
export async function GET(req: NextRequest) {
  if (!apiAuthorized(req)) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  await ensureSchema();
  const status = req.nextUrl.searchParams.get("status") || "all";
  const q = req.nextUrl.searchParams.get("q") || "";
  const [orders, counts] = await Promise.all([listOrders({ status, q, limit: 2000 }), countByStatus()]);
  return NextResponse.json({ counts, orders });
}
