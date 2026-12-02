import type { Formation, UniversId } from "./types";

/**
 * Barème tarifaire INTER-entreprises (€ HT / personne), calé sur les tarifs
 * publics observés chez M2i Formation (référence marché) :
 *   - logiciel bureautique : ~435 €/jour (ex. Word 2 j = 870 €)
 *   - suites collaboratives : ~490 €/jour
 *   - technique (Power Platform, dev, digital) : ~750 €/jour (une tech 2 j ≈ 1520 €)
 *   - IA : ~790 €/jour (M2i ~910 €/jour ; positionné un peu en dessous)
 * Les parcours certifiants ajoutent un forfait « examen + voucher ».
 *
 * Pour réajuster les prix d'un univers entier : changez UN seul chiffre ici.
 * Tarif intra : toujours sur devis (adapté au groupe).
 */
export const RATE_PER_DAY: Record<UniversId, number> = {
  bureautique: 450,
  "microsoft-365": 490,
  "google-workspace": 490,
  "power-platform": 750,
  developpement: 750,
  "digital-multimedia": 750,
  ia: 790,
};

/** Forfait ajouté aux parcours certifiants (passage de la certification, voucher inclus). */
export const CERT_PREMIUM = 300;

/** Journée = 7 h. Arrondi commercial à la dizaine d'euros. */
export function priceFor(f: Formation): number {
  const days = f.dureeHeures / 7;
  let price = RATE_PER_DAY[f.univers] * days;
  if (f.certifiante) price += CERT_PREMIUM;
  return Math.round(price / 10) * 10;
}

/**
 * Renvoie une copie de la formation avec son tarif inter calculé.
 * Un `tarifInterHT` déjà fixé manuellement (et non-placeholder) est conservé.
 */
export function applyPricing(f: Formation): Formation {
  if (f.tarifInterHT && !f.tarifPlaceholder) return f;
  return { ...f, tarifInterHT: priceFor(f), tarifPlaceholder: false };
}
