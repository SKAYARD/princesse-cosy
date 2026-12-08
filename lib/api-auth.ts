import { timingSafeEqual } from "crypto";
import type { NextRequest } from "next/server";

/** Accès technique (lecture des commandes, enregistrement des suivis). Clé dans ADMIN_API_KEY. */
export function apiAuthorized(req: NextRequest): boolean {
  const key = process.env.ADMIN_API_KEY;
  const given = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
  if (!key || !given || key.length !== given.length) return false;
  return timingSafeEqual(Buffer.from(key), Buffer.from(given));
}
