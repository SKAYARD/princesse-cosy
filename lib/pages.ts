// Pages d'information (contenu repris de la boutique, mis à jour : livraison offerte uniquement, paiement Stripe, hébergement Vercel).
const M = "contact@princessecosy.com";

export const PAGES: Record<string, { title: string; subtitle?: string; html: string }> = {
  livraison: {
    title: "Livraison",
    subtitle: "Vos soirées cocooning sont en route.",
    html: `<h2>Où livrons-nous ?</h2><p>Nous livrons partout dans le monde.</p>
<h2>Frais de livraison</h2><p><strong>Livraison offerte</strong> sur toutes les commandes, quel que soit le pays.</p>
<h2>Délais</h2><p>Nos peignoirs sont fabriqués par lots, car la demande est forte.</p><ul><li><strong>Préparation :</strong> votre peignoir est terminé, contrôlé et expédié sous 2 semaines après votre commande.</li><li><strong>Transport :</strong> la livraison prend ensuite 6 à 9 jours ouvrés. Ce délai peut varier selon le pays de destination.</li></ul><p>Ces délais sont indiqués avant la commande. En cas de retard, vous pouvez nous demander de livrer dans un délai supplémentaire raisonnable et, à défaut, annuler votre commande et être remboursé intégralement sous 14 jours.</p>
<h2>Douane et taxes</h2><p>Pour une livraison hors de l'Union européenne, des droits de douane ou des taxes locales peuvent être demandés à la réception. Ils sont à la charge du destinataire.</p>
<h2>Suivi</h2><p>Dès que votre peignoir est remis au transporteur, vous recevez un e-mail avec votre numéro de suivi. Vous pouvez aussi le retrouver à tout moment sur la page <a href="/suivi">Suivre ma commande</a>.</p>
<h2>Adresse de livraison</h2><p>Vérifiez bien votre adresse avant de valider. Pour la corriger, écrivez-nous au plus vite à ${M} : nous pouvons la modifier tant que le colis n'est pas expédié.</p>
<h2>Colis abîmé ou incomplet</h2><p>Écrivez-nous à ${M} avec une photo du colis et du produit. Nous trouvons une solution rapidement.</p><p>Pour les retours, consultez notre page <a href="/retours">Retours et remboursements</a>.</p>`,
  },
  retours: {
    title: "Retours et remboursements",
    subtitle: "14 jours pour changer d'avis, 30 jours avec la Garantie 30 jours.",
    html: `<h2>14 jours pour changer d'avis</h2><p>Vous disposez de 14 jours à compter de la réception de votre commande pour nous la retourner, sans avoir à donner de raison (droit légal de rétractation).</p><p>Si vous avez ajouté l'option <strong>Garantie 30 jours</strong> à votre commande, ce délai est porté à 30 jours : échange ou remboursement sans justification pendant 30 jours après réception.</p>
<h2>Comment faire un retour</h2><ol><li>Écrivez-nous depuis la <a href="/contact">page Contact</a>, avec votre numéro de commande. Vous pouvez aussi utiliser le formulaire de rétractation figurant dans nos <a href="/cgv">Conditions générales de vente</a>.</li><li>Nous vous indiquons l'adresse de retour.</li><li>Renvoyez le produit complet (peignoir, télécommande, câble, prise et, le cas échéant, batterie et cadeaux reçus) dans les 14 jours suivant votre demande.</li></ol>
<h2>État du produit</h2><p>Vous pouvez essayer le peignoir comme en magasin. Le produit doit être renvoyé propre et complet. Une utilisation allant au-delà d'un simple essai peut entraîner une réduction du remboursement.</p>
<h2>Frais de retour</h2><p>Les frais de retour sont à votre charge, sauf si le produit est défectueux ou non conforme. Nous vous conseillons un envoi avec suivi.</p>
<h2>Remboursement</h2><p>Nous vous remboursons le prix payé au plus tard 14 jours après votre demande de retour. Nous pouvons attendre d'avoir reçu le produit ou une preuve d'expédition. Le remboursement est fait sur le moyen de paiement utilisé pour la commande.</p>
<h2>Produit défectueux ou non conforme</h2><p>Tous nos produits bénéficient de la garantie légale de conformité de 2 ans et de la garantie des vices cachés. Contactez-nous avec une photo ou une vidéo : nous réparons, remplaçons ou remboursons le produit, sans frais pour vous.</p>
<h2>Annuler ou modifier une commande</h2><p>Écrivez-nous dès que possible. Tant que la commande n'est pas expédiée, nous pouvons la modifier ou l'annuler et vous rembourser intégralement.</p>`,
  },
  tailles: {
    title: "Coupe et tailles",
    subtitle: "Une coupe ample, pensée pour le confort.",
    html: `<p>Nos peignoirs chauffants sont conçus pour les adultes, avec une coupe ample et oversize et une ceinture à nouer réglable.</p>
<h2>Comment il taille</h2><p>Une taille unique et ample qui convient à la plupart des adultes, avec largement la place de le porter par-dessus un pyjama.</p><p>Besoin d'aide pour choisir ? Écrivez-nous à <a href="mailto:${M}">${M}</a> avant de commander.</p><p>Retours et échanges d'articles non portés acceptés dans les 14 jours suivant la livraison (30 jours avec l'option Garantie 30 jours). Les frais de retour sont à votre charge : voir <a href="/retours">Retours et échanges</a>.</p>`,
  },
  confidentialite: {
    title: "Politique de confidentialité",
    html: `<h2>Responsable du traitement</h2><p>Le responsable du traitement de vos données est l'éditeur du site Princesse Cosy, identifié dans les <a href="/mentions-legales">Mentions légales</a>. Contact : ${M}.</p>
<h2>Données collectées</h2><ul><li>Données de commande : nom, adresse, e-mail, téléphone, produits commandés.</li><li>Données de navigation : adresse IP, type de navigateur, pages consultées.</li><li>Messages que vous nous envoyez.</li></ul><p>Nous n'avons pas accès à vos données bancaires : le paiement est traité par Stripe, prestataire de paiement sécurisé certifié PCI-DSS.</p>
<h2>Pourquoi nous les utilisons</h2><ul><li>Traiter et livrer vos commandes, gérer le service client (exécution du contrat).</li><li>Respecter nos obligations comptables et légales (obligation légale).</li><li>Prévenir la fraude et améliorer le site (intérêt légitime).</li><li>Vous envoyer des offres par e-mail, uniquement avec votre accord (consentement). Vous pouvez vous désinscrire à tout moment.</li></ul>
<h2>Destinataires</h2><p>Vos données sont transmises uniquement aux prestataires nécessaires : Vercel (hébergement du site), Neon (base de données), Stripe (paiement), Resend (envoi des e-mails), transporteurs et partenaires logistiques. Certains peuvent être situés hors de l'Union européenne ; dans ce cas, le transfert est encadré par les garanties prévues par le RGPD.</p>
<h2>Durée de conservation</h2><ul><li>Données clients : pendant la relation commerciale puis 3 ans après le dernier contact.</li><li>Factures et documents comptables : 10 ans.</li></ul>
<h2>Vos droits</h2><p>Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité. Pour les exercer, écrivez à ${M}. Vous pouvez aussi déposer une réclamation auprès de la CNIL (www.cnil.fr).</p>
<h2>Cookies</h2><p>Le site n'utilise que le stockage strictement nécessaire à son fonctionnement (contenu de votre panier dans votre navigateur, session de paiement Stripe). Aucun cookie publicitaire n'est déposé sans votre accord.</p>
<h2>Mise à jour</h2><p>Cette politique peut être modifiée. La version en vigueur est celle publiée sur cette page.</p>`,
  },
  cgv: {
    title: "Conditions générales de vente",
    html: `<h2>Article 1 – Vendeur</h2><p>Les présentes conditions générales de vente (CGV) s'appliquent aux ventes conclues sur le site Princesse Cosy, édité par le vendeur identifié dans les <a href="/mentions-legales">Mentions légales</a>. Contact : ${M}.</p>
<h2>Article 2 – Champ d'application</h2><p>Les CGV s'appliquent à toute commande passée sur le site par un client consommateur. Les CGV applicables sont celles en vigueur le jour de la commande. Passer commande vaut acceptation des CGV.</p>
<h2>Article 3 – Produits</h2><p>Le site vend des peignoirs chauffants et des accessoires. Les caractéristiques essentielles figurent sur la fiche de chaque produit. Les photos sont les plus fidèles possible mais de légères différences de couleur peuvent exister selon les écrans.</p>
<h2>Article 4 – Prix</h2><p>Les prix sont indiqués en euros, toutes taxes comprises. La livraison est offerte. Le prix applicable est celui affiché au moment de la commande. Les offres promotionnelles sont valables pendant la durée indiquée sur le site.</p>
<h2>Article 5 – Commande</h2><p>Le client choisit ses produits, vérifie son panier, renseigne ses coordonnées, choisit son mode de paiement puis valide. La vente est conclue à la confirmation du paiement. Un e-mail de confirmation est envoyé au client.</p>
<h2>Article 6 – Paiement</h2><p>Le paiement se fait en ligne par les moyens proposés lors de la commande (carte bancaire, Apple Pay, Google Pay, etc.). Les paiements sont traités par Stripe, prestataire sécurisé. Le vendeur n'a pas accès aux données bancaires du client.</p>
<h2>Article 7 – Livraison</h2><p>Le vendeur livre partout dans le monde, à l'adresse indiquée par le client. La livraison est offerte : les produits étant fabriqués par lots, ils sont expédiés sous 2 semaines après la commande, puis livrés sous 6 à 9 jours ouvrés, délai qui peut varier selon le pays de destination. Ces délais sont détaillés sur la page <a href="/livraison">Livraison</a>. Pour une livraison hors de l'Union européenne, les droits de douane et taxes locales éventuels sont à la charge du client. En cas de retard, le client peut demander la livraison dans un délai supplémentaire raisonnable et, à défaut, résoudre la vente ; il est alors remboursé de la totalité des sommes versées sous 14 jours. Le risque de perte ou de dommage est transféré au client à la réception du colis.</p>
<h2>Article 8 – Droit de rétractation</h2><p>Le client consommateur dispose de 14 jours à compter de la réception pour se rétracter, sans motif. Le client ayant souscrit l'option payante « Garantie 30 jours » lors de sa commande bénéficie d'un délai de retour porté à 30 jours, aux mêmes conditions. Le client informe le vendeur de sa décision par une déclaration claire (e-mail ou formulaire ci-dessous), puis renvoie le produit dans les 14 jours suivants. Les frais de retour sont à la charge du client. Le vendeur rembourse toutes les sommes versées au plus tard 14 jours après avoir été informé de la rétractation ; il peut différer le remboursement jusqu'à la réception du produit ou d'une preuve d'expédition. La responsabilité du client peut être engagée en cas de dépréciation du produit due à des manipulations autres que celles nécessaires pour en vérifier la nature et le fonctionnement.</p><h3>Formulaire de rétractation</h3><p>À l'attention de Princesse Cosy, ${M} :</p><p>Je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous :</p><p>Commandé le / reçu le :<br>Numéro de commande :<br>Nom du client :<br>Adresse du client :<br>Date :<br>Signature (uniquement en cas de formulaire papier) :</p>
<h2>Article 9 – Garanties légales</h2><p>Le client bénéficie de la garantie légale de conformité (articles L.217-3 et suivants du Code de la consommation) pendant 2 ans à compter de la délivrance du bien, et de la garantie des vices cachés (articles 1641 et suivants du Code civil). En cas de défaut de conformité, le client peut demander la réparation ou le remplacement du bien, ou, à défaut, une réduction du prix ou la résolution de la vente, sans frais. Pour faire jouer ces garanties, écrivez à ${M}.</p>
<h2>Article 10 – Utilisation et sécurité</h2><p>Le client utilise le produit conformément à la notice fournie. La télécommande, le câble et la batterie doivent être retirés avant tout lavage.</p>
<h2>Article 11 – Responsabilité</h2><p>Le vendeur n'est pas responsable en cas d'inexécution due à un cas de force majeure ou à une utilisation du produit non conforme à la notice. Rien dans les présentes CGV ne limite les droits que la loi accorde au consommateur.</p>
<h2>Article 12 – Données personnelles</h2><p>Les données du client sont traitées conformément à notre <a href="/confidentialite">Politique de confidentialité</a>.</p>
<h2>Article 13 – Service client et médiation</h2><p>Pour toute réclamation, contactez d'abord notre service client à ${M}. Si aucune solution n'est trouvée, le client consommateur peut recourir gratuitement à un médiateur de la consommation : <strong>[À COMPLÉTER : nom, adresse et site internet du médiateur auquel le vendeur a adhéré]</strong>.</p>
<h2>Article 14 – Droit applicable</h2><p>Les présentes CGV sont soumises au droit français. En cas de litige, les tribunaux français sont compétents, selon les règles prévues par le Code de la consommation.</p>`,
  },
  cgu: {
    title: "Conditions générales d'utilisation",
    html: `<h2>Objet</h2><p>Les présentes conditions générales d'utilisation (CGU) encadrent l'accès au site Princesse Cosy et son utilisation. En naviguant sur le site, vous les acceptez.</p>
<h2>Accès au site</h2><p>Le site est accessible gratuitement, 24 h/24 et 7 j/7, sauf interruption pour maintenance ou cas de force majeure. Nous faisons notre possible pour le maintenir disponible, sans pouvoir le garantir.</p>
<h2>Utilisation</h2><p>Vous vous engagez à utiliser le site de bonne foi, à fournir des informations exactes lors de vos commandes et à ne pas perturber son fonctionnement.</p>
<h2>Avis clients</h2><p>Les avis publiés sur le site proviennent de clients ayant acheté nos produits. En nous envoyant un avis ou une photo, vous nous autorisez à les publier sur le site. Vous pouvez demander leur retrait à tout moment.</p>
<h2>Propriété intellectuelle</h2><p>Les contenus du site sont protégés. Toute reproduction sans autorisation écrite est interdite.</p>
<h2>Liens externes</h2><p>Le site peut contenir des liens vers d'autres sites. Nous ne sommes pas responsables de leur contenu.</p>
<h2>Achats</h2><p>Les achats sont régis par nos <a href="/cgv">Conditions générales de vente</a>.</p>
<h2>Données personnelles</h2><p>Consultez notre <a href="/confidentialite">Politique de confidentialité</a>.</p>
<h2>Droit applicable</h2><p>Les présentes CGU sont soumises au droit français.</p>`,
  },
  "mentions-legales": {
    title: "Mentions légales",
    html: `<h2>Éditeur du site</h2><p>Le site Princesse Cosy est édité par : <strong>Timse</strong></p><p>Adresse : 47 rue Vivienne 75002 Paris</p><p>E-mail : ${M}</p>
<h2>Hébergeur</h2><p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. Site : vercel.com</p>
<h2>Propriété intellectuelle</h2><p>L'ensemble des éléments du site (textes, images, logos, mise en page) est protégé par le droit de la propriété intellectuelle. Toute reproduction, totale ou partielle, sans autorisation écrite préalable est interdite.</p>
<h2>Données personnelles</h2><p>Le traitement de vos données est décrit dans notre <a href="/confidentialite">Politique de confidentialité</a>.</p>
<h2>Contact</h2><p>Pour toute question, écrivez-nous à ${M} ou depuis la <a href="/contact">page Contact</a>.</p>`,
  },
};

import type { Lang } from "./i18n";
import { PAGES_ES } from "./pages-es";
import { PAGES_IT } from "./pages-it";
import { PAGES_DE } from "./pages-de";
import { PAGES_EN } from "./pages-en";
export function getPages(lang: Lang) { return ({ fr: PAGES, es: PAGES_ES, it: PAGES_IT, de: PAGES_DE, en: PAGES_EN } as const)[lang]; }
