import { NextRequest, NextResponse } from "next/server";
import { sql, ensureSchema } from "@/lib/db";
import { contactEmail, sendMail, ADMIN_EMAIL } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  await ensureSchema();
  let d: Record<string, string>;
  try {
    d = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide" }, { status: 400 });
  }
  if (d.website) return NextResponse.json({ ok: true }); // pot de miel anti-robots
  const MSG: Record<string, [string, string]> = {
    fr: ["Indiquez un e-mail valide et votre message.", "Trop de messages envoyés. Réessayez plus tard."],
    es: ["Indica un correo electrónico válido y tu mensaje.", "Demasiados mensajes enviados. Inténtalo más tarde."],
    it: ["Indica un'e-mail valida e il tuo messaggio.", "Troppi messaggi inviati. Riprova più tardi."],
    de: ["Gib eine gültige E-Mail-Adresse und deine Nachricht an.", "Zu viele Nachrichten gesendet. Bitte versuche es später erneut."],
    en: ["Enter a valid email and your message.", "Too many messages sent. Please try again later."],
  };
  const m = MSG[typeof d.lang === "string" && MSG[d.lang] ? d.lang : "fr"];
  const name = String(d.name || "").trim().slice(0, 120);
  const email = String(d.email || "").trim().toLowerCase().slice(0, 200);
  const order = String(d.order || "").trim().slice(0, 40);
  const message = String(d.message || "").trim().slice(0, 4000);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || message.length < 5) {
    return NextResponse.json({ error: m[0] }, { status: 400 });
  }
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  const q = sql();
  const recent = (await q.query("SELECT count(*)::int AS n FROM contact_messages WHERE ip = $1 AND created_at > now() - interval '1 hour'", [ip])) as Array<{ n: number }>;
  if (recent[0].n >= 5) return NextResponse.json({ error: m[1] }, { status: 429 });
  await q.query("INSERT INTO contact_messages (name, email, order_number, message, ip) VALUES ($1,$2,$3,$4,$5)", [name, email, order, message, ip]);
  try {
    await sendMail(ADMIN_EMAIL, contactEmail({ name, email, order, message }), email);
  } catch (e) {
    console.error("contact mail", e);
  }
  return NextResponse.json({ ok: true });
}
