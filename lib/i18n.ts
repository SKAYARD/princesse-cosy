// Langues du site : français (racine) et espagnol (/es). Les textes de l'interface sont ici ;
// le contenu éditorial (avis, FAQ, pages d'information) est dans content.ts / pages.ts.

export type Lang = "fr" | "es" | "it" | "de" | "en";
export const LANGS: Lang[] = ["fr", "es", "it", "de", "en"];
export const LANG_NAMES: Record<Lang, string> = { fr: "🇫🇷 Français", es: "🇪🇸 Español", it: "🇮🇹 Italiano", de: "🇩🇪 Deutsch", en: "🇬🇧 English" };
export function isLang(x: unknown): x is Lang { return typeof x === "string" && (LANGS as string[]).includes(x); }
export const DEFAULT_LANG: Lang = "fr";

/** Préfixe d'URL de la langue ("" pour le français, "/es" pour l'espagnol). */
export function prefix(lang: Lang): string { return lang === "fr" ? "" : `/${lang}`; }
/** Lien interne dans la langue demandée : href("/suivi", "es") → "/es/suivi". */
export function href(path: string, lang: Lang): string {
  if (lang === "fr") return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/?")) return `/${lang}${path.slice(1) ? "?" + path.slice(2) : ""}`;
  if (path.startsWith("#")) return path;
  return `/${lang}${path}`;
}
/** Langue d'un chemin : "/es/suivi" → "es". */
export function langOf(pathname: string): Lang { const m = pathname.match(/^\/(es|it|de|en)(\/|$|\?)/); return (m ? m[1] : "fr") as Lang; }
/** Images contenant du texte : une version traduite existe dans /img/<lang>/. */
const LOCALIZED_IMAGES = new Set(["peignoir-blanche-neige","peignoir-tiana","peignoir-cendrillon","peignoir-belle","peignoir-raiponce","info-chaleur","info-interieur","info-boite","etape-1","etape-2","etape-3","lavage-1","lavage-2"]);
export function img(path: string, lang: Lang): string {
  if (lang === "fr") return path;
  const m = path.match(/^\/img\/([a-z0-9-]+)\.webp$/);
  return m && LOCALIZED_IMAGES.has(m[1]) ? `/img/${lang}/${m[1]}.webp` : path;
}
export const LOCALE: Record<Lang, string> = { fr: "fr-FR", es: "es-ES", it: "it-IT", de: "de-DE", en: "en-GB" };
export const DEFAULT_COUNTRY: Record<Lang, string> = { fr: "FR", es: "ES", it: "IT", de: "DE", en: "GB" };

/** Noms des modèles par langue (les identifiants et le stockage restent en français). */
export const ROBE_NAMES_I18N: Record<Lang, Record<string, string>> = {
  fr: { "blanche-neige": "Blanche-Neige", tiana: "Tiana", cendrillon: "Cendrillon", belle: "Belle", raiponce: "Raiponce" },
  es: { "blanche-neige": "Blancanieves", tiana: "Tiana", cendrillon: "Cenicienta", belle: "Bella", raiponce: "Rapunzel" },
  it: { "blanche-neige": "Biancaneve", tiana: "Tiana", cendrillon: "Cenerentola", belle: "Belle", raiponce: "Rapunzel" },
  de: { "blanche-neige": "Schneewittchen", tiana: "Tiana", cendrillon: "Cinderella", belle: "Belle", raiponce: "Rapunzel" },
  en: { "blanche-neige": "Snow White", tiana: "Tiana", cendrillon: "Cinderella", belle: "Belle", raiponce: "Rapunzel" },
};
export function robeName(id: string, lang: Lang): string { return ROBE_NAMES_I18N[lang][id] ?? ROBE_NAMES_I18N.fr[id] ?? id; }

/** Libellés des lignes de panier par SKU (affichage et e-mails ; la base garde le français). */
const LINES: Record<Exclude<Lang, "fr">, { robe: (n: string) => string; robeDesc: string } & Record<string, unknown>> = {
  es: { robe: (n) => `Albornoz calefactable ${n}`, robeDesc: "Mando de 3 niveles y adaptador de corriente incluidos",
    powerbank: { name: "Batería externa 10 000 mAh", description: "Hasta 6 h de calor sin cables" },
    "gift-masque": { name: "Antifaz de seda para dormir", description: "Regalo a partir de 2 albornoces" },
    "gift-chaussettes": { name: "Calcetines calefactables", description: "Regalo a partir de 3 albornoces" },
    protection: { name: "Protección del paquete", description: "¿Paquete perdido, robado o dañado? Te lo reenviamos gratis." },
    garantie: { name: "Garantía de 30 días", description: "¿Algún problema con tu albornoz? Cambio o reembolso sin justificar durante 30 días." } },
  it: { robe: (n) => `Accappatoio riscaldato ${n}`, robeDesc: "Telecomando a 3 livelli e alimentatore inclusi",
    powerbank: { name: "Power bank 10 000 mAh", description: "Fino a 6 ore di calore senza fili" },
    "gift-masque": { name: "Mascherina per dormire in seta", description: "In regalo da 2 accappatoi" },
    "gift-chaussettes": { name: "Calze riscaldate", description: "In regalo da 3 accappatoi" },
    protection: { name: "Protezione del pacco", description: "Pacco perso, rubato o danneggiato? Te lo rispediamo gratis." },
    garantie: { name: "Garanzia 30 giorni", description: "Un problema con il tuo accappatoio? Cambio o rimborso senza giustificazione per 30 giorni." } },
  de: { robe: (n) => `Beheizbarer Bademantel ${n}`, robeDesc: "Fernbedienung mit 3 Stufen und Netzteil inklusive",
    powerbank: { name: "Powerbank 10 000 mAh", description: "Bis zu 6 Stunden kabellose Wärme" },
    "gift-masque": { name: "Schlafmaske aus Seide", description: "Gratis ab 2 Bademänteln" },
    "gift-chaussettes": { name: "Beheizbare Socken", description: "Gratis ab 3 Bademänteln" },
    protection: { name: "Paketschutz", description: "Paket verloren, gestohlen oder beschädigt? Wir schicken es dir kostenlos erneut." },
    garantie: { name: "30-Tage-Garantie", description: "Ein Problem mit deinem Bademantel? Umtausch oder Rückerstattung ohne Begründung, 30 Tage lang." } },
  en: { robe: (n) => `${n} heated robe`, robeDesc: "3-level remote and power adapter included",
    powerbank: { name: "10,000 mAh power bank", description: "Up to 6 hours of cordless warmth" },
    "gift-masque": { name: "Silk sleep mask", description: "Free with 2 robes" },
    "gift-chaussettes": { name: "Heated socks", description: "Free with 3 robes" },
    protection: { name: "Package protection", description: "Lost, stolen or damaged parcel? We resend it for free." },
    garantie: { name: "30-day guarantee", description: "Any issue with your robe? Exchange or refund, no questions asked, for 30 days." } },
};
export function lineName(sku: string, lang: Lang): { name: string; description?: string } | null {
  if (lang === "fr") return null;
  const d = LINES[lang];
  if (sku.startsWith("robe-")) return { name: d.robe(robeName(sku.slice(5), lang)), description: d.robeDesc };
  return (d[sku] as { name: string; description?: string } | undefined) ?? null;
}

const FR = {
  // Commun
  brand: "Princesse Cosy",
  trackOrder: "Suivre ma commande",
  backToShop: "‹ Retour à la boutique",
  question: "Une question ? Écrivez à",
  answerTime: "Nous répondons sous un jour ouvré.",
  cart: "Panier",
  close: "Fermer",
  // Pied de page
  footerTagline: "Des peignoirs chauffants dignes d'une princesse.",
  help: "AIDE", legal: "LÉGAL",
  shipping: "Livraison", returns: "Retours et échanges", sizeGuide: "Guide des tailles", contact: "Contact",
  privacy: "Politique de confidentialité", terms: "Conditions générales de vente", tou: "Conditions d'utilisation", legalNotice: "Mentions légales",
  // Accueil
  countdown: "L'offre Magie d'Hiver se termine dans",
  days: "JOURS", hours: "H", min: "MIN", sec: "SEC",
  badge60: "CHAUD EN 60 SECONDES",
  prevImage: "Image précédente", nextImage: "Image suivante", tapZoom: "Touchez pour zoomer",
  reviewsWord: "avis",
  h1: "Peignoir Chauffant Princesse Cosy",
  chip1: "Chaud en 60 s", chip2: "3 niveaux de chauffe", chip3: "Télécommande + prise incluses",
  chooseBundle: "Choisissez votre lot",
  favorite: "LE PRÉFÉRÉ", bestPrice: "MEILLEUR PRIX",
  bundle1: "1 peignoir", bundle2: "2 peignoirs, un à offrir", bundle3: "3 peignoirs, le pack famille",
  freeShipping: "Livraison offerte",
  perRobe: "le peignoir", plusMask: "+ masque de nuit", plusMaskSocks: "+ masque et chaussettes",
  robeN: "PEIGNOIR", yourRobe: "VOTRE PEIGNOIR",
  addBatteryTo: "Ajouter une batterie au peignoir",
  addBattery: "Ajouter une batterie ?",
  robeAlone: "Peignoir seul", heatsPlugged: "Chauffe branché sur secteur", included: "Inclus",
  mostChosen: "LE PLUS CHOISI", withBattery: "Avec batterie", heatedEverywhere: "Chauffé partout", noPlug: "Sans prise · jusqu'à 6 h",
  gifts: "CADEAUX OFFERTS", unlockedOf: (n: number) => `${n} SUR 3 DÉBLOQUÉ${n > 1 ? "S" : ""}`,
  offered: "OFFERT", unlocked: "DÉBLOQUÉ", from2: "DÈS 2", from3: "DÈS 3",
  giftMask: "Masque de nuit en soie", giftSocks: "Chaussettes chauffantes",
  addToCart: "Ajouter au panier",
  shipNote: "Forte demande : ce lot arrive chez vous sous 2 semaines",
  trust: "Livraison offerte · Retours 30 jours · Paiement sécurisé",
  reelsTitle: "Vu sur les réseaux", reelsSub: "Regardez-les essayer leur peignoir Princesse Cosy.",
  prevVideos: "Vidéos précédentes", nextVideos: "Vidéos suivantes", reelLabel: (i: number) => `Peignoir Princesse Cosy porté, vidéo ${i}`,
  howEyebrow: "Comment ça marche", howTitle: ["Chaud en 3 étapes.", "Lavable en 2."], howSub: "Faites défiler : tout ce qu'il faut savoir en moins d'une minute.",
  step: "Étape",
  heatEyebrow: "La chaleur", heatTitle: ["Sur secteur ou sans fil.", "Une reine en 60 secondes."], heatAlt: "Peignoir et télécommande de chauffe",
  heatFull: "pour une chaleur complète", heatChip1: "3 niveaux de chauffe", heatChip2: "Sans fil jusqu'à 6 h", heatChip3: "Arrêt auto après 2 h",
  lvSoft: "Doux", lvSoftT: "Soirée film", lvMed: "Moyen", lvMedT: "Matins frais", lvHigh: "Fort", lvHighT: "Nuits glaciales",
  viralEyebrow: "On devient viral",
  viralTitle: ["Plus de ", "1 000", " peignoirs chauffants de princesse en production."],
  viralSub: ["Depuis que nos peignoirs ont explosé sur les réseaux, les commandes arrivent plus vite que prévu. Notre plus gros lot est en cours de finition et ", "part sous 2 semaines", ". Réservez le vôtre aujourd'hui pour garder votre place au prix de l'offre."],
  tl1k: "AUJOURD'HUI", tl1t: "Vous réservez", tl1p: "Votre peignoir est bloqué dans ce lot au prix du jour. Le suivi est envoyé par e-mail sous 1 à 2 jours.",
  tl2k: "SOUS 2 SEMAINES", tl2t: "Terminé et expédié", tl2p: "Votre peignoir est finalisé, contrôlé puis remis au transporteur.",
  tl3k: "6 À 9 JOURS PLUS TARD", tl3t: "Chez vous", tl3p: "Suivez-le jusqu'au bout depuis notre page Suivre ma commande.",
  reserve: "Réserver mon peignoir →",
  storyEy: "IL ÉTAIT UNE NUIT D'HIVER",
  storyTitle: "Vous n'avez jamais cessé de croire aux contes de fées. Maintenant, vous pouvez en porter un.",
  storyP: "Des modèles de conte, enveloppés de sherpa chauffante. Pour la petite fille en vous, pour votre fille, ou pour l'amie qui chante encore toutes les paroles en voiture.",
  storyChips: ["Soirées film", "Mère & fille", "Le cadeau qu'elle gardera"],
  faqTitle: "Vos questions, nos réponses", faqSub: "Touchez une question pour voir la réponse.",
  robesWord: "peignoirs", change: "Changer",
  // Avis
  reviewsTitle: "De vraies princesses, de vrais peignoirs",
  writeReview: "Écrire un avis", verifiedBuyer: "Acheteuse vérifiée", verified: "Vérifié", moreReviews: "Voir plus d'avis", outOf5: "sur 5",
  // Panier
  cartTitle: (n: number) => `Panier • ${n} article${n > 1 ? "s" : ""}`,
  cartFree: "Félicitations ! La livraison est offerte !",
  cartEmpty: "Votre panier est vide.",
  cartRobe: "Peignoir Chauffant Princesse Cosy",
  remove: "Supprimer", less: "Moins", more: "Plus",
  powerbank: "Batterie externe 10 000 mAh", powerbankDesc: "Jusqu'à 6 h de chaleur sans fil",
  giftSocksFrom: "Offertes dès 3 peignoirs", giftMaskFrom: "Offert dès 2 peignoirs",
  youSave: "Vous économisez", savings: "Économies", subtotal: "Sous-total",
  redirecting: "Redirection…", pay: "Paiement",
  // Paiement
  loading: "Chargement…",
  ckEmptyTitle: "Votre panier est vide", ckEmptyP: "Choisissez votre peignoir pour continuer.", ckBack: "Retour à la boutique",
  free: "Offert", items: "articles", bundleDiscount: (n: number) => `Remise lot de ${n}`, total: "Total", summary: "Résumé de la commande",
  express: "Paiement express", or: "OU",
  contactSec: "Contact", email: "Adresse e-mail", emailInvalid: "Saisissez une adresse e-mail valide",
  deliverySec: "Livraison", shipMethod: "Mode de livraison", freeWord: "Gratuit",
  paymentSec: "Paiement", secureAll: "Toutes les transactions sont sécurisées et chiffrées.",
  checkRed: "Vérifiez les champs en rouge.", checkInfo: "Vérifiez vos informations.", checkAddr: "Vérifiez votre adresse de livraison.",
  payFailed: "Le paiement a échoué.", payImpossible: "Paiement impossible.", startFailed: "Impossible de démarrer le paiement. Réessayez.",
  paying: "Paiement en cours…", payBtn: "Payer",
  consent: ["En validant, vous acceptez nos ", "conditions générales de vente", " et notre ", "politique de retour", "."],
  secureStripe: "🔒 Paiement sécurisé par Stripe",
  refundPolicy: "Politique de remboursement", privacyShort: "Confidentialité", termsShort: "CGV",
  // Merci
  thanksTitle: "Merci pour votre commande", order: "Commande", invalidLink: "Lien invalide.",
  notFoundPay: "Nous n'avons pas retrouvé ce paiement. Si vous avez été débitée, écrivez-nous : nous vérifions tout de suite.",
  thanks: (first: string) => `Merci${first ? ` ${first}` : ""} !`, confirmed: "Votre commande est confirmée.",
  confirmSent: ["Un e-mail de confirmation a été envoyé à ", ". Vous recevrez un second e-mail avec votre numéro de suivi dès l'expédition de votre colis."],
  recap: "Récapitulatif", bundleDiscountShort: "Remise lot", continueShopping: "Continuer mes achats",
  // Suivi
  suiviTitle: "Suivre ma commande", suiviSub: "Suivez votre peignoir jusqu'à votre porte.",
  whereParcel: "Où est mon colis ?", enterNumber: "Entrez votre numéro de commande (il commence par PC-) et l'adresse e-mail utilisée lors de l'achat.",
  stepsTitle: "Les étapes",
  st1: ["Commande confirmée :", " vous recevez un e-mail de confirmation tout de suite."],
  st2: ["Expédition :", " votre peignoir est terminé, contrôlé et expédié sous 2 semaines. Vous recevez alors un e-mail avec votre numéro de suivi."],
  st3: ["Livraison :", " 6 à 9 jours ouvrés après l'expédition, selon le pays."],
  noEmailTitle: "Vous ne trouvez pas votre e-mail ?",
  noEmailP: "Écrivez-nous à contact@princessecosy.com avec votre numéro de commande et l'adresse e-mail utilisée : nous vous renvoyons votre lien de suivi sous un jour ouvré.",
  delaysSee: ["Pour les délais, consultez la page ", "Livraison", "."],
  orderNumberPh: "Numéro de commande (ex. PC-1024)", emailPh: "Adresse e-mail", searching: "Recherche…", seeOrder: "Voir ma commande",
  placedOn: "passée le", refunded: "Cette commande a été remboursée.", cancelled: "Cette commande a été annulée.",
  tr1: ["Commande confirmée.", " Votre peignoir est réservé dans le lot en cours."],
  tr2: "Expédiée.", handedOn: "Remise au transporteur", on: "le", tracking: "Suivi", followParcel: "suivre le colis", tr2wait: "Sous 2 semaines : vous recevrez un e-mail avec le numéro de suivi.",
  tr3: "Livrée.", enjoy: "Bon cocooning !", tr3wait: "6 à 9 jours ouvrés après l'expédition.",
  // Contact
  contactTitle: "Contact", contactSub: "Une vraie personne vous répond sous un jour ouvré.",
  sent: "Merci, votre message est bien envoyé. Nous vous répondons sous un jour ouvré.",
  name: "Nom", emailReq: "E-mail *", orderOpt: "Numéro de commande (si vous en avez un)", message: "Message *", sending: "Envoi…", send: "Envoyer le message",
  error: "Erreur",
  // Méta
  metaTitle: "Princesse Cosy — Peignoir chauffant de princesse",
  metaDesc: "Le peignoir chauffant Princesse Cosy : chaud en 60 secondes, 3 niveaux de chauffe, télécommande et prise incluses. Livraison offerte, retours 30 jours.",
  ogDesc: "Chaud en 60 secondes. Des modèles de conte, enveloppés de sherpa chauffante.",
  payTitle: "Paiement · Princesse Cosy",
};
export type Dict = typeof FR;

import { ES } from "./i18n/es";
import { IT } from "./i18n/it";
import { DE } from "./i18n/de";
import { EN } from "./i18n/en";
export const DICT: Record<Lang, Dict> = { fr: FR, es: ES, it: IT, de: DE, en: EN };
export function t(lang: Lang): Dict { return DICT[lang]; }
