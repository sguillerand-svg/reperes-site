import type { Formation, ProgramModule } from "../types";

/* Méthodes & évaluation communes — réutilisées puis surchargées si besoin.
   Contenu rédigé originalement pour REPÈRES. */
const METHODES = [
  "Formation-action : chaque notion est mise en pratique sur des cas concrets.",
  "Alternance d'apports structurés et d'ateliers guidés par le formateur.",
  "Travail possible sur vos propres données / processus (intra).",
  "Support de cours, fichiers d'exercices et fiches mémo remis à chaque participant.",
];

const EVALUATION = [
  "Évaluation continue des acquis par exercices pratiques et observation.",
  "Quiz de validation en fin de modules.",
  "Attestation de fin de formation et bilan individualisé.",
];

const EVALUATION_CERT = [
  "Évaluation continue par ateliers pratiques tout au long du parcours.",
  "Examens blancs et révision ciblée des domaines de l'examen officiel.",
  "Passage de la certification (voucher inclus) et attestation de fin de formation.",
];

const base = {
  univers: "power-platform" as const,
  methodes: METHODES,
  evaluation: EVALUATION,
  intraSurDevis: true,
  tarifPlaceholder: true,
  modalites: ["Présentiel", "Distanciel"],
};

const mod = (titre: string, points: string[]): ProgramModule => ({ titre, points });

export const powerPlatform: Formation[] = [
  {
    ...base,
    slug: "power-platform-decouverte",
    titre: "Power Platform : découverte pour décideurs",
    resume:
      "Comprendre ce que la Power Platform change pour l'organisation, et décider où l'engager en priorité.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Dirigeants", "DSI", "responsables métier", "chefs de projet"],
    prerequis: ["Aucun prérequis technique."],
    objectifs: [
      "Situer Power Apps, Power Automate, Power BI et Copilot Studio les uns par rapport aux autres.",
      "Identifier les cas d'usage à forte valeur dans son organisation.",
      "Comprendre les enjeux de licences, de sécurité et de gouvernance.",
      "Repérer les pièges d'un déploiement non cadré.",
    ],
    programme: [
      mod("Panorama de la Power Platform", [
        "Les quatre piliers et leur articulation avec Microsoft 365 et Dataverse.",
        "Le « low-code » : promesses, réalités et limites.",
        "Exemples de solutions réelles par secteur.",
      ]),
      mod("Cas d'usage et valeur métier", [
        "Automatiser un processus manuel : avant / après.",
        "De l'Excel partagé à l'application gouvernée.",
        "Prioriser les chantiers selon l'effort et l'impact.",
      ]),
      mod("Cadre, coûts et gouvernance", [
        "Modèles de licences et ordres de grandeur budgétaires.",
        "Sécurité, conformité et rôle de la DSI.",
        "Les conditions d'un déploiement maîtrisé (Centre d'excellence).",
      ]),
    ],
    pointsForts: [
      "Vision d'ensemble en une demi-journée, sans jargon.",
      "Grille de priorisation repartant avec un premier plan d'action.",
      "Animée par des consultants qui déploient réellement la plateforme.",
    ],
    tags: ["stratégie", "décideurs", "panorama"],
  },
  {
    ...base,
    slug: "power-apps-fondamentaux",
    titre: "Power Apps Canvas : les fondamentaux",
    resume:
      "Concevoir sa première application métier Power Apps, de la source de données à la publication.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Utilisateurs métier",
      "key-users",
      "chefs de projet",
      "futurs makers",
    ],
    prerequis: [
      "Aisance avec l'environnement Microsoft 365.",
      "La logique d'un tableur (lignes, colonnes, formules) est un plus.",
    ],
    objectifs: [
      "Comprendre l'architecture d'une application canvas.",
      "Connecter une application à SharePoint, Excel ou Dataverse.",
      "Construire des écrans, formulaires et galeries fonctionnels.",
      "Écrire des formules Power Fx simples.",
      "Publier et partager l'application à son équipe.",
    ],
    programme: [
      mod("Prendre en main Power Apps", [
        "L'écosystème, les types d'applications, les licences.",
        "Les sources de données et connecteurs.",
        "Créer une première application à partir d'une liste.",
      ]),
      mod("Écrans, contrôles et navigation", [
        "Galeries, formulaires, contrôles de saisie.",
        "Navigation entre écrans et variables de contexte.",
        "Mise en page responsive et identité visuelle.",
      ]),
      mod("Logique avec Power Fx", [
        "Les fondamentaux du langage Power Fx.",
        "Filtrer, trier et rechercher dans les données.",
        "Créer, modifier et supprimer des enregistrements.",
      ]),
      mod("Finaliser et partager", [
        "Tester, corriger et versionner son application.",
        "Publier et gérer les droits de partage.",
        "Bonnes pratiques et pièges courants.",
      ]),
    ],
    pointsForts: [
      "Une application réellement utilisable produite pendant la formation.",
      "Pédagogie par la pratique : 70 % d'atelier.",
      "Transposable immédiatement sur un cas de votre équipe.",
    ],
    tags: ["power apps", "canvas", "low-code", "débutant"],
  },
  {
    ...base,
    slug: "power-apps-perfectionnement",
    titre: "Power Apps Canvas : perfectionnement",
    resume:
      "Industrialiser ses applications canvas : performance, composants réutilisables et Power Fx avancé.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Makers", "développeurs citoyens", "chefs de projet technique"],
    prerequis: [
      "Avoir suivi « Power Apps : les fondamentaux » ou créer déjà des applications canvas.",
    ],
    objectifs: [
      "Structurer une application complexe et maintenable.",
      "Maîtriser Power Fx avancé (collections, délégation, nommées).",
      "Créer des composants et des bibliothèques réutilisables.",
      "Optimiser les performances et le temps de chargement.",
      "Gérer les rôles, erreurs et montées de version.",
    ],
    programme: [
      mod("Power Fx avancé", [
        "Collections, tables et enregistrements imbriqués.",
        "Comprendre et contourner les limites de délégation.",
        "Formules nommées et variables d'état.",
      ]),
      mod("Composants et réutilisabilité", [
        "Créer des composants paramétrables.",
        "Bibliothèques de composants partagées.",
        "Thèmes et cohérence visuelle à l'échelle.",
      ]),
      mod("Performance et robustesse", [
        "Optimiser le chargement et les appels aux données.",
        "Gestion des erreurs et expérience hors-ligne.",
        "Monitoring et App Checker.",
      ]),
      mod("Cycle de vie applicatif", [
        "Environnements, solutions et variables d'environnement.",
        "Du développement à la production.",
        "Documentation et transfert.",
      ]),
    ],
    pointsForts: [
      "Orientée production : vos applications passent à l'échelle.",
      "Patrons de conception éprouvés en entreprise.",
      "Diagnostic de performance sur un cas réel.",
    ],
    tags: ["power apps", "power fx", "avancé", "performance"],
  },
  {
    ...base,
    slug: "power-apps-model-driven",
    titre: "Power Apps : applications pilotées par modèle",
    resume:
      "Construire des applications model-driven robustes sur Dataverse, des tables aux formulaires.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Makers", "consultants fonctionnels", "chefs de projet"],
    prerequis: [
      "Connaître les bases de Power Apps.",
      "Notions de modélisation de données appréciées.",
    ],
    objectifs: [
      "Distinguer canvas et model-driven, et choisir le bon modèle.",
      "Modéliser des données dans Dataverse.",
      "Construire formulaires, vues et tableaux de bord.",
      "Automatiser avec les règles métier et les processus.",
      "Sécuriser l'accès par rôles.",
    ],
    programme: [
      mod("Fondations model-driven & Dataverse", [
        "Principes des applications pilotées par modèle.",
        "Tables, colonnes, relations et clés.",
        "Importer et structurer ses données.",
      ]),
      mod("Interface et expérience", [
        "Formulaires principaux, rapides et cartes.",
        "Vues, graphiques et tableaux de bord.",
        "Plan de site et navigation.",
      ]),
      mod("Logique et automatisation", [
        "Règles métier sans code.",
        "Colonnes calculées et cumulatives.",
        "Introduction aux flux associés.",
      ]),
      mod("Sécurité et déploiement", [
        "Rôles de sécurité et niveaux d'accès.",
        "Solutions et gestion des environnements.",
        "Bonnes pratiques de gouvernance.",
      ]),
    ],
    pointsForts: [
      "La voie royale pour des applications d'entreprise structurées.",
      "Modélisation Dataverse abordée concrètement.",
      "Sécurité par rôles traitée en profondeur.",
    ],
    tags: ["power apps", "model-driven", "dataverse"],
  },
  {
    ...base,
    slug: "power-automate-fondamentaux",
    titre: "Power Automate : automatiser ses processus",
    resume:
      "Créer des flux cloud fiables pour supprimer les tâches répétitives du quotidien.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Utilisateurs métier", "key-users", "assistants", "gestionnaires"],
    prerequis: ["Aisance avec Microsoft 365 (Outlook, SharePoint, Teams)."],
    objectifs: [
      "Comprendre les types de flux et leur déclenchement.",
      "Automatiser des notifications, approbations et mises à jour.",
      "Manipuler des données entre applications.",
      "Gérer les conditions, boucles et variables.",
      "Tester, corriger et fiabiliser un flux.",
    ],
    programme: [
      mod("Comprendre Power Automate", [
        "Flux automatisés, instantanés et planifiés.",
        "Déclencheurs, actions et connecteurs.",
        "Premier flux de notification.",
      ]),
      mod("Logique des flux", [
        "Conditions, branches et contrôle d'exécution.",
        "Boucles « Appliquer à chacun ».",
        "Variables et expressions simples.",
      ]),
      mod("Cas d'usage concrets", [
        "Flux d'approbation (congés, achats, validation de documents).",
        "Synchronisation SharePoint / Outlook / Teams.",
        "Automatiser la collecte via formulaires.",
      ]),
      mod("Fiabiliser et maintenir", [
        "Tester et analyser les exécutions.",
        "Gérer les erreurs et les reprises.",
        "Bonnes pratiques de nommage et de partage.",
      ]),
    ],
    pointsForts: [
      "Des automatisations opérationnelles dès le retour au bureau.",
      "Cas d'usage transposables à tous les services.",
      "Approche « gestion des erreurs » dès le départ.",
    ],
    tags: ["power automate", "automatisation", "workflow", "débutant"],
  },
  {
    ...base,
    slug: "power-automate-perfectionnement",
    titre: "Power Automate : flux avancés",
    resume:
      "Concevoir des flux complexes, robustes et performants : expressions, API et gestion d'erreurs.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Makers confirmés", "développeurs citoyens", "chefs de projet"],
    prerequis: ["Créer déjà des flux Power Automate ou avoir suivi les fondamentaux."],
    objectifs: [
      "Maîtriser les expressions et la manipulation JSON.",
      "Appeler des API et des connecteurs HTTP.",
      "Structurer des flux robustes avec gestion d'erreurs.",
      "Optimiser les performances et les quotas.",
      "Industrialiser avec les solutions et environnements.",
    ],
    programme: [
      mod("Expressions et données", [
        "Langage d'expressions et fonctions clés.",
        "Analyser et construire du JSON.",
        "Manipuler tableaux et objets complexes.",
      ]),
      mod("Intégrations avancées", [
        "Connecteur HTTP et appels d'API REST.",
        "Authentification et sécurisation des appels.",
        "Connecteurs personnalisés (introduction).",
      ]),
      mod("Robustesse et performance", [
        "Portées, gestion d'erreurs et try/catch.",
        "Concurrence, pagination et limites de service.",
        "Alerting et supervision des flux.",
      ]),
      mod("Industrialisation", [
        "Solutions, variables d'environnement et connexions.",
        "Déploiement entre environnements.",
        "Documentation et reprise.",
      ]),
    ],
    pointsForts: [
      "Le niveau qui sépare le bricolage de l'automatisation d'entreprise.",
      "Manipulation JSON et API démystifiées.",
      "Patrons de gestion d'erreurs directement réutilisables.",
    ],
    tags: ["power automate", "api", "json", "avancé"],
  },
  {
    ...base,
    slug: "power-automate-desktop",
    titre: "Power Automate Desktop : l'automatisation RPA",
    resume:
      "Automatiser les tâches sur le poste de travail, même sans API, grâce au RPA de Microsoft.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Utilisateurs métier",
      "contrôleurs de gestion",
      "équipes back-office",
    ],
    prerequis: ["Aisance bureautique. Aucune connaissance en programmation requise."],
    objectifs: [
      "Comprendre le RPA et ses cas d'usage.",
      "Enregistrer et construire des automatisations de bureau.",
      "Manipuler fichiers, Excel, web et applications locales.",
      "Gérer variables, conditions et boucles.",
      "Déclencher et planifier ses automatisations.",
    ],
    programme: [
      mod("Découvrir le RPA", [
        "Principe, périmètre et limites du RPA.",
        "Interface de Power Automate Desktop.",
        "Premier scénario enregistré.",
      ]),
      mod("Automatiser les applications", [
        "Automatisation web et extraction de données.",
        "Automatisation d'Excel et des fichiers.",
        "Interagir avec les applications Windows.",
      ]),
      mod("Logique et robustesse", [
        "Variables, conditions et boucles.",
        "Gestion des erreurs et des exceptions.",
        "Bonnes pratiques de conception.",
      ]),
      mod("Exploiter ses automatisations", [
        "Déclenchement depuis un flux cloud.",
        "Mode assisté vs non assisté.",
        "Maintenance et supervision.",
      ]),
    ],
    pointsForts: [
      "Automatiser là où il n'y a pas d'API, sans coder.",
      "Idéal pour les applications « legacy » et les ressaisies.",
      "Ponts avec les flux cloud couverts.",
    ],
    tags: ["power automate", "rpa", "desktop", "automatisation"],
  },
  {
    ...base,
    slug: "power-bi-fondamentaux",
    titre: "Power BI Desktop : les fondamentaux",
    resume:
      "Transformer ses données en tableaux de bord clairs et interactifs avec Power BI.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Analystes",
      "contrôleurs de gestion",
      "responsables métier",
      "utilisateurs d'Excel",
    ],
    prerequis: ["Bonne maîtrise d'Excel (tableaux, formules)."],
    objectifs: [
      "Importer et nettoyer des données avec Power Query.",
      "Construire un modèle de données simple.",
      "Créer des visuels et des tableaux de bord interactifs.",
      "Écrire des mesures DAX de base.",
      "Publier et partager ses rapports.",
    ],
    programme: [
      mod("Importer et transformer", [
        "Sources de données et connexion.",
        "Nettoyage et transformation avec Power Query.",
        "Combiner plusieurs sources.",
      ]),
      mod("Modéliser", [
        "Tables, relations et schéma en étoile.",
        "Hiérarchies et tables de dates.",
        "Premières mesures DAX.",
      ]),
      mod("Visualiser", [
        "Choisir le bon visuel selon le message.",
        "Interactions, filtres et segments.",
        "Mise en page et storytelling.",
      ]),
      mod("Partager", [
        "Publier sur le service Power BI.",
        "Tableaux de bord et partage.",
        "Actualisation des données.",
      ]),
    ],
    pointsForts: [
      "Un tableau de bord complet construit sur 2 jours.",
      "Power Query traité sérieusement dès le départ.",
      "Conseils de dataviz pour des rapports vraiment lisibles.",
    ],
    tags: ["power bi", "dataviz", "power query", "débutant"],
  },
  {
    ...base,
    slug: "power-bi-dax-modelisation",
    titre: "Power BI : DAX et modélisation avancée",
    resume:
      "Dompter le langage DAX et bâtir des modèles performants pour des analyses fiables.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Analystes", "data analysts", "contrôleurs de gestion confirmés"],
    prerequis: ["Maîtriser les fondamentaux de Power BI."],
    objectifs: [
      "Comprendre les contextes d'évaluation DAX.",
      "Maîtriser CALCULATE et les fonctions de filtre.",
      "Construire des mesures de time intelligence.",
      "Optimiser un modèle et ses performances.",
      "Fiabiliser les calculs métier.",
    ],
    programme: [
      mod("Les fondations du DAX", [
        "Colonnes calculées vs mesures.",
        "Contexte de ligne et contexte de filtre.",
        "La fonction CALCULATE en profondeur.",
      ]),
      mod("Fonctions avancées", [
        "Fonctions d'itération (SUMX, AVERAGEX…).",
        "Variables DAX et lisibilité.",
        "Time intelligence (cumuls, N-1, glissants).",
      ]),
      mod("Modélisation performante", [
        "Schéma en étoile et bonnes pratiques.",
        "Relations, directions de filtre et ambiguïtés.",
        "Réduire la taille et accélérer le modèle.",
      ]),
      mod("Fiabilité", [
        "Débogage des mesures.",
        "Tests et validation des résultats.",
        "Documentation du modèle.",
      ]),
    ],
    pointsForts: [
      "DAX expliqué par les contextes, enfin clair.",
      "Time intelligence maîtrisée sur cas réels.",
      "Optimisation mesurée avant / après.",
    ],
    tags: ["power bi", "dax", "modélisation", "avancé"],
  },
  {
    ...base,
    slug: "power-bi-service-gouvernance",
    titre: "Power BI Service : partage, sécurité et administration",
    resume:
      "Diffuser ses rapports à grande échelle en maîtrisant la sécurité et la gouvernance.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Administrateurs Power BI", "référents data", "responsables SI"],
    prerequis: ["Savoir créer et publier un rapport Power BI."],
    objectifs: [
      "Organiser espaces de travail et applications.",
      "Gérer l'actualisation et les passerelles.",
      "Mettre en place la sécurité au niveau des lignes (RLS).",
      "Comprendre les rôles et la gouvernance du tenant.",
    ],
    programme: [
      mod("Diffuser les rapports", [
        "Espaces de travail et rôles.",
        "Applications Power BI et audiences.",
        "Abonnements et alertes.",
      ]),
      mod("Données et actualisation", [
        "Passerelles de données locales.",
        "Actualisation planifiée et incrémentielle.",
        "Jeux de données partagés.",
      ]),
      mod("Sécurité et gouvernance", [
        "Sécurité au niveau des lignes (RLS).",
        "Paramètres du tenant et administration.",
        "Bonnes pratiques de gouvernance de la donnée.",
      ]),
    ],
    pointsForts: [
      "Le passage à l'échelle du reporting, sans fausse note de sécurité.",
      "RLS mise en œuvre pas à pas.",
      "Vision administrateur du service.",
    ],
    tags: ["power bi", "gouvernance", "sécurité", "administration"],
  },
  {
    ...base,
    slug: "dataverse-modelisation",
    titre: "Dataverse : modéliser et sécuriser les données",
    resume:
      "Poser des fondations de données solides pour vos applications Power Platform.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Makers", "consultants fonctionnels", "architectes de solutions"],
    prerequis: ["Connaître Power Apps ou Power Automate."],
    objectifs: [
      "Comprendre le rôle de Dataverse dans la plateforme.",
      "Modéliser tables, colonnes et relations.",
      "Mettre en place la sécurité par rôles.",
      "Gérer les environnements et les solutions.",
    ],
    programme: [
      mod("Comprendre Dataverse", [
        "Positionnement et avantages.",
        "Tables standard et personnalisées.",
        "Types de colonnes et clés.",
      ]),
      mod("Modéliser", [
        "Relations un-à-plusieurs et plusieurs-à-plusieurs.",
        "Colonnes calculées et cumulatives.",
        "Règles métier.",
      ]),
      mod("Sécuriser et gouverner", [
        "Rôles de sécurité et unités commerciales.",
        "Environnements et solutions.",
        "Bonnes pratiques et pièges.",
      ]),
    ],
    pointsForts: [
      "La brique de données trop souvent négligée, enfin cadrée.",
      "Sécurité par rôles traitée concrètement.",
      "Base indispensable pour des applications d'entreprise.",
    ],
    tags: ["dataverse", "données", "sécurité"],
  },
  {
    ...base,
    slug: "copilot-studio-agents",
    titre: "Copilot Studio : créer des agents conversationnels",
    resume:
      "Concevoir des copilotes et agents conversationnels connectés à vos données et processus.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Makers", "équipes support / RH", "chefs de projet digital"],
    prerequis: ["Aisance avec Microsoft 365. Notions de Power Automate appréciées."],
    objectifs: [
      "Comprendre les agents et copilotes Microsoft.",
      "Créer des sujets de conversation et des déclencheurs.",
      "Connecter un agent à des données et des actions.",
      "Exploiter les réponses génératives sur vos sources.",
      "Publier et surveiller un agent.",
    ],
    programme: [
      mod("Fondamentaux de Copilot Studio", [
        "Agents, copilotes et cas d'usage.",
        "Interface et premiers pas.",
        "Créer un sujet simple.",
      ]),
      mod("Conversations et logique", [
        "Nœuds, variables et conditions.",
        "Déclencheurs et gestion du contexte.",
        "Réponses génératives sur vos documents.",
      ]),
      mod("Connexions et actions", [
        "Appeler des flux Power Automate.",
        "Connecter des sources de connaissances.",
        "Transfert vers un agent humain.",
      ]),
      mod("Déployer et piloter", [
        "Canaux de publication (Teams, web…).",
        "Sécurité et authentification.",
        "Analyse et amélioration continue.",
      ]),
    ],
    pointsForts: [
      "L'IA conversationnelle rendue concrète et gouvernable.",
      "Connexion aux données et processus de l'entreprise.",
      "Un agent publié à l'issue de la formation.",
    ],
    tags: ["copilot studio", "ia", "agents", "chatbot"],
  },
  {
    ...base,
    slug: "power-platform-gouvernance-coe",
    titre: "Power Platform : gouvernance et Centre d'excellence",
    resume:
      "Déployer la Power Platform à grande échelle sans perdre le contrôle : le kit CoE en pratique.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Administrateurs", "DSI", "architectes", "responsables sécurité"],
    prerequis: ["Bonne connaissance de la Power Platform et d'Azure AD / Entra ID."],
    objectifs: [
      "Définir une stratégie de gouvernance adaptée.",
      "Mettre en place environnements et politiques (DLP).",
      "Déployer et exploiter le CoE Starter Kit.",
      "Monitorer l'adoption et sécuriser les usages.",
    ],
    programme: [
      mod("Stratégie de gouvernance", [
        "Enjeux du low-code à l'échelle.",
        "Modèles de gouvernance (centralisé / fédéré).",
        "Rôles, responsabilités et communauté de makers.",
      ]),
      mod("Cadre technique", [
        "Stratégie d'environnements.",
        "Politiques de prévention de perte de données (DLP).",
        "Gestion des connecteurs et des licences.",
      ]),
      mod("CoE Starter Kit", [
        "Installer et configurer le kit.",
        "Tableaux de bord d'adoption et d'inventaire.",
        "Flux de conformité et d'audit.",
      ]),
      mod("Sécurité et pérennité", [
        "Sécurisation des environnements de production.",
        "Plan de reprise et cycle de vie applicatif.",
        "Accompagnement de la montée en maturité.",
      ]),
    ],
    pointsForts: [
      "Le passage à l'échelle maîtrisé, pas subi.",
      "CoE Starter Kit déployé en atelier.",
      "Retours d'expérience de déploiements réels.",
    ],
    tags: ["gouvernance", "coe", "sécurité", "administration", "avancé"],
  },
  {
    ...base,
    slug: "power-apps-automate-app-metier",
    titre: "Parcours : construire une application métier complète",
    resume:
      "De l'expression du besoin à l'application déployée : Power Apps, Power Automate et Dataverse réunis.",
    niveau: "Intermédiaire",
    dureeHeures: 28,
    dureeLabel: "4 jours (28 h)",
    publics: ["Makers", "chefs de projet", "équipes digitalisation"],
    prerequis: ["Avoir des bases en Power Apps et Power Automate."],
    objectifs: [
      "Cadrer un besoin métier et le traduire en solution.",
      "Modéliser les données dans Dataverse.",
      "Construire l'application et ses automatisations.",
      "Sécuriser, tester et déployer la solution.",
      "Organiser la maintenance et le transfert.",
    ],
    programme: [
      mod("Cadrage et modélisation", [
        "Recueil du besoin et parcours utilisateur.",
        "Modèle de données Dataverse.",
        "Maquettage de l'application.",
      ]),
      mod("Construction de l'application", [
        "Écrans, formulaires et logique Power Fx.",
        "Composants réutilisables.",
        "Expérience utilisateur soignée.",
      ]),
      mod("Automatisation des processus", [
        "Flux d'approbation et notifications.",
        "Intégrations Microsoft 365.",
        "Gestion des erreurs.",
      ]),
      mod("Déploiement et pérennité", [
        "Sécurité et rôles.",
        "Solutions et environnements.",
        "Tests, documentation et transfert.",
      ]),
    ],
    pointsForts: [
      "Un projet de bout en bout, pas des exercices isolés.",
      "La méthode REPÈRES appliquée à un cas réel.",
      "Une solution déployable à l'issue du parcours.",
    ],
    tags: ["parcours", "power apps", "power automate", "projet"],
  },
  {
    ...base,
    slug: "power-bi-pl-300",
    titre: "Parcours certifiant PL-300 : Power BI Data Analyst",
    resume:
      "Se préparer et se certifier à l'examen Microsoft PL-300, de la préparation des données à la diffusion.",
    niveau: "Intermédiaire",
    dureeHeures: 35,
    dureeLabel: "5 jours (35 h)",
    publics: ["Analystes de données", "contrôleurs de gestion", "consultants BI"],
    prerequis: ["Maîtriser Excel. Une première expérience de Power BI est recommandée."],
    objectifs: [
      "Préparer, modéliser et visualiser les données.",
      "Maîtriser le DAX attendu à l'examen.",
      "Déployer et sécuriser les ressources Power BI.",
      "Valider la certification Microsoft PL-300.",
    ],
    programme: [
      mod("Préparer les données", [
        "Connexion, nettoyage et transformation (Power Query).",
        "Profilage et qualité des données.",
        "Combinaison de sources.",
      ]),
      mod("Modéliser", [
        "Schéma en étoile et relations.",
        "Mesures DAX et time intelligence.",
        "Optimisation du modèle.",
      ]),
      mod("Visualiser et analyser", [
        "Conception de rapports efficaces.",
        "Analyse et mise en évidence des tendances.",
        "Accessibilité et storytelling.",
      ]),
      mod("Déployer et préparer l'examen", [
        "Espaces de travail, RLS et diffusion.",
        "Examens blancs et révisions ciblées.",
        "Stratégie le jour de l'examen.",
      ]),
    ],
    pointsForts: [
      "Préparation alignée sur les objectifs officiels de l'examen.",
      "Examens blancs et correction commentée.",
      "Voucher de certification inclus.",
    ],
    evaluation: EVALUATION_CERT,
    certifiante: true,
    certification: "Microsoft PL-300",
    cpf: true,
    tags: ["power bi", "certification", "pl-300", "cpf", "parcours"],
  },
  {
    ...base,
    slug: "power-platform-pl-900",
    titre: "Parcours certifiant PL-900 : Power Platform Fundamentals",
    resume:
      "Acquérir et certifier les fondamentaux de la Power Platform avec l'examen Microsoft PL-900.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Tout public", "key-users", "chefs de projet", "commerciaux avant-vente"],
    prerequis: ["Aucun prérequis technique."],
    objectifs: [
      "Comprendre la valeur métier de la Power Platform.",
      "Identifier les composants et leurs usages.",
      "Découvrir les fonctionnalités clés de chaque produit.",
      "Valider la certification Microsoft PL-900.",
    ],
    programme: [
      mod("Valeur métier", [
        "Vue d'ensemble de la Power Platform.",
        "Cas d'usage et bénéfices.",
        "Intégration avec Microsoft 365, Dynamics 365 et Azure.",
      ]),
      mod("Composants principaux", [
        "Power Apps, Power Automate, Power BI, Power Pages.",
        "Copilot Studio et agents.",
        "Dataverse et connecteurs.",
      ]),
      mod("Préparer l'examen PL-900", [
        "Révision par domaine d'examen.",
        "Examen blanc commenté.",
        "Conseils et passage.",
      ]),
    ],
    pointsForts: [
      "La certification d'entrée idéale pour toute l'organisation.",
      "Accessible sans bagage technique.",
      "Voucher de certification inclus.",
    ],
    evaluation: EVALUATION_CERT,
    certifiante: true,
    certification: "Microsoft PL-900",
    cpf: true,
    tags: ["power platform", "certification", "pl-900", "cpf", "débutant"],
  },
  {
    ...base,
    slug: "power-apps-pl-200",
    titre: "Parcours certifiant PL-200 : Power Platform Functional Consultant",
    resume:
      "Devenir consultant fonctionnel Power Platform et viser la certification Microsoft PL-200.",
    niveau: "Avancé",
    dureeHeures: 35,
    dureeLabel: "5 jours (35 h)",
    publics: ["Consultants fonctionnels", "makers confirmés", "chefs de projet technique"],
    prerequis: [
      "Bonne connaissance de Power Apps, Power Automate et Dataverse.",
    ],
    objectifs: [
      "Configurer Dataverse et la sécurité.",
      "Créer applications canvas et model-driven.",
      "Automatiser avec Power Automate et Copilot Studio.",
      "Préparer et valider l'examen Microsoft PL-200.",
    ],
    programme: [
      mod("Configurer Dataverse", [
        "Modélisation, relations et sécurité.",
        "Importation et gestion des données.",
        "Règles métier et automatisations natives.",
      ]),
      mod("Créer des applications", [
        "Applications canvas avancées.",
        "Applications model-driven.",
        "Expérience utilisateur et composants.",
      ]),
      mod("Automatiser et étendre", [
        "Flux Power Automate avancés.",
        "Agents Copilot Studio.",
        "Intégrations et connecteurs.",
      ]),
      mod("Préparer l'examen PL-200", [
        "Révision par domaine.",
        "Examens blancs.",
        "Stratégie de passage.",
      ]),
    ],
    pointsForts: [
      "Le parcours de référence pour les consultants fonctionnels.",
      "Couvre toute la chaîne de la plateforme.",
      "Voucher de certification inclus.",
    ],
    evaluation: EVALUATION_CERT,
    certifiante: true,
    certification: "Microsoft PL-200",
    cpf: true,
    tags: ["power platform", "certification", "pl-200", "cpf", "consultant"],
  },
  {
    ...base,
    slug: "power-pages-portails",
    titre: "Power Pages : créer des portails web",
    resume:
      "Construire des sites et portails web connectés à Dataverse, en interne comme en externe.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Makers", "chefs de projet web", "équipes relation client"],
    prerequis: ["Connaître Dataverse et les bases de Power Apps."],
    objectifs: [
      "Comprendre l'usage des portails Power Pages.",
      "Créer des pages, formulaires et listes connectés à Dataverse.",
      "Gérer l'authentification et la sécurité des visiteurs.",
      "Personnaliser le design et publier le site.",
    ],
    programme: [
      mod("Découvrir Power Pages", [
        "Cas d'usage internes et externes.",
        "Studio de conception et modèles.",
        "Première page connectée aux données.",
      ]),
      mod("Données et formulaires", [
        "Listes et formulaires Dataverse.",
        "Validation et logique de saisie.",
        "Recherche et filtres.",
      ]),
      mod("Sécurité et design", [
        "Authentification et rôles web.",
        "Sécurité des tables et des pages.",
        "Personnalisation du thème et du code.",
      ]),
      mod("Publier et maintenir", [
        "Nom de domaine et mise en ligne.",
        "Performance et bonnes pratiques.",
        "Maintenance et évolutions.",
      ]),
    ],
    pointsForts: [
      "Des portails web sans développement lourd.",
      "Connexion directe aux données de l'entreprise.",
      "Sécurité des accès externes traitée sérieusement.",
    ],
    tags: ["power pages", "portail", "web", "dataverse"],
  },
];
