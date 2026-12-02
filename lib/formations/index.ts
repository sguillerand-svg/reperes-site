import type { Formation, UniversId } from "./types";
import { powerPlatform } from "./data/power-platform";
import { microsoft365 } from "./data/microsoft-365";
import { googleWorkspace } from "./data/google-workspace";
import { developpement } from "./data/developpement";
import { bureautique } from "./data/bureautique";
import { digitalMultimedia } from "./data/digital-multimedia";
import { ia } from "./data/ia";
import { applyPricing } from "./pricing";

export type { Formation, UniversId, ProgramModule, Niveau } from "./types";
export { UNIVERS, getUnivers } from "./univers";
export type { Univers } from "./univers";
export { RATE_PER_DAY, CERT_PREMIUM, priceFor } from "./pricing";

/** Catalogue complet, dans l'ordre des univers, avec tarifs inter calculés. */
export const FORMATIONS: Formation[] = [
  ...powerPlatform,
  ...microsoft365,
  ...googleWorkspace,
  ...developpement,
  ...bureautique,
  ...digitalMultimedia,
  ...ia,
].map(applyPricing);

// Garde-fou : des slugs dupliqués casseraient le routage SSG.
const seen = new Set<string>();
for (const f of FORMATIONS) {
  if (seen.has(f.slug)) {
    throw new Error(`Slug de formation dupliqué : « ${f.slug} »`);
  }
  seen.add(f.slug);
}

const BY_SLUG = new Map(FORMATIONS.map((f) => [f.slug, f]));

export function getFormation(slug: string): Formation | undefined {
  return BY_SLUG.get(slug);
}

export function getByUnivers(id: UniversId): Formation[] {
  return FORMATIONS.filter((f) => f.univers === id);
}

export function countByUnivers(id: UniversId): number {
  return getByUnivers(id).length;
}

export const ALL_SLUGS: string[] = FORMATIONS.map((f) => f.slug);

export const CATALOGUE_COUNT = FORMATIONS.length;

/** Affichage du tarif inter, avec gestion des placeholders. */
export function formatTarif(f: Formation): string {
  if (f.tarifInterHT && !f.tarifPlaceholder) {
    return `${f.tarifInterHT.toLocaleString("fr-FR")} € HT / pers.`;
  }
  return "Tarif sur demande";
}

/** Tarif court pour les cartes. */
export function formatTarifCourt(f: Formation): string {
  if (f.tarifInterHT && !f.tarifPlaceholder) {
    return `${f.tarifInterHT.toLocaleString("fr-FR")} € HT`;
  }
  return "Sur demande";
}
