export type UniversId =
  | "power-platform"
  | "microsoft-365"
  | "google-workspace"
  | "developpement"
  | "bureautique"
  | "digital-multimedia"
  | "ia";

export type Niveau = "Débutant" | "Intermédiaire" | "Avancé" | "Tous niveaux";

export interface ProgramModule {
  titre: string;
  points: string[];
}

export interface Formation {
  /** identifiant d'URL, unique sur tout le catalogue */
  slug: string;
  titre: string;
  univers: UniversId;
  /** accroche courte : cartes + meta description */
  resume: string;
  niveau: Niveau;
  /** public visé */
  publics: string[];
  prerequis: string[];
  objectifs: string[];
  programme: ProgramModule[];
  pointsForts: string[];
  /** méthodes pédagogiques */
  methodes: string[];
  /** modalités d'évaluation */
  evaluation: string[];
  /** durée en heures (pour tri / filtres / JSON-LD) */
  dureeHeures: number;
  /** libellé lisible, ex "2 jours (14 h)" */
  dureeLabel: string;
  /** tarif inter, €/personne HT */
  tarifInterHT?: number;
  /** true tant que le tarif réel n'est pas confirmé par l'utilisateur */
  tarifPlaceholder?: boolean;
  intraSurDevis?: boolean;
  delaiAcces?: string;
  /** présentiel, distanciel, mixte… */
  modalites?: string[];
  accessibilite?: string;
  certifiante?: boolean;
  /** ex "TOSA", "PCIE" — placeholder tant que non confirmé */
  certification?: string;
  cpf?: boolean;
  codeCpf?: string;
  tags?: string[];
}
