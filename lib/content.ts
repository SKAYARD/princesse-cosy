// Contenu éditorial de la page d'accueil (porté à l'identique depuis la boutique Shopify).

export const STEPS = [
  { image: "/img/etape-1.webp", kicker: "ÉTAPE 1", title: "Branchez", text: "Reliez le câble à la prise secteur, ou à une batterie pour être sans fil, et glissez-la dans la poche." },
  { image: "/img/etape-2.webp", kicker: "ÉTAPE 2", title: "Choisissez la chaleur", text: "Appuyez sur haut ou bas pour 30, 40 ou 50 °C. Un seul bouton pour allumer et éteindre." },
  { image: "/img/etape-3.webp", kicker: "ÉTAPE 3", title: "Sentez la chaleur monter", text: "Une grande zone chauffante à l'intérieur du peignoir réchauffe votre dos en 60 secondes environ. Éteignez quand vous voulez." },
  { image: "/img/lavage-1.webp", kicker: "LAVAGE 1", title: "Débranchez d'abord", text: "Retirez la télécommande et le câble (et la batterie) de la poche avant le lavage." },
  { image: "/img/lavage-2.webp", kicker: "LAVAGE 2", title: "Direct en machine", text: "Cycle délicat, pas de repassage, ne rétrécit pas. Il ressort tout aussi doux." },
];

export interface Review { image?: string; name: string; city: string; date: string; rating: number; text: string; model: string }

export const REVIEWS: Review[] = [
  { image: "/img/avis-01.webp", name: "Manon P.", city: "Lyon, France", date: "9 oct. 2026", rating: 5, text: "Les roses sur la capuche et le long de l'ourlet sont brodées, pas imprimées. Je me sens comme Belle tous les soirs, et il me tient chaud dans ma chambre d'étudiante glaciale.", model: "Belle" },
  { image: "/img/avis-02.webp", name: "Emily R.", city: "Bordeaux, France", date: "9 oct. 2026", rating: 5, text: "La broderie du carrosse argenté est tellement jolie en vrai, et le bleu est exactement comme sur les photos. Assez long pour couvrir mes pieds. J'adore.", model: "Cendrillon" },
  { image: "/img/avis-03.webp", name: "Chloé T.", city: "Nantes, France", date: "8 oct. 2026", rating: 5, text: "La capuche avec le nœud rouge m'a fait crier de joie. Je m'y blottis tous les soirs avec la chaleur sur le niveau 2. Mon meilleur achat de l'hiver.", model: "Blanche-Neige + batterie" },
  { image: "/img/avis-04.webp", name: "Camille B.", city: "Lille, France", date: "7 oct. 2026", rating: 5, text: "Je l'ai étalé pour le montrer à ma famille et tout le monde en voulait un. Les pommes sur la jupe, les manches bouffantes, le gros nœud rouge : chaque détail y est. Ma sœur a commandé le sien le lendemain.", model: "Blanche-Neige" },
  { image: "/img/avis-05.webp", name: "Amélie R.", city: "Strasbourg, France", date: "8 oct. 2026", rating: 5, text: "En télétravail dans le Cendrillon pendant qu'il neige dehors. Il est chaud avant que mon café soit prêt, et le col en sherpa est incroyablement doux.", model: "Cendrillon" },
  { image: "/img/avis-06.webp", name: "Sophie L.", city: "Toulouse, France", date: "7 oct. 2026", rating: 5, text: "Acheté pour les 70 ans de ma mère. Elle s'installe les pieds en l'air avec la télécommande tous les soirs et dit que c'est mieux que sa couverture chauffante.", model: "Raiponce + batterie" },
  { image: "/img/avis-07.webp", name: "Léa S.", city: "Rennes, France", date: "6 oct. 2026", rating: 5, text: "La capuche avec le petit nœud rouge ! Je dors dedans les nuits froides. J'ai commandé le Belle pour ma sœur le jour même.", model: "Blanche-Neige + Belle" },
  { image: "/img/avis-08.webp", name: "Élodie T.", city: "Montpellier, France", date: "5 oct. 2026", rating: 5, text: "Je l'ai porté à toutes mes visios cette semaine. Personne ne le sait, et j'ai bien chaud tout le long. La broderie sur les poignets est magnifique.", model: "Blanche-Neige" },
  { image: "/img/avis-09.webp", name: "Claire P.", city: "Annecy, France", date: "4 oct. 2026", rating: 5, text: "C'est devenu mon peignoir de lecture du soir. Une batterie tient toute la soirée en chaleur moyenne. Ça vaut le coup de l'ajouter.", model: "Cendrillon + batterie" },
  { image: "/img/avis-10.webp", name: "Julie W.", city: "Bordeaux, France", date: "3 oct. 2026", rating: 4, text: "Même le chien veut y entrer. Il est long sur moi (1,63 m), mais j'aime qu'il couvre mes pieds. Très chaud, très joli.", model: "Cendrillon" },
  { image: "/img/avis-11.webp", name: "Melissa K.", city: "Nice, France", date: "1 oct. 2026", rating: 5, text: "La qualité m'a surprise. Tout est cousu, pas imprimé, et l'écusson pomme est adorable. J'en ai pris trois, pour moi et mes filles.", model: "3 peignoirs" },
  { name: "Manon G.", city: "Marseille, France", date: "30 sept. 2026", rating: 5, text: "J'ai commandé le Tiana pour les 16 ans de ma fille. Elle le porte tous les soirs depuis et a déjà demandé le Belle.", model: "Tiana" },
  { name: "Rebecca H.", city: "Nantes, France", date: "29 sept. 2026", rating: 5, text: "Notre maison est vieille et pleine de courants d'air. C'est le premier hiver où je ne porte pas trois couches sur le canapé.", model: "Belle + batterie" },
  { name: "Jasmine C.", city: "Lille, France", date: "28 sept. 2026", rating: 5, text: "Des peignoirs assortis pour ma mère et moi. Le niveau 2 est le réglage parfait pour nous deux.", model: "Tiana + Raiponce" },
  { name: "Camille M.", city: "Reims, France", date: "27 sept. 2026", rating: 4, text: "Très beau peignoir et vraiment chaud. Gardez la batterie dans la poche pour que le câble ne gêne jamais.", model: "Belle" },
  { name: "Stephanie R.", city: "Paris, France", date: "26 sept. 2026", rating: 5, text: "J'en ai acheté trois pour Noël : pour moi, ma sœur et notre grand-mère. La boîte cadeau était magnifique.", model: "3 peignoirs" },
  { name: "Amélie J.", city: "Strasbourg, France", date: "25 sept. 2026", rating: 5, text: "Déjà lavé deux fois. Il ressort tout aussi doux et la broderie a toujours l'air neuve.", model: "Blanche-Neige" },
  { name: "Natalie F.", city: "Lille, France", date: "24 sept. 2026", rating: 5, text: "Je l'ai porté à l'entraînement de hockey de mon fils. Toutes les mamans dans les gradins m'ont demandé d'où il venait.", model: "Cendrillon + batterie" },
  { name: "Vanessa D.", city: "Bordeaux, France", date: "22 sept. 2026", rating: 5, text: "La chose la plus douce que je possède. Mon mari n'arrête pas de me le piquer, il m'en faudra peut-être un deuxième.", model: "Raiponce" },
];

export const QUOTES = [
  { text: "Chaud en une minute. Vraiment.", author: "Jennifer, Lyon, France" },
  { text: "Si doux que je le porte au lit les nuits froides.", author: "Jessica, Nantes, France" },
  { text: "Ma fille refuse d'enlever le sien.", author: "Camille, Bordeaux, France" },
  { text: "Arrivé bien emballé, le suivi a fonctionné du début à la fin.", author: "Élodie, Strasbourg, France" },
  { text: "Mieux que ma couverture chauffante, et je peux me promener avec.", author: "Linda, Toulouse, France" },
  { text: "Je l'ai pris pour ma femme. Elle en a eu les larmes aux yeux.", author: "Mike, Lyon, France" },
  { text: "La broderie est encore plus jolie en vrai.", author: "Rachel, Nantes, France" },
  { text: "Parfait pour les matins froids à mon bureau.", author: "Priya, Lyon, France" },
  { text: "La batterie tient toute la soirée en chaleur moyenne.", author: "Tara, Bordeaux, France" },
  { text: "La capuche, c'est tout ce que j'aime.", author: "Chloé, Lille, France" },
  { text: "J'en ai acheté trois pour Noël. Déjà emballés.", author: "Kim, Marseille, France" },
  { text: "On fait nos soirées film en peignoirs assortis maintenant.", author: "Lauren, Lille, France" },
  { text: "Comme un câlin venu d'un château.", author: "Megan, Bordeaux, France" },
];

/** Chiffres affichés (réglables ici, comme dans l'ancien thème : « Avis : chiffres affichés »). */
export const REVIEW_STATS = {
  avg: "4,9",
  total: "3,214",
  bars: [91, 7, 1, 1, 0], // 5★ → 1★ en %
  sub: "Photos envoyées par nos clientes. Touchez une photo pour l'agrandir.",
};

export const COUNTDOWN_LABEL = "L'offre Magie d'Hiver se termine dans";

export const FAQ = [
  { q: "Tout est-il inclus ?", a: "Oui. Chaque peignoir est complet : zones chauffantes, télécommande 3 niveaux et prise secteur incluses. Il chauffe donc sur n'importe quelle prise. Choisissez « Avec batterie » pour recevoir en plus une batterie 10 000 mAh et le porter chauffé partout, jusqu'à 6 h par charge." },
  { q: "Quelle différence entre les deux options ?", a: "Peignoir seul : il chauffe branché sur secteur avec la prise fournie, idéal si vous restez au même endroit. Avec batterie : le même peignoir, plus une batterie qui se glisse dans la poche pour avoir chaud partout." },
  { q: "Est-ce sans danger ?", a: "Les zones chauffantes fonctionnent en USB basse tension et s'éteignent automatiquement après 2 heures." },
  { q: "Peut-on le laver ?", a: "Oui. Retirez la télécommande et le câble (et la batterie si vous en avez une), puis lavez en machine en cycle délicat et laissez sécher à l'air libre." },
  { q: "Quels sont les délais de livraison ?", a: "Les peignoirs sont fabriqués par lots. Le vôtre est terminé et expédié sous 2 semaines, puis la livraison prend 6 à 9 jours ouvrés. Votre numéro de suivi vous est envoyé par e-mail sous 1 à 2 jours ouvrés." },
  { q: "Quelle taille choisir ?", a: "Taille unique. La coupe est ample et oversize, avec beaucoup de place par-dessus un pyjama. Voir le <a href='/tailles'>guide des tailles</a>." },
  { q: "Comment vous contacter ?", a: "Écrivez-nous depuis la <a href='/contact'>page Contact</a> : une vraie personne vous répond sous un jour ouvré." },
];

import type { Lang } from "./i18n";
import { COUNTDOWN_LABEL_ES, FAQ_ES, QUOTES_ES, REVIEWS_ES, REVIEW_STATS_ES, STEPS_ES } from "./content-es";
import { COUNTDOWN_LABEL_IT, FAQ_IT, QUOTES_IT, REVIEWS_IT, REVIEW_STATS_IT, STEPS_IT } from "./content-it";
import { COUNTDOWN_LABEL_DE, FAQ_DE, QUOTES_DE, REVIEWS_DE, REVIEW_STATS_DE, STEPS_DE } from "./content-de";
import { COUNTDOWN_LABEL_EN, FAQ_EN, QUOTES_EN, REVIEWS_EN, REVIEW_STATS_EN, STEPS_EN } from "./content-en";

/** Contenu éditorial dans la langue demandée. */
export function getContent(lang: Lang) {
  switch (lang) {
    case "es": return { STEPS: STEPS_ES, REVIEWS: REVIEWS_ES, QUOTES: QUOTES_ES, REVIEW_STATS: REVIEW_STATS_ES, COUNTDOWN_LABEL: COUNTDOWN_LABEL_ES, FAQ: FAQ_ES };
    case "it": return { STEPS: STEPS_IT, REVIEWS: REVIEWS_IT, QUOTES: QUOTES_IT, REVIEW_STATS: REVIEW_STATS_IT, COUNTDOWN_LABEL: COUNTDOWN_LABEL_IT, FAQ: FAQ_IT };
    case "de": return { STEPS: STEPS_DE, REVIEWS: REVIEWS_DE, QUOTES: QUOTES_DE, REVIEW_STATS: REVIEW_STATS_DE, COUNTDOWN_LABEL: COUNTDOWN_LABEL_DE, FAQ: FAQ_DE };
    case "en": return { STEPS: STEPS_EN, REVIEWS: REVIEWS_EN, QUOTES: QUOTES_EN, REVIEW_STATS: REVIEW_STATS_EN, COUNTDOWN_LABEL: COUNTDOWN_LABEL_EN, FAQ: FAQ_EN };
    default: return { STEPS, REVIEWS, QUOTES, REVIEW_STATS, COUNTDOWN_LABEL, FAQ };
  }
}
