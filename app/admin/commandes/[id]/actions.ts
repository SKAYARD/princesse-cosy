"use server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-guard";
import { markShipped, setNotes, setStatus, getOrder } from "@/lib/orders";
import { confirmationEmail, shippedEmail, sendMail } from "@/lib/email";
import { sql, type OrderStatus } from "@/lib/db";

export type ActionState = { ok?: string; error?: string };

export async function shipAction(_p: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = Number(form.get("id"));
  const tracking = String(form.get("tracking") || "").trim();
  if (!tracking) return { error: "Indiquez le numéro de suivi." };
  const res = await markShipped(id, { tracking, carrier: String(form.get("carrier") || ""), url: String(form.get("url") || ""), sendEmail: form.get("send") === "on" });
  revalidatePath(`/admin/commandes/${id}`);
  revalidatePath("/admin");
  if (res.emailError) return { error: `Suivi enregistré, mais l'e-mail n'est pas parti : ${res.emailError}` };
  return { ok: res.emailId ? "Suivi enregistré et e-mail d'expédition envoyé." : "Suivi enregistré (sans e-mail)." };
}

export async function statusAction(_p: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = Number(form.get("id"));
  const status = String(form.get("status")) as OrderStatus;
  if (!["paid", "shipped", "delivered", "cancelled", "refunded"].includes(status)) return { error: "Statut invalide" };
  await setStatus(id, status);
  revalidatePath(`/admin/commandes/${id}`);
  revalidatePath("/admin");
  return { ok: "Statut mis à jour." };
}

export async function notesAction(_p: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = Number(form.get("id"));
  await setNotes(id, String(form.get("notes") || ""));
  revalidatePath(`/admin/commandes/${id}`);
  return { ok: "Note enregistrée." };
}

export async function resendAction(_p: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = Number(form.get("id"));
  const which = String(form.get("which"));
  const o = await getOrder(id);
  if (!o) return { error: "Commande introuvable" };
  try {
    const mail = which === "shipped" ? shippedEmail(o) : confirmationEmail(o);
    const mid = await sendMail(o.email, mail);
    await sql().query("INSERT INTO order_events (order_id, type, payload) VALUES ($1, $2, $3)", [id, which === "shipped" ? "email_shipped" : "email_confirmation", JSON.stringify({ id: mid, resent: true })]);
    revalidatePath(`/admin/commandes/${id}`);
    return { ok: `E-mail ${which === "shipped" ? "d'expédition" : "de confirmation"} renvoyé à ${o.email}.` };
  } catch (e) {
    return { error: "Envoi impossible : " + (e as Error).message };
  }
}
