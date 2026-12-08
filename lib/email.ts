import { Resend } from "resend";
import { euros, CONTACT_EMAIL, SITE_NAME } from "./catalog";
import type { OrderRow } from "./db";

const FROM = process.env.EMAIL_FROM || "Princesse Cosy <commandes@princessecosy.com>";
const ADMIN = process.env.EMAIL_ADMIN || CONTACT_EMAIL;
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.princessecosy.com";

function resend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY manquant");
  return new Resend(key);
}

function esc(s: unknown): string {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function addressBlock(o: OrderRow): string {
  const a = (o.shipping ?? {}) as Record<string, string>;
  const lines = [o.name, a.line1, a.line2, [a.postal_code, a.city].filter(Boolean).join(" "), a.country].filter(Boolean);
  return lines.map(esc).join("<br>");
}

function itemsTable(o: OrderRow): string {
  const rows = o.items
    .map(
      (it) => `<tr>
  <td style="padding:10px 0;border-bottom:1px solid #f0d6e0;font-size:14px;color:#3d1430">${esc(it.name)}${it.quantity > 1 ? ` <span style="color:#7a5a68">× ${it.quantity}</span>` : ""}${it.description ? `<br><span style="font-size:12px;color:#7a5a68">${esc(it.description)}</span>` : ""}</td>
  <td align="right" style="padding:10px 0;border-bottom:1px solid #f0d6e0;font-size:14px;color:#3d1430;white-space:nowrap">${it.unitAmount === 0 ? "Offert" : esc(euros(it.unitAmount * it.quantity))}</td>
</tr>`,
    )
    .join("");
  const tot = `
<tr><td style="padding:10px 0 2px;font-size:13px;color:#7a5a68">Sous-total</td><td align="right" style="padding:10px 0 2px;font-size:13px;color:#7a5a68">${esc(euros(o.subtotal))}</td></tr>
${o.discount > 0 ? `<tr><td style="padding:2px 0;font-size:13px;color:#a1245b">Remise lot de ${o.items.filter((i) => i.kind === "robe").reduce((s, i) => s + i.quantity, 0)} peignoirs</td><td align="right" style="padding:2px 0;font-size:13px;color:#a1245b">−${esc(euros(o.discount))}</td></tr>` : ""}
<tr><td style="padding:2px 0;font-size:13px;color:#7a5a68">Livraison</td><td align="right" style="padding:2px 0;font-size:13px;color:#7a5a68">${o.shipping_amount > 0 ? esc(euros(o.shipping_amount)) : "Offerte"}</td></tr>
<tr><td style="padding:8px 0;font-size:16px;font-weight:800;color:#3d1430">Total payé</td><td align="right" style="padding:8px 0;font-size:16px;font-weight:800;color:#3d1430">${esc(euros(o.total))}</td></tr>`;
  return `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows}${tot}</table>`;
}

function layout(title: string, body: string, preheader = ""): string {
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#fffbf7;font-family:Figtree,Helvetica,Arial,sans-serif;color:#3d1430">
<span style="display:none;font-size:1px;color:#fffbf7;max-height:0;overflow:hidden">${esc(preheader)}</span>
<table width="100%" cellpadding="0" cellspacing="0" style="background:#fffbf7"><tr><td align="center" style="padding:24px 12px">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #f0d6e0;border-radius:16px;overflow:hidden">
<tr><td style="background:#6e2346;padding:22px 24px;text-align:center"><a href="${SITE}" style="color:#ffffff;text-decoration:none;font-family:Georgia,'DM Serif Display',serif;font-size:26px">Princesse <span style="color:#f2a7c3">Cosy</span></a></td></tr>
<tr><td style="padding:26px 24px 8px">${body}</td></tr>
<tr><td style="padding:14px 24px 26px;font-size:12px;color:#7a5a68;line-height:1.6;border-top:1px solid #f0d6e0">
Une question ? Répondez à cet e-mail ou écrivez à <a href="mailto:${CONTACT_EMAIL}" style="color:#a1245b">${CONTACT_EMAIL}</a>.<br>
${SITE_NAME} · <a href="${SITE}/suivi" style="color:#a1245b">Suivre ma commande</a> · <a href="${SITE}/retours" style="color:#a1245b">Retours</a> · <a href="${SITE}/cgv" style="color:#a1245b">CGV</a>
</td></tr>
</table></td></tr></table></body></html>`;
}

function h1(t: string) {
  return `<h1 style="margin:0 0 8px;font-family:Georgia,'DM Serif Display',serif;font-weight:400;font-size:26px;line-height:1.15;color:#3d1430">${t}</h1>`;
}
function p(t: string) {
  return `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#3d1430">${t}</p>`;
}
function btn(href: string, label: string) {
  return `<p style="margin:18px 0"><a href="${href}" style="display:inline-block;background:#c9306d;color:#ffffff;text-decoration:none;font-weight:800;font-size:15px;padding:14px 22px;border-radius:12px">${esc(label)}</a></p>`;
}

export function confirmationEmail(o: OrderRow) {
  const first = (o.name || "").split(" ")[0];
  const body = `
${h1(`Merci${first ? " " + esc(first) : ""}, votre commande est confirmée !`)}
${p(`Commande <strong>${esc(o.number)}</strong> du ${new Date(o.created_at).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}.`)}
${p(`Votre peignoir est préparé avec soin et <strong>arrive chez vous sous 2 semaines environ</strong>. Dès qu'il part, vous recevrez un e-mail avec votre numéro de suivi.`)}
<h2 style="margin:22px 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7a5a68">Récapitulatif</h2>
${itemsTable(o)}
<h2 style="margin:22px 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7a5a68">Adresse de livraison</h2>
${p(addressBlock(o))}
${btn(`${SITE}/suivi?commande=${encodeURIComponent(o.number)}&email=${encodeURIComponent(o.email)}`, "Suivre ma commande")}
${p(`<span style="font-size:13px;color:#7a5a68">Une erreur dans l'adresse ? Répondez à cet e-mail au plus vite : nous pouvons la corriger tant que le colis n'est pas expédié.</span>`)}`;
  return { subject: `Commande ${o.number} confirmée · Princesse Cosy`, html: layout("Commande confirmée", body, `Votre commande ${o.number} est confirmée. Livraison sous 2 semaines environ.`) };
}

export function shippedEmail(o: OrderRow) {
  const first = (o.name || "").split(" ")[0];
  const url = o.tracking_url || (o.tracking_number ? `https://t.17track.net/fr#nums=${encodeURIComponent(o.tracking_number)}` : `${SITE}/suivi`);
  const body = `
${h1(`${first ? esc(first) + ", votre" : "Votre"} peignoir est en route !`)}
${p(`Bonne nouvelle : votre commande <strong>${esc(o.number)}</strong> vient d'être expédiée.`)}
${o.tracking_number ? p(`Numéro de suivi : <strong style="font-size:17px;letter-spacing:.04em">${esc(o.tracking_number)}</strong>${o.carrier ? `<br><span style="color:#7a5a68">Transporteur : ${esc(o.carrier)}</span>` : ""}`) : ""}
${btn(url, "Suivre mon colis")}
${p(`<span style="font-size:13px;color:#7a5a68">Le suivi peut mettre 24 à 48 h à s'activer après l'expédition. Comptez ensuite 6 à 9 jours ouvrés selon votre pays.</span>`)}
<h2 style="margin:22px 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7a5a68">Livré à</h2>
${p(addressBlock(o))}
${p(`Dès réception, retirez la télécommande et le câble de la poche avant tout lavage, et profitez de la chaleur !`)}`;
  return { subject: `Votre commande ${o.number} est expédiée · Princesse Cosy`, html: layout("Commande expédiée", body, `Votre peignoir est en route${o.tracking_number ? ` · suivi ${o.tracking_number}` : ""}.`) };
}

export function adminNewOrderEmail(o: OrderRow) {
  const body = `
${h1(`Nouvelle commande ${esc(o.number)}`)}
${p(`<strong>${esc(o.name || "")}</strong> · ${esc(o.email)}${o.phone ? " · " + esc(o.phone) : ""}`)}
${itemsTable(o)}
<h2 style="margin:22px 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7a5a68">Adresse</h2>
${p(addressBlock(o))}
${btn(`${SITE}/admin/commandes/${o.id}`, "Ouvrir dans le dashboard")}`;
  return { subject: `[Princesse Cosy] Commande ${o.number} · ${euros(o.total)}`, html: layout("Nouvelle commande", body) };
}

export function contactEmail(d: { name: string; email: string; order: string; message: string }) {
  const body = `
${h1("Nouveau message depuis le site")}
${p(`<strong>${esc(d.name || "(sans nom)")}</strong> · <a href="mailto:${esc(d.email)}" style="color:#a1245b">${esc(d.email)}</a>${d.order ? `<br>Commande : ${esc(d.order)}` : ""}`)}
<div style="background:#f8efe9;border-radius:12px;padding:14px 16px;font-size:14px;line-height:1.6;white-space:pre-wrap">${esc(d.message)}</div>`;
  return { subject: `[Contact] ${d.name || d.email}${d.order ? " · " + d.order : ""}`, html: layout("Message de contact", body) };
}

export async function sendMail(to: string | string[], mail: { subject: string; html: string }, replyTo?: string) {
  const r = await resend().emails.send({ from: FROM, to, subject: mail.subject, html: mail.html, replyTo: replyTo || CONTACT_EMAIL });
  if (r.error) throw new Error(r.error.message);
  return r.data?.id ?? null;
}

export const ADMIN_EMAIL = ADMIN;
