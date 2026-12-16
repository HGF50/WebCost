/**
 * Données de démonstration du site WebCost.
 *
 * IMPORTANT : tous les projets listés ci-dessous sont des CONCEPTS FICTIFS.
 * Ils servent uniquement à illustrer la galerie de démonstration et ne
 * correspondent à aucune commande client réelle.
 */

export type CategoryId =
  | "vitrine"
  | "ecommerce"
  | "restaurant"
  | "application"
  | "institutionnel";

export type Category = {
  id: CategoryId | "all";
  label: string;
};

export const categories: Category[] = [
  { id: "all", label: "Tous" },
  { id: "vitrine", label: "Sites vitrines" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "restaurant", label: "Restaurants" },
  { id: "application", label: "Applications web" },
  { id: "institutionnel", label: "Sites institutionnels" },
];

export type Project = {
  slug: string;
  title: string;
  category: CategoryId;
  categoryLabel: string;
  description: string;
  deliverables: string[];
  /** Identifiant de la couverture illustrée (composant ProjectVisual). */
  cover: string;
};

export const projects: Project[] = [
  {
    slug: "maison-lumen",
    title: "Maison Lumen",
    category: "vitrine",
    categoryLabel: "Site vitrine",
    description:
      "Site vitrine pour un atelier d'architecture d'intérieur : une navigation réduite, de grandes images pleine page et une typographie qui laisse respirer les projets.",
    deliverables: ["Direction artistique", "Intégration", "SEO technique"],
    cover: "maison-lumen",
  },
  {
    slug: "atelier-nova",
    title: "Atelier Nova",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    description:
      "Boutique en ligne de céramiques et d'objets : fiches produit épurées, tunnel d'achat court et gestion de catalogue simple au quotidien.",
    deliverables: ["Design produit", "Boutique en ligne", "Paiement"],
    cover: "atelier-nova",
  },
  {
    slug: "table-rouge",
    title: "Table Rouge",
    category: "restaurant",
    categoryLabel: "Restaurant",
    description:
      "Site d'un restaurant de saison : carte en ligne, réservation en un clic et une identité chaleureuse qui donne envie avant même l'arrivée.",
    deliverables: ["Identité visuelle", "Réservation", "Photographie"],
    cover: "table-rouge",
  },
  {
    slug: "fluxo",
    title: "Fluxo",
    category: "application",
    categoryLabel: "Application web",
    description:
      "Application web de suivi d'activité : vues partagées, états en temps réel et interface pensée pour rester lisible une fois la journée bien entamée.",
    deliverables: ["UX produit", "Développement", "Architecture front"],
    cover: "fluxo",
  },
  {
    slug: "fondation-vermeer",
    title: "Fondation Vermeer",
    category: "institutionnel",
    categoryLabel: "Site institutionnel",
    description:
      "Site d'une fondation culturelle : agenda, expositions, espace presse et contenus éditoriaux structurés pour une lecture confortable sur tous les écrans.",
    deliverables: ["Architecture de l'information", "CMS éditorial", "Accessibilité"],
    cover: "fondation-vermeer",
  },
  {
    slug: "le-verger",
    title: "Le Verger",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    description:
      "Épicerie biologique en ligne : catalogue par rayon, panier simplifié et mise en avant des producteurs locaux sans surcharge visuelle.",
    deliverables: ["Design system", "Catalogue", "Performance"],
    cover: "le-verger",
  },
];

export type Service = {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  icon: "layout" | "cart" | "layers" | "refresh" | "lifebuoy";
};

export const services: Service[] = [
  {
    id: "creation-site",
    index: "01",
    title: "Création de sites web",
    summary:
      "Sites vitrines sur mesure, pensés pour votre message et construits pour durer : direction artistique, contenus, intégration et mise en ligne.",
    deliverables: [
      "Atelier de cadrage et arborescence",
      "Direction artistique et maquettes responsive",
      "Développement et intégration",
      "SEO technique de base",
      "Mise en ligne et formation",
    ],
    icon: "layout",
  },
  {
    id: "e-commerce",
    index: "02",
    title: "Développement e-commerce",
    summary:
      "Boutiques en ligne lisibles et rapides : catalogue, paiement, livraison et outils de gestion sans interface qui ressemble à un tableau de bord.",
    deliverables: [
      "Architecture catalogue et parcours d'achat",
      "Paiement et livraison",
      "Fiches produit et pages de collection",
      "Optimisation de la conversion",
      "Suivi après lancement",
    ],
    icon: "cart",
  },
  {
    id: "applications-web",
    index: "03",
    title: "Applications web",
    summary:
      "Outils métier, espaces clients et plateformes sur mesure : une interface claire, une base de code saine et une évolution facilitée.",
    deliverables: [
      "Cadrage des besoins et prototypage",
      "Design d'interface et design system",
      "Développement front-end et back-end",
      "Connexion à vos outils existants",
      "Documentation et passation",
    ],
    icon: "layers",
  },
  {
    id: "refonte",
    index: "04",
    title: "Refonte de sites",
    summary:
      "Vous existez déjà : on clarifie le discours, on modernise l'identité et on remet la performance et le référencement au niveau.",
    deliverables: [
      "Audit du site actuel",
      "Nouvelle identité et nouveaux contenus",
      "Migration sans perte de référencement",
      "Gain de performance",
      "Bascule accompagnée",
    ],
    icon: "refresh",
  },
  {
    id: "maintenance",
    index: "05",
    title: "Maintenance et accompagnement",
    summary:
      "Un interlocuteur unique après la mise en ligne : mises à jour, sécurité, évolutions et conseil au fil de l'eau.",
    deliverables: [
      "Mises à jour et sauvegardes",
      "Surveillance et sécurité",
      "Évolutions de contenus et de fonctionnalités",
      "Rapports de santé du site",
      "Accompagnement éditorial",
    ],
    icon: "lifebuoy",
  },
];

export const values = [
  {
    title: "Sobriété",
    text: "Chaque élément doit se justifier. Nous retirons jusqu'à ce que le message reste, puis nous affinons.",
  },
  {
    title: "Exigence",
    text: "Détail typographique, accessibilité, performance : le niveau se juge dans les finitions que personne ne remarque.",
  },
  {
    title: "Clarté",
    text: "Un langage direct, des livrables annoncés, des échanges sans jargon. Vous savez toujours où en est le projet.",
  },
  {
    title: "Collaboration",
    text: "Nous construisons avec vous, pas à votre place. Vos retours entrent tôt, souvent, et ils comptent.",
  },
];

export const approach = [
  {
    index: "01",
    title: "Écoute",
    text: "Un échange pour comprendre votre activité, vos objectifs, vos contraintes et ce qui a déjà été tenté.",
  },
  {
    index: "02",
    title: "Conception",
    text: "Arborescence, contenus, direction artistique et maquettes : nous validons la forme avant d'écrire le code.",
  },
  {
    index: "03",
    title: "Fabrication",
    text: "Développement, tests sur tous les écrans, intégration de vos contenus et ajustements en continu.",
  },
  {
    index: "04",
    title: "Livraison",
    text: "Mise en ligne, prise en main, documentation et suivi pour faire évoluer le site dans la durée.",
  },
];
