"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { adminConfigured, clientIp, createSession, recordAttempt, sessionCookieOptions, tooManyAttempts, verifyPassword, verifyTotp, SESSION_COOKIE } from "@/lib/auth";
import { ensureSchema } from "@/lib/db";

export async function login(_prev: { error?: string } | undefined, form: FormData): Promise<{ error?: string }> {
  if (!adminConfigured()) return { error: "L'administration n'est pas encore configurée (voir /admin/configuration)." };
  const password = String(form.get("password") || "");
  const code = String(form.get("code") || "");
  const ip = await clientIp();
  try {
    await ensureSchema();
  } catch (e) {
    return { error: "Base de données indisponible : " + (e as Error).message };
  }
  if (await tooManyAttempts(ip)) return { error: "Trop de tentatives. Réessayez dans 15 minutes." };
  const ok = verifyPassword(password, process.env.ADMIN_PASSWORD_HASH!) && (!process.env.ADMIN_TOTP_SECRET || verifyTotp(process.env.ADMIN_TOTP_SECRET, code));
  await recordAttempt(ip, ok);
  if (!ok) return { error: process.env.ADMIN_TOTP_SECRET ? "Mot de passe ou code incorrect." : "Mot de passe incorrect." };
  const ua = (await headers()).get("user-agent") || "";
  const token = await createSession(ip, ua);
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions());
  redirect("/admin");
}
