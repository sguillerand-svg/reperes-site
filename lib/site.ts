/**
 * Configuration centrale du site REPÈRES.
 * Les champs marqués PLACEHOLDER sont à confirmer par le client
 * (SIRET, Qualiopi, coordonnées, codes CPF, etc.).
 */

export const SITE = {
  name: "REPÈRES",
  legalName: "REPÈRES", // PLACEHOLDER — raison sociale exacte à confirmer
  tagline: "Organisme de formation & cabinet Power Platform",
  baseline:
    "On forme vos équipes. On construit vos outils. Vous gardez les repères.",
  description:
    "REPÈRES forme les équipes et déploie des solutions Power Platform et Microsoft 365. Catalogue de formations certifiantes, cabinet d'expertise et accompagnement sur mesure.",
  url: "https://www.reperes-formation.fr", // PLACEHOLDER — domaine à confirmer
  email: "contact@reperes-formation.fr", // PLACEHOLDER
  tel: "", // PLACEHOLDER
  adresse: "", // PLACEHOLDER
  ville: "Paris", // PLACEHOLDER
  qualiopi: "", // PLACEHOLDER — numéro de déclaration d'activité / certification Qualiopi
  siret: "", // PLACEHOLDER
  formateurs: 10,
} as const;

/** Préfixe d'URL pour les assets (vide en local/Vercel, "/reperes-site" sur GitHub Pages). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV: NavItem[] = [
  { label: "Formations", href: "/formations" },
  { label: "Expertise", href: "/expertise" },
  { label: "IA", href: "/ia" },
  { label: "Équipe", href: "/equipe" },
  { label: "Références", href: "/references" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LEGAL: NavItem[] = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Contact", href: "/contact" },
];
