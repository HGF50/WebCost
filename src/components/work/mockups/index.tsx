import type { ComponentType } from "react";
import { MaisonLumenMockup } from "./MaisonLumen";
import { AtelierNovaMockup } from "./AtelierNova";
import { TableRougeMockup } from "./TableRouge";
import { FluxoMockup } from "./Fluxo";
import { FondationVermeerMockup } from "./FondationVermeer";
import { LeVergerMockup } from "./LeVerger";

/**
 * Maquettes des projets de démonstration (concepts fictifs).
 * Clé = champ `cover` du projet dans `src/lib/data.ts`.
 */
export const mockups: Record<string, ComponentType> = {
  "maison-lumen": MaisonLumenMockup,
  "atelier-nova": AtelierNovaMockup,
  "table-rouge": TableRougeMockup,
  fluxo: FluxoMockup,
  "fondation-vermeer": FondationVermeerMockup,
  "le-verger": LeVergerMockup,
};

/** Adresse affichée dans la barre du navigateur de la maquette. */
export const mockupUrls: Record<string, string> = {
  "maison-lumen": "maison-lumen.fr",
  "atelier-nova": "atelier-nova.shop",
  "table-rouge": "tablerouge.fr",
  fluxo: "fluxo.app",
  "fondation-vermeer": "fondation-vermeer.org",
  "le-verger": "leverger.fr",
};
