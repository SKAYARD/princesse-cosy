"use server";
import QRCode from "qrcode";
import { adminConfigured, hashPassword, newTotpSecret, totpUri } from "@/lib/auth";

export interface ConfigState { hash?: string; secret?: string; qr?: string; error?: string }

export async function generateAction(_p: ConfigState, form: FormData): Promise<ConfigState> {
  if (adminConfigured()) return { error: "L'admin est déjà configuré. Pour changer le mot de passe, retirez ADMIN_PASSWORD_HASH dans Vercel puis revenez ici." };
  const pwd = String(form.get("password") || "");
  if (pwd.length < 12) return { error: "Choisissez un mot de passe d'au moins 12 caractères." };
  const secret = newTotpSecret();
  const qr = await QRCode.toDataURL(totpUri(secret), { margin: 1, width: 220 });
  return { hash: hashPassword(pwd), secret, qr };
}
