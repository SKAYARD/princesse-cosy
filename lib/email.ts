import { PRIMARY_SITE } from "@/lib/site";
import { Resend } from "resend";
import { euros, CONTACT_EMAIL, SITE_NAME } from "./catalog";
import type { OrderRow } from "./db";
import { isLang, lineName, LOCALE, type Lang } from "./i18n";

const L = (o: OrderRow): Lang => (isLang(o.lang) ? o.lang : "fr");
const P = (l: Lang) => (l === "fr" ? "" : `/${l}`);
const E = {
  fr: { free: "Offert", subtotal: "Sous-total", bundle: (n: number) => `Remise lot de ${n} peignoirs`, shipping: "Livraison", totalPaid: "Total payé", footer: "Une question ? Répondez à cet e-mail ou écrivez à", track: "Suivre ma commande", returns: "Retours", terms: "CGV",
    confirmH1: (f: string) => `Merci${f ? " " + f : ""}, votre commande est confirmée !`, orderOf: (n: string, d: string) => `Commande <strong>${n}</strong> du ${d}.`, preparing: "Nous préparons votre commande. Vous recevrez un e-mail avec votre numéro de suivi dès son expédition.", recap: "Récapitulatif", address: "Adresse de livraison",
    confirmSubject: (n: string) => `Commande ${n} confirmée · Princesse Cosy`, confirmTitle: "Commande confirmée", confirmPre: (n: string) => `Votre commande ${n} est confirmée. Nous préparons votre commande.`,
    shipH1: (f: string) => `${f ? f + ", votre" : "Votre"} peignoir est en route !`, shipP: (n: string) => `Bonne nouvelle : votre commande <strong>${n}</strong> vient d'être expédiée.`, multi: "Votre commande est envoyée en <strong>plusieurs colis</strong> (la batterie voyage séparément).<br>Numéros de suivi :", single: "Numéro de suivi :", carrier: "Transporteur", followBtn: "Suivre mon colis", activates: "Le suivi peut mettre 24 à 48 h à s'activer.",
    shipSubject: (n: string) => `Votre commande ${n} est expédiée · Princesse Cosy`, shipTitle: "Commande expédiée", shipPre: (t: string) => `Votre peignoir est en route${t ? ` · suivi ${t}` : ""}.`, trackLocale: "fr" },
  es: { free: "Gratis", subtotal: "Subtotal", bundle: (n: number) => `Descuento pack de ${n} albornoces`, shipping: "Envío", totalPaid: "Total pagado", footer: "¿Alguna pregunta? Responde a este e-mail o escribe a", track: "Seguir mi pedido", returns: "Devoluciones", terms: "Condiciones",
    confirmH1: (f: string) => `¡Gracias${f ? ", " + f : ""}, tu pedido está confirmado!`, orderOf: (n: string, d: string) => `Pedido <strong>${n}</strong> del ${d}.`, preparing: "Estamos preparando tu pedido. Recibirás un e-mail con tu número de seguimiento en cuanto lo enviemos.", recap: "Resumen", address: "Dirección de envío",
    confirmSubject: (n: string) => `Pedido ${n} confirmado · Princesse Cosy`, confirmTitle: "Pedido confirmado", confirmPre: (n: string) => `Tu pedido ${n} está confirmado. Estamos preparando tu pedido.`,
    shipH1: (f: string) => `${f ? f + ", tu" : "Tu"} albornoz está en camino!`, shipP: (n: string) => `Buenas noticias: tu pedido <strong>${n}</strong> acaba de ser enviado.`, multi: "Tu pedido se envía en <strong>varios paquetes</strong> (la batería viaja por separado).<br>Números de seguimiento:", single: "Número de seguimiento:", carrier: "Transportista", followBtn: "Seguir mi paquete", activates: "El seguimiento puede tardar 24 a 48 h en activarse.",
    shipSubject: (n: string) => `Tu pedido ${n} ha sido enviado · Princesse Cosy`, shipTitle: "Pedido enviado", shipPre: (t: string) => `Tu albornoz está en camino${t ? ` · seguimiento ${t}` : ""}.`, trackLocale: "es" },
  it: { free: "Gratis", subtotal: "Subtotale", bundle: (n: number) => `Sconto pacchetto da ${n} accappatoi`, shipping: "Spedizione", totalPaid: "Totale pagato", footer: "Una domanda? Rispondi a questa e-mail o scrivi a", track: "Traccia il mio ordine", returns: "Resi", terms: "Condizioni",
    confirmH1: (f: string) => `Grazie${f ? ", " + f : ""}, il tuo ordine è confermato!`, orderOf: (n: string, d: string) => `Ordine <strong>${n}</strong> del ${d}.`, preparing: "Stiamo preparando il tuo ordine. Riceverai un'e-mail con il numero di tracciamento appena verrà spedito.", recap: "Riepilogo", address: "Indirizzo di consegna",
    confirmSubject: (n: string) => `Ordine ${n} confermato · Princesse Cosy`, confirmTitle: "Ordine confermato", confirmPre: (n: string) => `Il tuo ordine ${n} è confermato. Stiamo preparando il tuo ordine.`,
    shipH1: (f: string) => `${f ? f + ", il tuo" : "Il tuo"} accappatoio è in viaggio!`, shipP: (n: string) => `Buone notizie: il tuo ordine <strong>${n}</strong> è appena stato spedito.`, multi: "Il tuo ordine viene spedito in <strong>più pacchi</strong> (il power bank viaggia separatamente).<br>Numeri di tracciamento:", single: "Numero di tracciamento:", carrier: "Corriere", followBtn: "Traccia il mio pacco", activates: "Il tracciamento può richiedere 24-48 ore per attivarsi.",
    shipSubject: (n: string) => `Il tuo ordine ${n} è stato spedito · Princesse Cosy`, shipTitle: "Ordine spedito", shipPre: (t: string) => `Il tuo accappatoio è in viaggio${t ? ` · tracciamento ${t}` : ""}.`, trackLocale: "it" },
  de: { free: "Gratis", subtotal: "Zwischensumme", bundle: (n: number) => `Set-Rabatt (${n} Bademäntel)`, shipping: "Versand", totalPaid: "Gezahlter Betrag", footer: "Eine Frage? Antworte auf diese E-Mail oder schreib an", track: "Bestellung verfolgen", returns: "Rückgabe", terms: "AGB",
    confirmH1: (f: string) => `Danke${f ? ", " + f : ""}, deine Bestellung ist bestätigt!`, orderOf: (n: string, d: string) => `Bestellung <strong>${n}</strong> vom ${d}.`, preparing: "Wir bereiten deine Bestellung vor. Du erhältst eine E-Mail mit deiner Sendungsnummer, sobald sie verschickt wird.", recap: "Übersicht", address: "Lieferadresse",
    confirmSubject: (n: string) => `Bestellung ${n} bestätigt · Princesse Cosy`, confirmTitle: "Bestellung bestätigt", confirmPre: (n: string) => `Deine Bestellung ${n} ist bestätigt. Wir bereiten deine Bestellung vor.`,
    shipH1: (f: string) => `${f ? f + ", dein" : "Dein"} Bademantel ist unterwegs!`, shipP: (n: string) => `Gute Nachrichten: Deine Bestellung <strong>${n}</strong> wurde gerade verschickt.`, multi: "Deine Bestellung wird in <strong>mehreren Paketen</strong> verschickt (die Powerbank reist separat).<br>Sendungsnummern:", single: "Sendungsnummer:", carrier: "Versanddienst", followBtn: "Mein Paket verfolgen", activates: "Die Sendungsverfolgung kann 24 bis 48 Stunden brauchen, bis sie aktiv ist.",
    shipSubject: (n: string) => `Deine Bestellung ${n} wurde verschickt · Princesse Cosy`, shipTitle: "Bestellung verschickt", shipPre: (t: string) => `Dein Bademantel ist unterwegs${t ? ` · Sendungsnummer ${t}` : ""}.`, trackLocale: "de" },
  en: { free: "Free", subtotal: "Subtotal", bundle: (n: number) => `Bundle of ${n} robes discount`, shipping: "Shipping", totalPaid: "Total paid", footer: "A question? Reply to this email or write to", track: "Track my order", returns: "Returns", terms: "Terms",
    confirmH1: (f: string) => `Thank you${f ? ", " + f : ""}, your order is confirmed!`, orderOf: (n: string, d: string) => `Order <strong>${n}</strong> of ${d}.`, preparing: "We're preparing your order. You'll receive an email with your tracking number as soon as it ships.", recap: "Summary", address: "Delivery address",
    confirmSubject: (n: string) => `Order ${n} confirmed · Princesse Cosy`, confirmTitle: "Order confirmed", confirmPre: (n: string) => `Your order ${n} is confirmed. We're preparing your order.`,
    shipH1: (f: string) => `${f ? f + ", your" : "Your"} robe is on its way!`, shipP: (n: string) => `Good news: your order <strong>${n}</strong> has just shipped.`, multi: "Your order is shipped in <strong>several parcels</strong> (the power bank travels separately).<br>Tracking numbers:", single: "Tracking number:", carrier: "Carrier", followBtn: "Track my parcel", activates: "Tracking can take 24 to 48 hours to activate.",
    shipSubject: (n: string) => `Your order ${n} has shipped · Princesse Cosy`, shipTitle: "Order shipped", shipPre: (t: string) => `Your robe is on its way${t ? ` · tracking ${t}` : ""}.`, trackLocale: "en" },
};

const FROM = process.env.EMAIL_FROM || "Princesse Cosy <contact@princessecosy.com>";
const ADMIN = process.env.EMAIL_ADMIN || CONTACT_EMAIL;
const SITE = PRIMARY_SITE;
const siteOf = (o: { site?: string | null }) => (o.site && /^https:\/\/[a-z0-9.-]+$/i.test(o.site) ? o.site : SITE);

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

function itemsTable(o: OrderRow, l: Lang = L(o)): string {
  const e = E[l];
  const rows = o.items
    .map((it) => ({ ...it, ...(lineName(it.sku, l) ?? {}) }))
    .map(
      (it) => `<tr>
  <td style="padding:10px 0;border-bottom:1px solid #f0d6e0;font-size:14px;color:#3d1430">${esc(it.name)}${it.quantity > 1 ? ` <span style="color:#7a5a68">× ${it.quantity}</span>` : ""}${it.description ? `<br><span style="font-size:12px;color:#7a5a68">${esc(it.description)}</span>` : ""}</td>
  <td align="right" style="padding:10px 0;border-bottom:1px solid #f0d6e0;font-size:14px;color:#3d1430;white-space:nowrap">${it.unitAmount === 0 ? e.free : esc(euros(it.unitAmount * it.quantity))}</td>
</tr>`,
    )
    .join("");
  const tot = `
<tr><td style="padding:10px 0 2px;font-size:13px;color:#7a5a68">${e.subtotal}</td><td align="right" style="padding:10px 0 2px;font-size:13px;color:#7a5a68">${esc(euros(o.subtotal))}</td></tr>
${o.discount > 0 ? `<tr><td style="padding:2px 0;font-size:13px;color:#a1245b">${e.bundle(o.items.filter((i) => i.kind === "robe").reduce((s, i) => s + i.quantity, 0))}</td><td align="right" style="padding:2px 0;font-size:13px;color:#a1245b">−${esc(euros(o.discount))}</td></tr>` : ""}
<tr><td style="padding:2px 0;font-size:13px;color:#7a5a68">${e.shipping}</td><td align="right" style="padding:2px 0;font-size:13px;color:#7a5a68">${o.shipping_amount > 0 ? esc(euros(o.shipping_amount)) : e.free}</td></tr>
<tr><td style="padding:8px 0;font-size:16px;font-weight:800;color:#3d1430">${e.totalPaid}</td><td align="right" style="padding:8px 0;font-size:16px;font-weight:800;color:#3d1430">${esc(euros(o.total))}</td></tr>`;
  return `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows}${tot}</table>`;
}

function layout(title: string, body: string, preheader = "", l: Lang = "fr", site = SITE): string {
  const e = E[l], p = P(l), SITE = site;
  return `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#fffbf7;font-family:Figtree,Helvetica,Arial,sans-serif;color:#3d1430">
<span style="display:none;font-size:1px;color:#fffbf7;max-height:0;overflow:hidden">${esc(preheader)}</span>
<table width="100%" cellpadding="0" cellspacing="0" style="background:#fffbf7"><tr><td align="center" style="padding:24px 12px">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #f0d6e0;border-radius:16px;overflow:hidden">
<tr><td style="background:#6e2346;padding:22px 24px;text-align:center"><a href="${SITE}${p}" style="color:#ffffff;text-decoration:none;font-family:Georgia,'DM Serif Display',serif;font-size:26px">Princesse <span style="color:#f2a7c3">Cosy</span></a></td></tr>
<tr><td style="padding:26px 24px 8px">${body}</td></tr>
<tr><td style="padding:14px 24px 26px;font-size:12px;color:#7a5a68;line-height:1.6;border-top:1px solid #f0d6e0">
${e.footer} <a href="mailto:${CONTACT_EMAIL}" style="color:#a1245b">${CONTACT_EMAIL}</a>.<br>
${SITE_NAME} · <a href="${SITE}${p}/suivi" style="color:#a1245b">${e.track}</a> · <a href="${SITE}${p}/retours" style="color:#a1245b">${e.returns}</a> · <a href="${SITE}${p}/cgv" style="color:#a1245b">${e.terms}</a>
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
  const l = L(o), e = E[l];
  const body = `
${h1(e.confirmH1(esc(first)))}
${p(e.orderOf(esc(o.number), new Date(o.created_at).toLocaleDateString(LOCALE[l], { day: "numeric", month: "long", year: "numeric" })))}
${p(e.preparing)}
<h2 style="margin:22px 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7a5a68">${e.recap}</h2>
${itemsTable(o)}
<h2 style="margin:22px 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7a5a68">${e.address}</h2>
${p(addressBlock(o))}
${btn(`${siteOf(o)}${P(l)}/suivi?commande=${encodeURIComponent(o.number)}&email=${encodeURIComponent(o.email)}`, e.track)}`;
  return { subject: e.confirmSubject(o.number), html: layout(e.confirmTitle, body, e.confirmPre(o.number), l, siteOf(o)) };
}

export function shippedEmail(o: OrderRow) {
  const first = (o.name || "").split(" ")[0];
  const l = L(o), e = E[l];
  const url = (o.tracking_url || (o.tracking_number ? `https://t.17track.net/fr#nums=${encodeURIComponent(o.tracking_number)}` : `${siteOf(o)}${P(l)}/suivi`)).replace("t.17track.net/fr", `t.17track.net/${e.trackLocale}`);
  const body = `
${h1(l === "es" ? "¡" + e.shipH1(esc(first)) : e.shipH1(esc(first)))}
${p(e.shipP(esc(o.number)))}
${o.tracking_number ? (() => {
    const nums = o.tracking_number.split(/[,+;\s]+/).filter(Boolean);
    const multi = nums.length > 1;
    return p(`${multi ? e.multi : e.single} ${nums.map((n) => `<strong style="font-size:17px;letter-spacing:.04em">${esc(n)}</strong>`).join(multi ? "<br>" : "")}${o.carrier ? `<br><span style="color:#7a5a68">${e.carrier}: ${esc(o.carrier)}</span>` : ""}`);
  })() : ""}
${btn(url, e.followBtn)}
${p(`<span style="font-size:13px;color:#7a5a68">${e.activates}</span>`)}
<h2 style="margin:22px 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#7a5a68">${e.address}</h2>
${p(addressBlock(o))}`;
  return { subject: e.shipSubject(o.number), html: layout(e.shipTitle, body, e.shipPre(o.tracking_number || ""), l, siteOf(o)) };
}

export function adminNewOrderEmail(o: OrderRow) {
  const body = `
${h1(`Nouvelle commande ${esc(o.number)}`)}
${p(`<strong>${esc(o.name || "")}</strong> · ${esc(o.email)}${o.phone ? " · " + esc(o.phone) : ""}$`)}
${itemsTable(o, "fr")}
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
