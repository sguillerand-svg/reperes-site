import type { UniversId } from "./types";

export interface Univers {
  id: UniversId;
  nom: string;
  /** code technique affiché en mono, ex "U-01" */
  code: string;
  /** phrase d'accroche courte */
  tagline: string;
  description: string;
  /** teinte d'accent discrète (le cobalt reste dominant partout) */
  accent: string;
}

export const UNIVERS: Univers[] = [
  {
    id: "power-platform",
    nom: "Power Platform",
    code: "U-01",
    tagline: "Automatiser et applicatiser le métier, sans attendre la DSI.",
    description:
      "Power Apps, Power Automate, Power BI, Copilot Studio, Dataverse. Du premier flux à l'application métier déployée et gouvernée.",
    accent: "#1a4fe0",
  },
  {
    id: "microsoft-365",
    nom: "Microsoft 365",
    code: "U-02",
    tagline: "Faire travailler les équipes dans le même espace, vraiment.",
    description:
      "Teams, SharePoint, OneDrive, Outlook, Planner, Loop. Collaboration, organisation et gouvernance documentaire.",
    accent: "#2a5be8",
  },
  {
    id: "google-workspace",
    nom: "Google Workspace",
    code: "U-03",
    tagline: "La suite Google maîtrisée, du mail au Apps Script.",
    description:
      "Gmail, Drive, Docs, Sheets, Agenda, Meet, et l'automatisation via Apps Script. Prise en main et usages avancés.",
    accent: "#1a74e0",
  },
  {
    id: "developpement",
    nom: "Développement",
    code: "U-04",
    tagline: "Écrire, versionner et livrer du code qui tient.",
    description:
      "Fondamentaux du web, JavaScript/TypeScript, Python, Git, API. Pour outiller les métiers et pérenniser les projets.",
    accent: "#163fc0",
  },
  {
    id: "bureautique",
    nom: "Bureautique",
    code: "U-05",
    tagline: "Excel, Word, PowerPoint — du réflexe à l'expertise.",
    description:
      "Les socles bureautiques, du niveau débutant aux fonctions avancées (tableaux croisés, Power Query, VBA, mise en page pro).",
    accent: "#1a4fe0",
  },
  {
    id: "digital-multimedia",
    nom: "Digital & Multimédia",
    code: "U-06",
    tagline: "Produire, publier et mesurer sur le web.",
    description:
      "Création graphique, montage, web, SEO, réseaux sociaux et communication digitale. De l'intention au livrable publié.",
    accent: "#2a5be8",
  },
  {
    id: "ia",
    nom: "Intelligence Artificielle",
    code: "U-07",
    tagline: "L'IA générative au service du travail réel.",
    description:
      "Prompting, Copilot, ChatGPT, IA & bureautique, IA & Power Platform. Cadrer les usages, gagner du temps, rester maître.",
    accent: "#1a4fe0",
  },
];

const BY_ID = new Map(UNIVERS.map((u) => [u.id, u]));

export function getUnivers(id: UniversId): Univers {
  const u = BY_ID.get(id);
  if (!u) throw new Error(`Univers inconnu : ${id}`);
  return u;
}
