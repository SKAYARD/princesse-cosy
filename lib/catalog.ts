// Catalogue Princesse Cosy. Tous les prix sont en centimes d'euro.
// C'est la seule source de vérité : le serveur recalcule toujours les montants à partir d'ici.

export type RobeId = "blanche-neige" | "tiana" | "cendrillon" | "belle" | "raiponce";

export interface Robe {
  id: RobeId;
  name: string;
  image: string; // grande image (galerie)
  thumb: string; // vignette
}

export const ROBE_PRICE = 9095; // 90,95 €
export const POWERBANK_PRICE = 2395; // 23,95 €
export const POWERBANK_COMPARE = 3995;
export const PROTECTION_PRICE = 495; // 4,95 €
export const GUARANTEE_PRICE = 995; // 9,95 €

/** Remise par lot, en centimes (lot de 2 → 172,84 €, lot de 3 → 245,66 €). */
export const BUNDLE_DISCOUNT: Record<number, number> = { 1: 0, 2: 906, 3: 2719 };

export const ROBES: Robe[] = [
  { id: "blanche-neige", name: "Blanche-Neige", image: "/img/peignoir-blanche-neige.webp", thumb: "/img/peignoir-blanche-neige-sm.webp" },
  { id: "tiana", name: "Tiana", image: "/img/peignoir-tiana.webp", thumb: "/img/peignoir-tiana-sm.webp" },
  { id: "cendrillon", name: "Cendrillon", image: "/img/peignoir-cendrillon.webp", thumb: "/img/peignoir-cendrillon-sm.webp" },
  { id: "belle", name: "Belle", image: "/img/peignoir-belle.webp", thumb: "/img/peignoir-belle-sm.webp" },
  { id: "raiponce", name: "Raiponce", image: "/img/peignoir-raiponce.webp", thumb: "/img/peignoir-raiponce-sm.webp" },
];

export const GALLERY_EXTRA = [
  { image: "/img/info-chaleur.webp", label: "La chaleur au bout des doigts" },
  { image: "/img/info-interieur.webp", label: "Comment la chaleur vous atteint" },
  { image: "/img/info-boite.webp", label: "Contenu de la boîte" },
];

export const GIFTS = {
  mask: { id: "masque", name: "Masque de nuit en soie", compare: 1495, image: "/img/masque.webp", from: 2 },
  socks: { id: "chaussettes", name: "Chaussettes chauffantes", compare: 3999, image: "/img/chaussettes.webp", from: 3 },
} as const;

export const ADDONS = {
  protection: {
    id: "protection",
    name: "Protection du colis",
    price: PROTECTION_PRICE,
    text: "Colis perdu, volé ou abîmé ? Nous vous le renvoyons gratuitement.",
  },
  guarantee: {
    id: "garantie",
    name: "Garantie 30 jours",
    price: GUARANTEE_PRICE,
    text: "Un souci avec votre peignoir ? Échange ou remboursement sans justification pendant 30 jours.",
  },
} as const;

export const SHIP_NOTE = "Forte demande : ce lot arrive chez vous sous 2 semaines";
export const CONTACT_EMAIL = "contact@princessecosy.com";
export const SITE_NAME = "Princesse Cosy";

/** Pays livrables au paiement (Stripe exige une liste explicite). */
export const SHIPPING_COUNTRIES = [
  "FR", "BE", "LU", "CH", "MC", "DE", "NL", "AT", "IT", "ES", "PT", "IE", "GB", "DK", "SE", "FI", "NO", "PL", "CZ", "SK", "HU",
  "RO", "BG", "GR", "HR", "SI", "EE", "LV", "LT", "CY", "MT", "LI", "IS", "AD", "US", "CA", "AU", "NZ", "JP", "SG", "AE",
] as const;

/** Panier tel qu'envoyé par le navigateur. Les prix n'y figurent pas : ils sont recalculés ici. */
export interface CartInput {
  robes: RobeId[]; // 1 à 3 peignoirs (un identifiant par peignoir)
  powerbanks: number; // 0 à robes.length
  protection: boolean;
  guarantee: boolean;
}

export interface CartLine {
  sku: string;
  name: string;
  description?: string;
  quantity: number;
  unitAmount: number; // centimes
  compareAmount?: number; // prix de référence (cadeaux)
  image?: string;
  kind: "robe" | "powerbank" | "gift" | "addon";
}

export interface PricedCart {
  lines: CartLine[];
  subtotal: number; // avant remise
  discount: number; // remise de lot
  total: number; // à payer (livraison offerte)
  bundle: number;
}

export function robeById(id: string): Robe | undefined {
  return ROBES.find((r) => r.id === id);
}

export function normalizeCart(input: unknown): CartInput {
  const c = (input ?? {}) as Partial<CartInput>;
  const robes = Array.isArray(c.robes) ? c.robes.filter((r): r is RobeId => !!robeById(String(r))).slice(0, 3) : [];
  if (robes.length === 0) throw new Error("Aucun peignoir dans le panier.");
  const powerbanks = Math.max(0, Math.min(robes.length, Math.floor(Number(c.powerbanks) || 0)));
  return { robes, powerbanks, protection: !!c.protection, guarantee: !!c.guarantee };
}

export function priceCart(input: CartInput): PricedCart {
  const lines: CartLine[] = [];
  const counts = new Map<RobeId, number>();
  for (const r of input.robes) counts.set(r, (counts.get(r) ?? 0) + 1);
  for (const [id, qty] of counts) {
    const robe = robeById(id)!;
    lines.push({ sku: `robe-${id}`, name: `Peignoir chauffant ${robe.name}`, description: "Télécommande 3 niveaux et prise secteur incluses", quantity: qty, unitAmount: ROBE_PRICE, image: robe.thumb, kind: "robe" });
  }
  if (input.powerbanks > 0) {
    lines.push({ sku: "powerbank", name: "Batterie externe 10 000 mAh", description: "Jusqu'à 6 h de chaleur sans fil", quantity: input.powerbanks, unitAmount: POWERBANK_PRICE, compareAmount: POWERBANK_COMPARE, image: "/img/batterie-sm.webp", kind: "powerbank" });
  }
  const n = input.robes.length;
  if (n >= GIFTS.mask.from) lines.push({ sku: "gift-masque", name: GIFTS.mask.name, description: "Offert dès 2 peignoirs", quantity: 1, unitAmount: 0, compareAmount: GIFTS.mask.compare, image: "/img/masque-sm.webp", kind: "gift" });
  if (n >= GIFTS.socks.from) lines.push({ sku: "gift-chaussettes", name: GIFTS.socks.name, description: "Offertes dès 3 peignoirs", quantity: 1, unitAmount: 0, compareAmount: GIFTS.socks.compare, image: "/img/chaussettes-sm.webp", kind: "gift" });
  if (input.protection) lines.push({ sku: "protection", name: ADDONS.protection.name, description: ADDONS.protection.text, quantity: 1, unitAmount: PROTECTION_PRICE, kind: "addon" });
  if (input.guarantee) lines.push({ sku: "garantie", name: ADDONS.guarantee.name, description: ADDONS.guarantee.text, quantity: 1, unitAmount: GUARANTEE_PRICE, kind: "addon" });

  const subtotal = lines.reduce((s, l) => s + l.unitAmount * l.quantity, 0);
  const discount = BUNDLE_DISCOUNT[n] ?? 0;
  return { lines, subtotal, discount, total: subtotal - discount, bundle: n };
}

export function euros(cents: number): string {
  return (cents / 100).toFixed(2).replace(".", ",") + " €";
}

import { lineName, type Lang } from "./i18n";
/** Même panier, libellés traduits (affichage uniquement ; la base garde le français). */
export function localizeCart(p: PricedCart, lang: Lang): PricedCart {
  if (lang === "fr") return p;
  return { ...p, lines: p.lines.map((l) => { const n = lineName(l.sku, lang); return n ? { ...l, name: n.name, description: n.description ?? l.description } : l; }) };
}
