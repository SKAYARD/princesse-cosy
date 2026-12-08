import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { sql } from "./db";

export const SESSION_COOKIE = "pc_admin";
const SESSION_DAYS = 7;
const MAX_ATTEMPTS = 5; // par IP sur 15 minutes
const WINDOW_MIN = 15;

/* ---------- Mot de passe (scrypt) ---------- */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password.normalize("NFKC"), salt, 64, { N: 16384, r: 8, p: 1 }).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [algo, salt, hash] = stored.split("$");
  if (algo !== "scrypt" || !salt || !hash) return false;
  const test = scryptSync(password.normalize("NFKC"), salt, 64, { N: 16384, r: 8, p: 1 });
  const ref = Buffer.from(hash, "hex");
  return test.length === ref.length && timingSafeEqual(test, ref);
}

/* ---------- TOTP (RFC 6238), compatible Google Authenticator ---------- */
const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
export function base32Encode(buf: Buffer): string {
  let bits = 0,
    value = 0,
    out = "";
  for (const b of buf) {
    value = (value << 8) | b;
    bits += 8;
    while (bits >= 5) {
      out += B32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += B32[(value << (5 - bits)) & 31];
  return out;
}
export function base32Decode(s: string): Buffer {
  const clean = s.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = 0,
    value = 0;
  const out: number[] = [];
  for (const c of clean) {
    value = (value << 5) | B32.indexOf(c);
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}
export function newTotpSecret(): string {
  return base32Encode(randomBytes(20));
}
export function totpCode(secret: string, step = Math.floor(Date.now() / 30000)): string {
  const key = base32Decode(secret);
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(step));
  const h = createHmac("sha1", key).update(msg).digest();
  const off = h[h.length - 1] & 0xf;
  const code = ((h[off] & 0x7f) << 24) | (h[off + 1] << 16) | (h[off + 2] << 8) | h[off + 3];
  return String(code % 1_000_000).padStart(6, "0");
}
export function verifyTotp(secret: string, code: string): boolean {
  const c = code.replace(/\s+/g, "");
  if (!/^\d{6}$/.test(c)) return false;
  const now = Math.floor(Date.now() / 30000);
  for (const d of [-1, 0, 1]) if (totpCode(secret, now + d) === c) return true;
  return false;
}
export function totpUri(secret: string, label = "Princesse Cosy admin"): string {
  return `otpauth://totp/${encodeURIComponent(label)}?secret=${secret}&issuer=${encodeURIComponent("Princesse Cosy")}&algorithm=SHA1&digits=6&period=30`;
}

/* ---------- Sessions ---------- */
function tokenHash(token: string): string {
  const pepper = process.env.ADMIN_SESSION_SECRET || "";
  return createHash("sha256").update(token + pepper).digest("hex");
}

export async function clientIp(): Promise<string> {
  const h = await headers();
  return (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "0.0.0.0";
}

export async function tooManyAttempts(ip: string): Promise<boolean> {
  const q = sql();
  const rows = (await q.query(`SELECT count(*)::int AS n FROM login_attempts WHERE ip = $1 AND ok = false AND at > now() - interval '${WINDOW_MIN} minutes'`, [ip])) as Array<{ n: number }>;
  return rows[0].n >= MAX_ATTEMPTS;
}

export async function recordAttempt(ip: string, ok: boolean) {
  await sql().query("INSERT INTO login_attempts (ip, ok) VALUES ($1, $2)", [ip, ok]);
}

export async function createSession(ip: string, ua: string): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  await sql().query(`INSERT INTO admin_sessions (token_hash, expires_at, ip, user_agent) VALUES ($1, now() + interval '${SESSION_DAYS} days', $2, $3)`, [tokenHash(token), ip, ua.slice(0, 200)]);
  return token;
}

export async function destroySession(token: string | undefined) {
  if (!token) return;
  await sql().query("DELETE FROM admin_sessions WHERE token_hash = $1", [tokenHash(token)]);
}

/** Vrai si le cookie correspond à une session valide. */
export async function isAdmin(): Promise<boolean> {
  const c = await cookies();
  const token = c.get(SESSION_COOKIE)?.value;
  if (!token || !process.env.DATABASE_URL) return false;
  try {
    const rows = (await sql().query("SELECT 1 FROM admin_sessions WHERE token_hash = $1 AND expires_at > now()", [tokenHash(token)])) as unknown[];
    return rows.length > 0;
  } catch {
    return false;
  }
}

export function adminConfigured(): boolean {
  return !!(process.env.ADMIN_PASSWORD_HASH && process.env.ADMIN_SESSION_SECRET);
}

export function sessionCookieOptions(maxAgeSec = SESSION_DAYS * 86400) {
  return { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: maxAgeSec };
}
