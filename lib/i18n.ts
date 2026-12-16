// Langues du site : français (racine) et espagnol (/es). Les textes de l'interface sont ici ;
// le contenu éditorial (avis, FAQ, pages d'information) est dans content.ts / pages.ts.

export type Lang = "fr" | "es";
export const LANGS: Lang[] = ["fr", "es"];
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
export function langOf(pathname: string): Lang { return /^\/es(\/|$|\?)/.test(pathname) ? "es" : "fr"; }
export const LOCALE: Record<Lang, string> = { fr: "fr-FR", es: "es-ES" };
export const DEFAULT_COUNTRY: Record<Lang, string> = { fr: "FR", es: "ES" };

/** Noms des modèles par langue (les identifiants et le stockage restent en français). */
export const ROBE_NAMES_I18N: Record<Lang, Record<string, string>> = {
  fr: { "blanche-neige": "Blanche-Neige", tiana: "Tiana", cendrillon: "Cendrillon", belle: "Belle", raiponce: "Raiponce" },
  es: { "blanche-neige": "Blancanieves", tiana: "Tiana", cendrillon: "Cenicienta", belle: "Bella", raiponce: "Rapunzel" },
};
export function robeName(id: string, lang: Lang): string { return ROBE_NAMES_I18N[lang][id] ?? ROBE_NAMES_I18N.fr[id] ?? id; }

/** Libellés des lignes de panier par SKU (affichage et e-mails ; la base garde le français). */
export function lineName(sku: string, lang: Lang): { name: string; description?: string } | null {
  if (lang === "fr") return null;
  if (sku.startsWith("robe-")) return { name: `Albornoz calefactable ${robeName(sku.slice(5), lang)}`, description: "Mando de 3 niveles y adaptador de corriente incluidos" };
  const es: Record<string, { name: string; description?: string }> = {
    powerbank: { name: "Batería externa 10 000 mAh", description: "Hasta 6 h de calor sin cables" },
    "gift-masque": { name: "Antifaz de seda para dormir", description: "Regalo a partir de 2 albornoces" },
    "gift-chaussettes": { name: "Calcetines calefactables", description: "Regalo a partir de 3 albornoces" },
    protection: { name: "Protección del paquete", description: "¿Paquete perdido, robado o dañado? Te lo reenviamos gratis." },
    garantie: { name: "Garantía de 30 días", description: "¿Algún problema con tu albornoz? Cambio o reembolso sin justificar durante 30 días." },
  };
  return es[sku] ?? null;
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
  switchLang: "Español",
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

const ES: Dict = {
  brand: "Princesse Cosy",
  trackOrder: "Seguir mi pedido",
  backToShop: "‹ Volver a la tienda",
  question: "¿Alguna pregunta? Escríbenos a",
  answerTime: "Respondemos en un día laborable.",
  cart: "Cesta",
  close: "Cerrar",
  switchLang: "Français",
  footerTagline: "Albornoces calefactables dignos de una princesa.",
  help: "AYUDA", legal: "LEGAL",
  shipping: "Envío", returns: "Devoluciones y cambios", sizeGuide: "Guía de tallas", contact: "Contacto",
  privacy: "Política de privacidad", terms: "Condiciones generales de venta", tou: "Condiciones de uso", legalNotice: "Aviso legal",
  countdown: "La oferta Magia de Invierno termina en",
  days: "DÍAS", hours: "H", min: "MIN", sec: "SEG",
  badge60: "CALIENTE EN 60 SEGUNDOS",
  prevImage: "Imagen anterior", nextImage: "Imagen siguiente", tapZoom: "Toca para ampliar",
  reviewsWord: "opiniones",
  h1: "Albornoz Calefactable Princesse Cosy",
  chip1: "Caliente en 60 s", chip2: "3 niveles de calor", chip3: "Mando + adaptador incluidos",
  chooseBundle: "Elige tu pack",
  favorite: "EL FAVORITO", bestPrice: "MEJOR PRECIO",
  bundle1: "1 albornoz", bundle2: "2 albornoces, uno para regalar", bundle3: "3 albornoces, el pack familiar",
  freeShipping: "Envío gratis",
  perRobe: "por albornoz", plusMask: "+ antifaz de dormir", plusMaskSocks: "+ antifaz y calcetines",
  robeN: "ALBORNOZ", yourRobe: "TU ALBORNOZ",
  addBatteryTo: "Añadir una batería al albornoz",
  addBattery: "¿Añadir una batería?",
  robeAlone: "Solo el albornoz", heatsPlugged: "Calienta enchufado a la corriente", included: "Incluido",
  mostChosen: "EL MÁS ELEGIDO", withBattery: "Con batería", heatedEverywhere: "Calor en cualquier lugar", noPlug: "Sin enchufe · hasta 6 h",
  gifts: "REGALOS INCLUIDOS", unlockedOf: (n: number) => `${n} DE 3 DESBLOQUEADO${n > 1 ? "S" : ""}`,
  offered: "GRATIS", unlocked: "DESBLOQUEADO", from2: "CON 2", from3: "CON 3",
  giftMask: "Antifaz de seda para dormir", giftSocks: "Calcetines calefactables",
  addToCart: "Añadir a la cesta",
  shipNote: "Alta demanda: este lote llega a tu casa en 2 semanas",
  trust: "Envío gratis · Devoluciones 30 días · Pago seguro",
  reelsTitle: "Visto en redes", reelsSub: "Míralas probarse su albornoz Princesse Cosy.",
  prevVideos: "Vídeos anteriores", nextVideos: "Vídeos siguientes", reelLabel: (i: number) => `Albornoz Princesse Cosy puesto, vídeo ${i}`,
  howEyebrow: "Cómo funciona", howTitle: ["Caliente en 3 pasos.", "Lavable en 2."], howSub: "Desliza: todo lo que necesitas saber en menos de un minuto.",
  step: "Paso",
  heatEyebrow: "El calor", heatTitle: ["Enchufado o sin cables.", "Una reina en 60 segundos."], heatAlt: "Albornoz y mando de calor",
  heatFull: "para un calor completo", heatChip1: "3 niveles de calor", heatChip2: "Sin cables hasta 6 h", heatChip3: "Apagado automático a las 2 h",
  lvSoft: "Suave", lvSoftT: "Noche de peli", lvMed: "Medio", lvMedT: "Mañanas frescas", lvHigh: "Fuerte", lvHighT: "Noches heladas",
  viralEyebrow: "Nos hacemos virales",
  viralTitle: ["Más de ", "1 000", " albornoces calefactables de princesa en producción."],
  viralSub: ["Desde que nuestros albornoces explotaron en redes, los pedidos llegan más rápido de lo previsto. Nuestro lote más grande está terminándose y ", "sale en 2 semanas", ". Reserva el tuyo hoy para mantener tu plaza al precio de la oferta."],
  tl1k: "HOY", tl1t: "Reservas", tl1p: "Tu albornoz queda bloqueado en este lote al precio de hoy. El seguimiento se envía por e-mail en 1 o 2 días.",
  tl2k: "EN 2 SEMANAS", tl2t: "Terminado y enviado", tl2p: "Tu albornoz se termina, se revisa y se entrega al transportista.",
  tl3k: "6 A 9 DÍAS DESPUÉS", tl3t: "En tu casa", tl3p: "Síguelo hasta el final desde nuestra página Seguir mi pedido.",
  reserve: "Reservar mi albornoz →",
  storyEy: "ÉRASE UNA NOCHE DE INVIERNO",
  storyTitle: "Nunca dejaste de creer en los cuentos de hadas. Ahora puedes llevar uno puesto.",
  storyP: "Modelos de cuento, envueltos en sherpa calefactable. Para la niña que llevas dentro, para tu hija o para la amiga que todavía canta todas las letras en el coche.",
  storyChips: ["Noches de peli", "Madre e hija", "El regalo que guardará"],
  faqTitle: "Tus preguntas, nuestras respuestas", faqSub: "Toca una pregunta para ver la respuesta.",
  robesWord: "albornoces", change: "Cambiar",
  reviewsTitle: "Princesas de verdad, albornoces de verdad",
  writeReview: "Escribir una opinión", verifiedBuyer: "Compradora verificada", verified: "Verificado", moreReviews: "Ver más opiniones", outOf5: "de 5",
  cartTitle: (n: number) => `Cesta • ${n} artículo${n > 1 ? "s" : ""}`,
  cartFree: "¡Enhorabuena! ¡El envío es gratis!",
  cartEmpty: "Tu cesta está vacía.",
  cartRobe: "Albornoz Calefactable Princesse Cosy",
  remove: "Eliminar", less: "Menos", more: "Más",
  powerbank: "Batería externa 10 000 mAh", powerbankDesc: "Hasta 6 h de calor sin cables",
  giftSocksFrom: "Gratis con 3 albornoces", giftMaskFrom: "Gratis con 2 albornoces",
  youSave: "Ahorras", savings: "Ahorro", subtotal: "Subtotal",
  redirecting: "Redirigiendo…", pay: "Pagar",
  loading: "Cargando…",
  ckEmptyTitle: "Tu cesta está vacía", ckEmptyP: "Elige tu albornoz para continuar.", ckBack: "Volver a la tienda",
  free: "Gratis", items: "artículos", bundleDiscount: (n: number) => `Descuento pack de ${n}`, total: "Total", summary: "Resumen del pedido",
  express: "Pago exprés", or: "O",
  contactSec: "Contacto", email: "Correo electrónico", emailInvalid: "Introduce un correo electrónico válido",
  deliverySec: "Envío", shipMethod: "Método de envío", freeWord: "Gratis",
  paymentSec: "Pago", secureAll: "Todas las transacciones son seguras y están cifradas.",
  checkRed: "Revisa los campos en rojo.", checkInfo: "Revisa tus datos.", checkAddr: "Revisa tu dirección de envío.",
  payFailed: "El pago ha fallado.", payImpossible: "No se ha podido realizar el pago.", startFailed: "No se ha podido iniciar el pago. Inténtalo de nuevo.",
  paying: "Procesando el pago…", payBtn: "Pagar",
  consent: ["Al confirmar, aceptas nuestras ", "condiciones generales de venta", " y nuestra ", "política de devoluciones", "."],
  secureStripe: "🔒 Pago seguro con Stripe",
  refundPolicy: "Política de reembolso", privacyShort: "Privacidad", termsShort: "Condiciones",
  thanksTitle: "Gracias por tu pedido", order: "Pedido", invalidLink: "Enlace no válido.",
  notFoundPay: "No hemos encontrado este pago. Si se te ha cobrado, escríbenos: lo comprobamos enseguida.",
  thanks: (first: string) => `¡Gracias${first ? `, ${first}` : ""}!`, confirmed: "Tu pedido está confirmado.",
  confirmSent: ["Hemos enviado un e-mail de confirmación a ", ". Recibirás un segundo e-mail con tu número de seguimiento en cuanto enviemos tu paquete."],
  recap: "Resumen", bundleDiscountShort: "Descuento pack", continueShopping: "Seguir comprando",
  suiviTitle: "Seguir mi pedido", suiviSub: "Sigue tu albornoz hasta tu puerta.",
  whereParcel: "¿Dónde está mi paquete?", enterNumber: "Introduce tu número de pedido (empieza por PC-) y el correo electrónico que usaste en la compra.",
  stepsTitle: "Las etapas",
  st1: ["Pedido confirmado:", " recibes un e-mail de confirmación al momento."],
  st2: ["Envío:", " tu albornoz se termina, se revisa y se envía en 2 semanas. Entonces recibes un e-mail con tu número de seguimiento."],
  st3: ["Entrega:", " 6 a 9 días laborables después del envío, según el país."],
  noEmailTitle: "¿No encuentras tu e-mail?",
  noEmailP: "Escríbenos a contact@princessecosy.com con tu número de pedido y el correo electrónico que usaste: te reenviamos tu enlace de seguimiento en un día laborable.",
  delaysSee: ["Para los plazos, consulta la página ", "Envío", "."],
  orderNumberPh: "Número de pedido (ej. PC-1024)", emailPh: "Correo electrónico", searching: "Buscando…", seeOrder: "Ver mi pedido",
  placedOn: "realizado el", refunded: "Este pedido ha sido reembolsado.", cancelled: "Este pedido ha sido cancelado.",
  tr1: ["Pedido confirmado.", " Tu albornoz está reservado en el lote en curso."],
  tr2: "Enviado.", handedOn: "Entregado al transportista", on: "el", tracking: "Seguimiento", followParcel: "seguir el paquete", tr2wait: "En 2 semanas: recibirás un e-mail con el número de seguimiento.",
  tr3: "Entregado.", enjoy: "¡A disfrutar del calorcito!", tr3wait: "6 a 9 días laborables después del envío.",
  contactTitle: "Contacto", contactSub: "Una persona de verdad te responde en un día laborable.",
  sent: "Gracias, tu mensaje se ha enviado. Te respondemos en un día laborable.",
  name: "Nombre", emailReq: "Correo electrónico *", orderOpt: "Número de pedido (si tienes uno)", message: "Mensaje *", sending: "Enviando…", send: "Enviar el mensaje",
  error: "Error",
  metaTitle: "Princesse Cosy — Albornoz calefactable de princesa",
  metaDesc: "El albornoz calefactable Princesse Cosy: caliente en 60 segundos, 3 niveles de calor, mando y adaptador incluidos. Envío gratis, devoluciones 30 días.",
  ogDesc: "Caliente en 60 segundos. Modelos de cuento, envueltos en sherpa calefactable.",
  payTitle: "Pago · Princesse Cosy",
};

export const DICT: Record<Lang, Dict> = { fr: FR, es: ES };
export function t(lang: Lang): Dict { return DICT[lang]; }
