/**
 * Configuration globale du site WebCost.
 * C'est le seul endroit à modifier pour changer l'e-mail, le numéro WhatsApp
 * ou le nom de domaine affiché.
 *
 * À RENSEIGNER avant mise en production :
 * - email / whatsappNumber / whatsappDisplay : vos vraies coordonnées.
 * - url : votre domaine final (impacte sitemap, canonical, Open Graph).
 */
export const siteConfig = {
  name: "WebCost",
  role: "Digital Studio",
  slogan: "Le digital mérite mieux que l’ordinaire.",
  description:
    "WebCost est un studio digital qui conçoit et développe des sites web, des boutiques en ligne et des applications web sur mesure.",

  /** Adresse e-mail de contact (à renseigner). */
  email: "contact@webcost.studio",

  /** Numéro WhatsApp au format international, sans "+" ni espaces (à renseigner). */
  whatsappNumber: "2250170091130",
  whatsappDisplay: "+225 01 70 09 11 30",

  /** Texte pré-rempli dans la conversation WhatsApp. */
  whatsappMessage:
    "Bonjour WebCost, je souhaite démarrer un projet et j'aimerais en discuter.",

  /**
   * Domaine utilisé pour les métadonnées (canonical, sitemap, Open Graph).
   * À remplacer par le domaine personnalisé dès qu'il est connecté.
   */
  url: "https://webcost.haccandypaulo.workers.dev",
} as const;

export const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappMessage,
)}`;

export const mailtoHref = `mailto:${siteConfig.email}`;
