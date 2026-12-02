import type { Formation, ProgramModule } from "../types";

/* Méthodes & évaluation communes — réutilisées puis surchargées si besoin.
   Contenu rédigé originalement pour REPÈRES. */
const METHODES = [
  "Formation-action : chaque fonctionnalité est mise en pratique sur des cas concrets.",
  "Alternance d'apports structurés et d'ateliers guidés par le formateur.",
  "Travail possible sur vos propres documents / espaces d'équipe (intra).",
  "Support de cours, fichiers d'exercices et fiches mémo remis à chaque participant.",
];

const EVALUATION = [
  "Évaluation continue des acquis par exercices pratiques et observation.",
  "Quiz de validation en fin de modules.",
  "Attestation de fin de formation et bilan individualisé.",
];

const base = {
  univers: "microsoft-365" as const,
  methodes: METHODES,
  evaluation: EVALUATION,
  intraSurDevis: true,
  tarifPlaceholder: true,
  modalites: ["Présentiel", "Distanciel"],
};

const mod = (titre: string, points: string[]): ProgramModule => ({ titre, points });

export const microsoft365: Formation[] = [
  {
    ...base,
    slug: "teams-fondamentaux",
    titre: "Microsoft Teams : les fondamentaux",
    resume:
      "Prendre en main Teams pour échanger, travailler à plusieurs et arrêter de tout envoyer par mail.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Tout collaborateur", "nouveaux arrivants", "équipes qui démarrent sur Teams"],
    prerequis: ["Savoir utiliser un ordinateur et sa messagerie."],
    objectifs: [
      "Comprendre la logique d'équipes, de canaux et de conversations.",
      "Communiquer par messages, mentions et réactions au bon endroit.",
      "Partager et co-éditer des fichiers sans multiplier les versions.",
      "Participer à une réunion et utiliser le partage d'écran.",
      "Organiser son espace et retrouver rapidement l'information.",
    ],
    programme: [
      mod("Se repérer dans Teams", [
        "Équipes, canaux, conversations et messages privés.",
        "L'interface, les notifications et l'application mobile.",
        "Quand utiliser Teams plutôt que l'e-mail.",
      ]),
      mod("Communiquer efficacement", [
        "Rédiger un message clair, mentionner, répondre dans le fil.",
        "Réactions, annonces et messages importants.",
        "Rechercher une information dans les conversations.",
      ]),
      mod("Collaborer sur les fichiers", [
        "Déposer, ouvrir et co-éditer un document dans un canal.",
        "Comprendre le lien avec SharePoint et OneDrive.",
        "Partager un lien plutôt qu'une pièce jointe.",
      ]),
      mod("Réunions au quotidien", [
        "Rejoindre et planifier une réunion.",
        "Micro, caméra, partage d'écran et clavardage.",
        "Bonnes pratiques de réunion à distance.",
      ]),
    ],
    pointsForts: [
      "Opérationnel sur Teams dès le lendemain.",
      "Les bons réflexes « canal plutôt que mail » ancrés par la pratique.",
      "Transposable sur l'organisation réelle de votre équipe (intra).",
    ],
    tags: ["teams", "collaboration", "débutant"],
  },
  {
    ...base,
    slug: "teams-reunions-collaboration-avancee",
    titre: "Microsoft Teams : animer réunions et collaboration avancée",
    resume:
      "Faire de Teams un vrai espace de travail d'équipe : réunions efficaces, canaux structurés et applications intégrées.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Managers", "animateurs d'équipe", "chefs de projet", "référents Teams"],
    prerequis: ["Utiliser Teams au quotidien (ou avoir suivi les fondamentaux)."],
    objectifs: [
      "Préparer et animer une réunion Teams réellement productive.",
      "Exploiter les fonctions avancées : notes, enregistrement, salles pour petits groupes.",
      "Structurer une équipe et ses canaux pour qu'ils restent lisibles.",
      "Ajouter des onglets et applications utiles (fichiers, tâches, notes).",
      "Poser des règles de collaboration partagées par tous.",
    ],
    programme: [
      mod("Animer des réunions qui avancent", [
        "Ordre du jour, invitations et rôles des participants.",
        "Salles pour petits groupes, sondages et prise de notes partagée.",
        "Enregistrement, transcription et suivi des actions.",
      ]),
      mod("Structurer une équipe", [
        "Modèle d'équipe, canaux standard et privés.",
        "Onglets : fichiers, OneNote, Planner, site SharePoint.",
        "Nommer, ranger et archiver pour rester lisible.",
      ]),
      mod("Collaborer au-delà du chat", [
        "Co-édition de documents et commentaires.",
        "Applications intégrées utiles au quotidien.",
        "Travailler avec des invités externes.",
      ]),
      mod("Règles du jeu d'équipe", [
        "Charte de communication et bons canaux.",
        "Gérer notifications et disponibilité.",
        "Éviter la dispersion de l'information.",
      ]),
    ],
    pointsForts: [
      "Des réunions plus courtes et des décisions suivies d'effet.",
      "Une équipe Teams enfin rangée et durable.",
      "Des règles de collaboration applicables immédiatement.",
    ],
    tags: ["teams", "réunions", "collaboration", "intermédiaire"],
  },
  {
    ...base,
    slug: "sharepoint-utilisateur",
    titre: "SharePoint : utilisateur au quotidien",
    resume:
      "Travailler sereinement sur les sites et bibliothèques SharePoint de son équipe sans rien casser.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Tout collaborateur", "équipes documentaires", "nouveaux arrivants"],
    prerequis: ["Aisance avec l'environnement Windows et la bureautique."],
    objectifs: [
      "Comprendre ce qu'est un site SharePoint et son rôle.",
      "Naviguer dans les bibliothèques et retrouver ses documents.",
      "Déposer, co-éditer et versionner des fichiers en toute confiance.",
      "Utiliser métadonnées, affichages et recherche pour gagner du temps.",
      "Partager un document au bon périmètre.",
    ],
    programme: [
      mod("Comprendre SharePoint", [
        "Sites, bibliothèques et listes : à quoi ça sert.",
        "Le lien avec Teams et OneDrive.",
        "Se repérer dans un site d'équipe.",
      ]),
      mod("Gérer ses documents", [
        "Déposer, ouvrir et co-éditer un fichier.",
        "Historique des versions et récupération.",
        "Extraire / archiver et verrouillage.",
      ]),
      mod("Retrouver l'information vite", [
        "Métadonnées et colonnes.",
        "Affichages, tris et filtres.",
        "Recherche efficace dans un site.",
      ]),
      mod("Partager sans risque", [
        "Partager un lien au bon périmètre.",
        "Comprendre les droits hérités.",
        "Bonnes pratiques et pièges à éviter.",
      ]),
    ],
    pointsForts: [
      "La fin des « où est la dernière version ? ».",
      "Les bons gestes pour ne pas désorganiser un site partagé.",
      "Recherche et affichages traités concrètement.",
    ],
    tags: ["sharepoint", "documents", "débutant"],
  },
  {
    ...base,
    slug: "sharepoint-creer-administrer-sites",
    titre: "SharePoint : créer et administrer des sites",
    resume:
      "Concevoir des sites d'équipe et de communication structurés, sécurisés et faciles à vivre.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Propriétaires de sites", "référents SharePoint", "chefs de projet", "équipes communication"],
    prerequis: ["Être utilisateur de SharePoint et de Microsoft 365."],
    objectifs: [
      "Choisir entre site d'équipe et site de communication.",
      "Créer des bibliothèques et listes avec métadonnées pertinentes.",
      "Construire des pages modernes claires et attrayantes.",
      "Gérer les autorisations sans créer d'usine à gaz.",
      "Structurer la navigation et le cycle de vie des contenus.",
    ],
    programme: [
      mod("Concevoir un site", [
        "Site d'équipe vs site de communication.",
        "Modèles, structure et navigation.",
        "Cadrer les besoins avant de construire.",
      ]),
      mod("Bibliothèques et listes", [
        "Colonnes, types de contenu et métadonnées.",
        "Affichages, tri, filtres et regroupements.",
        "Validation et mise en forme conditionnelle.",
      ]),
      mod("Pages et mise en valeur", [
        "Pages modernes et composants WebPart.",
        "Actualités et mise en avant de documents.",
        "Cohérence visuelle et accessibilité.",
      ]),
      mod("Autorisations et gouvernance", [
        "Groupes, niveaux d'autorisation et héritage.",
        "Partage interne et externe maîtrisé.",
        "Cycle de vie, archivage et bonnes pratiques.",
      ]),
    ],
    pointsForts: [
      "Un site réellement utilisable construit pendant la formation.",
      "La gestion des droits démystifiée, sans sur-complexité.",
      "Pensée « expérience utilisateur » et non pile de dossiers.",
    ],
    tags: ["sharepoint", "administration", "sites", "intermédiaire"],
  },
  {
    ...base,
    slug: "onedrive-stocker-partager",
    titre: "OneDrive : stocker, synchroniser et partager",
    resume:
      "Reprendre la main sur ses fichiers : tout retrouver, travailler partout et partager proprement.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Tout collaborateur", "nouveaux arrivants", "équipes nomades"],
    prerequis: ["Disposer d'un compte Microsoft 365."],
    objectifs: [
      "Comprendre le rôle de OneDrive face à SharePoint et au poste local.",
      "Synchroniser ses fichiers et travailler hors connexion.",
      "Partager un document ou un dossier au bon niveau de droit.",
      "Récupérer une version antérieure ou un fichier supprimé.",
    ],
    programme: [
      mod("Comprendre OneDrive", [
        "OneDrive, SharePoint et le poste : qui fait quoi.",
        "Accéder à ses fichiers depuis le web, le poste et le mobile.",
        "Fichiers à la demande et espace disque.",
      ]),
      mod("Synchroniser et travailler partout", [
        "Installer et configurer la synchronisation.",
        "Travailler hors connexion puis se resynchroniser.",
        "Gérer les conflits de version.",
      ]),
      mod("Partager et sécuriser", [
        "Liens de partage et niveaux de droit.",
        "Historique des versions et corbeille.",
        "Bonnes pratiques et pièges du partage.",
      ]),
    ],
    pointsForts: [
      "Fini les fichiers perdus sur le bureau ou une clé USB.",
      "Le partage par lien enfin maîtrisé.",
      "Format court et directement applicable.",
    ],
    tags: ["onedrive", "fichiers", "partage", "débutant"],
  },
  {
    ...base,
    slug: "outlook-maitrise-messagerie",
    titre: "Outlook : maîtriser sa messagerie",
    resume:
      "Dompter sa boîte de réception et gagner un temps réel sur le traitement quotidien des e-mails.",
    niveau: "Tous niveaux",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Tout collaborateur", "assistants", "managers", "équipes support"],
    prerequis: ["Utiliser une messagerie électronique."],
    objectifs: [
      "Organiser sa boîte avec dossiers, catégories et règles.",
      "Rédiger des e-mails clairs et efficaces.",
      "Traiter sa boîte avec une méthode (inbox zéro).",
      "Utiliser recherche, actions rapides et éléments à suivre.",
      "Gérer signatures, réponses automatiques et pièces jointes.",
    ],
    programme: [
      mod("Organiser sa boîte", [
        "Dossiers, catégories et favoris.",
        "Règles de tri automatique.",
        "Courrier indésirable et nettoyage.",
      ]),
      mod("Rédiger et répondre", [
        "E-mails clairs : objet, structure, destinataires.",
        "Signatures, modèles et éléments rapides.",
        "Pièces jointes et liens vers le cloud.",
      ]),
      mod("Traiter avec méthode", [
        "Principe de l'inbox zéro.",
        "Indicateurs de suivi et rappels.",
        "Actions rapides et raccourcis.",
      ]),
      mod("Outils qui font gagner du temps", [
        "Recherche avancée et dossiers de recherche.",
        "Réponses automatiques et délégation.",
        "Bonnes pratiques d'une messagerie saine.",
      ]),
    ],
    pointsForts: [
      "Une méthode concrète pour vider sa boîte sans stress.",
      "Des règles et actions rapides configurées en atelier.",
      "Adapté à tous les niveaux, chacun repart avec ses réglages.",
    ],
    tags: ["outlook", "messagerie", "productivité"],
  },
  {
    ...base,
    slug: "outlook-agenda-taches",
    titre: "Outlook : gérer son temps (agenda et tâches)",
    resume:
      "Transformer Outlook en véritable outil d'organisation : agenda, rendez-vous, tâches et priorités.",
    niveau: "Intermédiaire",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Managers", "assistants", "chefs de projet", "tout collaborateur"],
    prerequis: ["Utiliser Outlook pour sa messagerie."],
    objectifs: [
      "Structurer son agenda et planifier ses rendez-vous.",
      "Organiser et partager des réunions efficacement.",
      "Gérer ses tâches et le suivi des e-mails.",
      "Articuler agenda, tâches et priorités au quotidien.",
    ],
    programme: [
      mod("Maîtriser son agenda", [
        "Rendez-vous, événements et récurrences.",
        "Catégories, disponibilités et fuseaux horaires.",
        "Partage et consultation des agendas.",
      ]),
      mod("Organiser ses réunions", [
        "Inviter, proposer un créneau, suivre les réponses.",
        "Assistant planification et salles.",
        "Lien avec les réunions Teams.",
      ]),
      mod("Piloter ses tâches", [
        "Tâches, indicateurs de suivi et rappels.",
        "Lien avec Microsoft To Do.",
        "Articuler agenda et priorités de la journée.",
      ]),
    ],
    pointsForts: [
      "Une organisation du temps reprise en main en une demi-journée.",
      "La passerelle agenda / tâches / To Do clarifiée.",
      "Des réglages personnels mis en place pendant l'atelier.",
    ],
    tags: ["outlook", "agenda", "organisation", "productivité"],
  },
  {
    ...base,
    slug: "planner-todo-taches-equipe",
    titre: "Planner & To Do : gérer les tâches d'équipe",
    resume:
      "Suivre qui fait quoi, pour quand : des listes To Do personnelles aux tableaux d'équipe Planner.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Managers", "chefs de projet", "équipes opérationnelles", "coordinateurs"],
    prerequis: ["Disposer d'un compte Microsoft 365 et utiliser Teams est un plus."],
    objectifs: [
      "Distinguer les usages de To Do (perso) et Planner (équipe).",
      "Créer un plan, des compartiments et des tâches claires.",
      "Assigner, échéancer et suivre l'avancement.",
      "Intégrer Planner dans Teams et relier ses tâches dans To Do.",
    ],
    programme: [
      mod("Organiser ses tâches avec To Do", [
        "Listes, Ma journée et tâches importantes.",
        "Rappels, échéances et récurrences.",
        "Tâches Outlook et e-mails à suivre regroupés.",
      ]),
      mod("Piloter une équipe avec Planner", [
        "Plans, compartiments et étiquettes.",
        "Affectation, échéances et pièces jointes.",
        "Vues tableau, graphiques et planning.",
      ]),
      mod("Intégrer au quotidien", [
        "Planner comme onglet dans Teams.",
        "Mes tâches rassemblées dans To Do.",
        "Rituels de suivi simples et tenables.",
      ]),
    ],
    pointsForts: [
      "Une vision claire de « qui fait quoi » dès la sortie.",
      "Le bon outil pour le bon besoin : perso vs équipe.",
      "Un tableau d'équipe mis en place sur un cas réel.",
    ],
    tags: ["planner", "to do", "tâches", "équipe", "débutant"],
  },
  {
    ...base,
    slug: "onenote-prise-notes-structuree",
    titre: "OneNote : prise de notes structurée",
    resume:
      "Centraliser notes, réunions et idées dans des blocs-notes partagés que l'on retrouve vraiment.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Tout collaborateur", "managers", "assistants", "équipes projet"],
    prerequis: ["Aisance bureautique de base."],
    objectifs: [
      "Structurer un bloc-notes en sections et pages.",
      "Prendre des notes riches (texte, images, tableaux, fichiers).",
      "Partager et co-rédiger un bloc-notes d'équipe.",
      "Retrouver une information grâce à la recherche et aux étiquettes.",
    ],
    programme: [
      mod("Structurer ses notes", [
        "Blocs-notes, sections et pages.",
        "Modèles de page et mise en forme.",
        "Dessin, images et captures.",
      ]),
      mod("Enrichir et retrouver", [
        "Tableaux, fichiers et liens.",
        "Étiquettes, tâches et éléments à suivre.",
        "Recherche dans tout un bloc-notes.",
      ]),
      mod("Collaborer et connecter", [
        "Partage et co-rédaction d'équipe.",
        "Notes de réunion liées à Outlook et Teams.",
        "Synchronisation multi-appareils.",
      ]),
    ],
    pointsForts: [
      "Un bloc-notes d'équipe opérationnel à la fin de la session.",
      "Les notes de réunion enfin reliées à l'agenda.",
      "Méthode simple pour ne plus rien chercher.",
    ],
    tags: ["onenote", "notes", "organisation", "débutant"],
  },
  {
    ...base,
    slug: "loop-cocreation",
    titre: "Microsoft Loop : co-créer en temps réel",
    resume:
      "Travailler à plusieurs sur des composants et des pages vivants, partagés d'un outil à l'autre.",
    niveau: "Intermédiaire",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Équipes projet", "chefs de projet", "animateurs d'équipe", "référents collaboratifs"],
    prerequis: ["Être à l'aise avec Teams et Microsoft 365."],
    objectifs: [
      "Comprendre la logique de Loop : composants, pages et espaces.",
      "Créer et partager des composants réutilisables dans Teams et Outlook.",
      "Co-éditer une page Loop en temps réel.",
      "Organiser un espace de travail d'équipe autour d'un projet.",
    ],
    programme: [
      mod("Découvrir Loop", [
        "Composants, pages et espaces : les concepts.",
        "Loop face à OneNote, SharePoint et Planner.",
        "Premiers pas dans l'application Loop.",
      ]),
      mod("Composants au fil de l'eau", [
        "Insérer un composant dans Teams ou Outlook.",
        "Listes, tâches, tableaux et votes synchronisés.",
        "Co-édition en temps réel et mentions.",
      ]),
      mod("Espace de projet", [
        "Structurer un espace d'équipe.",
        "Centraliser notes, liens et suivis.",
        "Bonnes pratiques et limites actuelles.",
      ]),
    ],
    pointsForts: [
      "La co-création en temps réel rendue concrète.",
      "Des composants partagés d'un outil M365 à l'autre.",
      "Un espace de projet monté pendant l'atelier.",
    ],
    tags: ["loop", "collaboration", "co-création", "intermédiaire"],
  },
  {
    ...base,
    slug: "forms-formulaires-sondages",
    titre: "Microsoft Forms : formulaires et sondages",
    resume:
      "Créer des questionnaires, sondages et quiz en quelques minutes et exploiter les réponses.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Tout collaborateur", "RH", "formateurs", "équipes communication / qualité"],
    prerequis: ["Disposer d'un compte Microsoft 365."],
    objectifs: [
      "Créer un formulaire ou un sondage adapté à son besoin.",
      "Choisir les bons types de questions et la logique de branchement.",
      "Diffuser au bon public et gérer les réponses.",
      "Analyser les résultats et les exporter vers Excel.",
    ],
    programme: [
      mod("Construire un formulaire", [
        "Types de questions et options.",
        "Mise en forme, sections et thème.",
        "Branchement conditionnel.",
      ]),
      mod("Diffuser et collecter", [
        "Liens, QR code et intégration dans Teams.",
        "Paramètres de réponse et anonymat.",
        "Collecte interne ou externe.",
      ]),
      mod("Exploiter les réponses", [
        "Synthèse et graphiques intégrés.",
        "Export et analyse dans Excel.",
        "Du sondage au quiz noté.",
      ]),
    ],
    pointsForts: [
      "Un formulaire prêt à diffuser à la fin de la session.",
      "Le branchement conditionnel traité concrètement.",
      "Le pont vers Excel pour aller plus loin.",
    ],
    tags: ["forms", "sondage", "formulaire", "débutant"],
  },
  {
    ...base,
    slug: "microsoft-365-prise-en-main",
    titre: "Microsoft 365 : prise en main du socle collaboratif",
    resume:
      "Comprendre comment les outils Microsoft 365 s'articulent et prendre les bons réflexes d'équipe.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Nouveaux arrivants", "équipes en bascule vers M365", "tout collaborateur"],
    prerequis: ["Aisance bureautique de base."],
    objectifs: [
      "Se repérer dans l'écosystème Microsoft 365.",
      "Comprendre où ranger et partager ses fichiers (OneDrive, SharePoint, Teams).",
      "Communiquer et collaborer avec les bons outils.",
      "Co-éditer un document en ligne sans multiplier les versions.",
      "Adopter des réflexes de sécurité et d'organisation.",
    ],
    programme: [
      mod("Panorama de Microsoft 365", [
        "Les grandes familles d'outils et leurs usages.",
        "Le navigateur, les applications et le mobile.",
        "Où chercher quoi : la carte des outils.",
      ]),
      mod("Fichiers et stockage", [
        "OneDrive, SharePoint et Teams : qui fait quoi.",
        "Co-édition et historique des versions.",
        "Partager par lien plutôt qu'en pièce jointe.",
      ]),
      mod("Communiquer et collaborer", [
        "E-mail, chat Teams ou canal : le bon canal.",
        "Réunions et notes partagées.",
        "Tâches et agendas partagés.",
      ]),
      mod("Bons réflexes", [
        "Organisation personnelle et de l'équipe.",
        "Sécurité, partage et confidentialité.",
        "Plan d'adoption des premiers jours.",
      ]),
    ],
    pointsForts: [
      "Une vue d'ensemble claire pour ne plus être perdu.",
      "La carte « quel outil pour quel besoin » offerte.",
      "Les bons réflexes posés dès le départ (intra).",
    ],
    tags: ["microsoft 365", "socle", "collaboration", "débutant"],
  },
  {
    ...base,
    slug: "copilot-microsoft-365",
    titre: "Copilot pour Microsoft 365 : gagner du temps au quotidien",
    resume:
      "Utiliser l'IA Copilot dans Teams, Word, Outlook et Excel pour accélérer les tâches du quotidien, avec méthode et vigilance.",
    niveau: "Tous niveaux",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Tout collaborateur", "managers", "assistants", "équipes dotées de licences Copilot"],
    prerequis: ["Utiliser Microsoft 365 au quotidien et disposer d'une licence Copilot."],
    objectifs: [
      "Comprendre ce que Copilot sait faire (et ne sait pas faire).",
      "Rédiger des invites (prompts) claires et efficaces.",
      "Accélérer la rédaction, la synthèse et la préparation de réunions.",
      "Exploiter Copilot dans Word, Outlook, Teams, PowerPoint et Excel.",
      "Garder un regard critique : vérification, confidentialité, droits d'accès.",
    ],
    programme: [
      mod("Comprendre Copilot", [
        "Principe, périmètre et limites de l'IA générative.",
        "Ce que Copilot voit de vos données (et la sécurité).",
        "Premiers usages dans le quotidien.",
      ]),
      mod("Bien demander : l'art du prompt", [
        "Structurer une invite claire et contextualisée.",
        "Itérer et préciser pour un meilleur résultat.",
        "Gabarits d'invites réutilisables.",
      ]),
      mod("Copilot dans les applications", [
        "Word et Outlook : rédiger, résumer, reformuler.",
        "Teams : synthèse de réunion et actions.",
        "PowerPoint et Excel : créer et analyser plus vite.",
      ]),
      mod("Esprit critique et cadre", [
        "Vérifier et corriger les réponses.",
        "Confidentialité et droits d'accès.",
        "Bonnes pratiques et cas à éviter.",
      ]),
    ],
    pointsForts: [
      "Des cas d'usage concrets, service par service.",
      "Une bibliothèque d'invites prêtes à réutiliser.",
      "L'esprit critique et le cadre de sécurité abordés sérieusement.",
    ],
    tags: ["copilot", "ia", "productivité", "microsoft 365"],
  },
  {
    ...base,
    slug: "bookings-prise-rendez-vous",
    titre: "Microsoft Bookings : gérer la prise de rendez-vous",
    resume:
      "Mettre en place un système de réservation en ligne pour fluidifier la prise de rendez-vous.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Équipes accueil / support", "RH", "indépendants", "services clients"],
    prerequis: ["Disposer d'un compte Microsoft 365 avec Bookings activé."],
    objectifs: [
      "Configurer un calendrier Bookings et ses services.",
      "Gérer le personnel, les disponibilités et les durées.",
      "Publier une page de réservation et personnaliser l'expérience.",
      "Automatiser confirmations, rappels et liens de réunion Teams.",
    ],
    programme: [
      mod("Configurer Bookings", [
        "Créer un calendrier et définir les services.",
        "Personnel, horaires et disponibilités.",
        "Règles de réservation et délais.",
      ]),
      mod("Publier et personnaliser", [
        "Page de réservation et identité visuelle.",
        "Champs de collecte et politique d'annulation.",
        "Réservations internes et externes.",
      ]),
      mod("Automatiser le suivi", [
        "Confirmations et rappels automatiques.",
        "Liens de réunion Teams intégrés.",
        "Suivi des rendez-vous dans l'agenda.",
      ]),
    ],
    pointsForts: [
      "Un système de réservation en ligne opérationnel en une demi-journée.",
      "La fin des allers-retours pour caler un créneau.",
      "Rappels et visio Teams automatisés.",
    ],
    tags: ["bookings", "rendez-vous", "automatisation", "débutant"],
  },
  {
    ...base,
    slug: "whiteboard-viva-engage-collaboration",
    titre: "Whiteboard & Viva Engage : collaboration visuelle et communauté",
    resume:
      "Animer des ateliers visuels avec Whiteboard et faire vivre les communautés internes avec Viva Engage.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Animateurs d'équipe", "équipes communication interne", "managers", "facilitateurs"],
    prerequis: ["Être à l'aise avec Teams et Microsoft 365."],
    objectifs: [
      "Animer un atelier collaboratif avec Microsoft Whiteboard.",
      "Utiliser modèles, notes et formes pour structurer les idées.",
      "Comprendre le rôle de Viva Engage dans la communication interne.",
      "Créer et animer une communauté et publier au bon endroit.",
    ],
    programme: [
      mod("Collaborer avec Whiteboard", [
        "Tableau blanc, notes, formes et modèles.",
        "Animer un brainstorming à distance.",
        "Whiteboard dans une réunion Teams.",
      ]),
      mod("Faire vivre les communautés", [
        "Viva Engage : principe et usages.",
        "Créer et animer une communauté.",
        "Publications, sondages et questions / réponses.",
      ]),
      mod("Au service de l'équipe", [
        "Quand utiliser chaque outil.",
        "Bonnes pratiques d'animation.",
        "Relier ateliers et communication interne.",
      ]),
    ],
    pointsForts: [
      "Deux leviers d'animation et d'engagement en une demi-journée.",
      "Un atelier Whiteboard mené en conditions réelles.",
      "Des idées concrètes pour dynamiser la communication interne.",
    ],
    tags: ["whiteboard", "viva engage", "collaboration", "communauté"],
  },
  {
    ...base,
    slug: "word-collaboration-documents-pro",
    titre: "Word : collaboration et documents professionnels",
    resume:
      "Produire à plusieurs des documents Word soignés, structurés et faciles à maintenir.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Assistants", "équipes documentaires", "chefs de projet", "tout rédacteur"],
    prerequis: ["Savoir rédiger un document simple dans Word."],
    objectifs: [
      "Structurer un document long avec les styles et le sommaire.",
      "Co-rédiger et suivre les modifications à plusieurs.",
      "Utiliser modèles, en-têtes et mise en page professionnelle.",
      "Gérer commentaires, révisions et comparaison de versions.",
      "Finaliser et partager un document propre.",
    ],
    programme: [
      mod("Structurer un document long", [
        "Styles, titres et table des matières.",
        "Sections, en-têtes, pieds de page et pagination.",
        "Modèles réutilisables.",
      ]),
      mod("Rédiger à plusieurs", [
        "Co-édition en temps réel dans le cloud.",
        "Commentaires et mentions.",
        "Suivi des modifications et acceptation.",
      ]),
      mod("Soigner la mise en forme", [
        "Tableaux, images et légendes.",
        "Cohérence visuelle et accessibilité.",
        "Insertion de composants et liens.",
      ]),
      mod("Finaliser et partager", [
        "Comparer et fusionner des versions.",
        "Vérifier et protéger le document.",
        "Partager, exporter en PDF et diffuser.",
      ]),
    ],
    pointsForts: [
      "Des documents longs enfin structurés et maintenables.",
      "La co-rédaction et le suivi des modifications maîtrisés.",
      "Un modèle d'entreprise réutilisable construit en atelier.",
    ],
    tags: ["word", "documents", "collaboration", "intermédiaire"],
  },
  {
    ...base,
    slug: "excel-en-ligne-essentiels",
    titre: "Excel en ligne : les essentiels",
    resume:
      "Travailler à plusieurs sur des classeurs Excel dans le navigateur, avec les fonctions qui comptent.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Tout collaborateur", "équipes de gestion", "assistants", "utilisateurs nomades"],
    prerequis: ["Connaître les bases d'un tableur."],
    objectifs: [
      "Créer et organiser un classeur dans Excel en ligne.",
      "Utiliser les formules et fonctions essentielles.",
      "Mettre en forme et exploiter des tableaux et des filtres.",
      "Co-éditer un classeur et le partager en toute sécurité.",
      "Comprendre les limites d'Excel en ligne face à la version bureau.",
    ],
    programme: [
      mod("Prendre en main Excel en ligne", [
        "Interface web et différences avec le bureau.",
        "Créer, enregistrer et organiser un classeur.",
        "Saisie, format des cellules et mise en forme.",
      ]),
      mod("Calculer et analyser", [
        "Formules et fonctions essentielles (SOMME, MOYENNE, SI…).",
        "Références relatives et absolues.",
        "Tableaux, tris et filtres.",
      ]),
      mod("Visualiser", [
        "Mise en forme conditionnelle.",
        "Graphiques simples et lisibles.",
        "Figer les volets et mise en page.",
      ]),
      mod("Collaborer", [
        "Co-édition en temps réel et commentaires.",
        "Partage et niveaux de droit.",
        "Historique des versions.",
      ]),
    ],
    pointsForts: [
      "Les fonctions utiles au quotidien, sans se noyer.",
      "La co-édition et le partage traités concrètement.",
      "Les différences web / bureau clarifiées une bonne fois.",
    ],
    tags: ["excel", "tableur", "en ligne", "débutant"],
  },
  {
    ...base,
    slug: "powerpoint-teams-presenter-distance",
    titre: "PowerPoint & Teams : présenter à distance",
    resume:
      "Concevoir des diapositives qui portent le message et les présenter avec aisance en réunion Teams.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Managers", "commerciaux", "formateurs", "chefs de projet"],
    prerequis: ["Savoir créer une présentation PowerPoint simple."],
    objectifs: [
      "Structurer un message clair et une narration efficace.",
      "Concevoir des diapositives lisibles et sobres.",
      "Maîtriser les outils de présentation à distance dans Teams.",
      "Utiliser le mode présentateur, les notes et l'interaction.",
      "Gérer le partage, l'enregistrement et la diffusion.",
    ],
    programme: [
      mod("Construire le message", [
        "Fil narratif et plan de présentation.",
        "Une idée par diapositive.",
        "Trames et modèles d'entreprise.",
      ]),
      mod("Concevoir les diapositives", [
        "Lisibilité : texte, visuels et contrastes.",
        "Schémas simples et données parlantes.",
        "Transitions et animations à bon escient.",
      ]),
      mod("Présenter dans Teams", [
        "Partage de présentation et mode présentateur.",
        "Notes, pointeur et affichage du public.",
        "Sondages et interactions pour capter l'attention.",
      ]),
      mod("Diffuser", [
        "Enregistrer une présentation.",
        "Partager le support après la réunion.",
        "Bonnes pratiques de présentation à distance.",
      ]),
    ],
    pointsForts: [
      "Des diapositives sobres qui servent vraiment le propos.",
      "L'aisance en réunion Teams travaillée en conditions réelles.",
      "Mode présentateur et interactions maîtrisés.",
    ],
    tags: ["powerpoint", "teams", "présentation", "intermédiaire"],
  },
  {
    ...base,
    slug: "sharepoint-teams-gouvernance-documentaire",
    titre: "Gouvernance documentaire SharePoint et Teams",
    resume:
      "Organiser durablement les documents de l'entreprise : structure, droits, cycle de vie et conformité.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Responsables documentaires", "référents SharePoint / Teams", "DSI", "qualité / conformité"],
    prerequis: [
      "Bonne connaissance de SharePoint et de Teams.",
      "Responsabilité sur des espaces documentaires d'équipe.",
    ],
    objectifs: [
      "Définir une architecture documentaire claire et durable.",
      "Structurer les droits d'accès sans créer d'usine à gaz.",
      "Mettre en place métadonnées, types de contenu et plans de classement.",
      "Gérer le cycle de vie : rétention, archivage et suppression.",
      "Sensibiliser les équipes aux bons usages.",
    ],
    programme: [
      mod("Architecture documentaire", [
        "Sites, bibliothèques et espaces d'équipe.",
        "Plan de classement et conventions de nommage.",
        "Articuler Teams, SharePoint et OneDrive.",
      ]),
      mod("Métadonnées et classement", [
        "Types de contenu et colonnes de métadonnées.",
        "Affichages, recherche et découverte.",
        "Hub de contenu et cohérence à l'échelle.",
      ]),
      mod("Droits et sécurité", [
        "Modèle d'autorisations lisible et maintenable.",
        "Partage interne et externe maîtrisé.",
        "Étiquettes de confidentialité (sensibilisation).",
      ]),
      mod("Cycle de vie et conformité", [
        "Rétention, archivage et suppression.",
        "Versioning et traçabilité.",
        "Charte documentaire et conduite du changement.",
      ]),
    ],
    pointsForts: [
      "Une gouvernance pensée pour durer, pas un rangement ponctuel.",
      "Le modèle de droits simplifié et réellement tenable.",
      "Cycle de vie et conformité traités concrètement.",
    ],
    tags: ["sharepoint", "teams", "gouvernance", "documents", "avancé"],
  },
  {
    ...base,
    slug: "stream-reunions-enregistrees",
    titre: "Microsoft Stream et réunions enregistrées",
    resume:
      "Enregistrer, retrouver et partager ses réunions et vidéos internes sans encombrer les boîtes mail.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Animateurs d'équipe", "communication interne", "formateurs", "managers"],
    prerequis: ["Utiliser Teams et Microsoft 365."],
    objectifs: [
      "Comprendre le fonctionnement de Stream dans Microsoft 365.",
      "Enregistrer une réunion Teams et retrouver la vidéo.",
      "Partager une vidéo au bon périmètre.",
      "Exploiter transcription, chapitres et commentaires.",
    ],
    programme: [
      mod("Comprendre Stream", [
        "Stream, Teams, SharePoint et OneDrive : où vivent les vidéos.",
        "Enregistrer une réunion Teams.",
        "Retrouver et organiser ses vidéos.",
      ]),
      mod("Partager et exploiter", [
        "Partage par lien et droits d'accès.",
        "Transcription, sous-titres et chapitres.",
        "Commentaires et accès pour les absents.",
      ]),
      mod("Bonnes pratiques", [
        "Quand enregistrer (et quand s'en abstenir).",
        "Confidentialité et durée de conservation.",
        "Alléger les boîtes mail avec les liens.",
      ]),
    ],
    pointsForts: [
      "Fini les vidéos lourdes envoyées par mail.",
      "Transcription et chapitres pour gagner du temps.",
      "Les questions de confidentialité abordées clairement.",
    ],
    tags: ["stream", "vidéo", "réunions", "débutant"],
  },
];
