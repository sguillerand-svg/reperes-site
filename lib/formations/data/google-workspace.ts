import type { Formation, ProgramModule } from "../types";

/* Méthodes & évaluation communes — réutilisées puis surchargées si besoin.
   Contenu rédigé originalement pour REPÈRES. */
const METHODES = [
  "Formation-action : chaque notion est mise en pratique sur des cas concrets.",
  "Alternance d’apports structurés et d’ateliers guidés par le formateur.",
  "Travail possible sur vos propres documents / processus (intra).",
  "Support de cours, fichiers d’exercices et fiches mémo remis à chaque participant.",
];

const EVALUATION = [
  "Évaluation continue des acquis par exercices pratiques et observation.",
  "Quiz de validation en fin de modules.",
  "Attestation de fin de formation et bilan individualisé.",
];

const base = {
  univers: "google-workspace" as const,
  methodes: METHODES,
  evaluation: EVALUATION,
  intraSurDevis: true,
  tarifPlaceholder: true,
  modalites: ["Présentiel", "Distanciel"],
};

const mod = (titre: string, points: string[]): ProgramModule => ({ titre, points });

export const googleWorkspace: Formation[] = [
  {
    ...base,
    slug: "google-workspace-prise-en-main",
    titre: "Google Workspace : prise en main, le socle",
    resume:
      "Prendre ses repères dans Google Workspace et adopter les bons réflexes dès le premier jour.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: [
      "Nouveaux arrivants",
      "équipes qui migrent vers Google Workspace",
      "tout public",
    ],
    prerequis: ["Savoir utiliser un navigateur web."],
    objectifs: [
      "Se connecter et naviguer entre les applications depuis un seul compte.",
      "Comprendre la logique du cloud et du travail collaboratif.",
      "Situer Gmail, Drive, Docs, Sheets, Agenda et Meet les uns par rapport aux autres.",
      "Adopter les gestes de partage et d’enregistrement automatique.",
    ],
    programme: [
      mod("Le compte et l’espace de travail", [
        "Connexion, profil et lanceur d’applications.",
        "Interface commune et recherche globale.",
        "Travailler en ligne : enregistrement automatique et historique.",
      ]),
      mod("Les applications au quotidien", [
        "Messagerie, agenda et visioconférence en un coup d’œil.",
        "Documents, feuilles de calcul et présentations.",
        "Stocker et retrouver ses fichiers dans Drive.",
      ]),
      mod("Collaborer sans se tromper", [
        "Partager un document et choisir le bon droit d’accès.",
        "Commentaires, mentions et édition à plusieurs.",
        "Bonnes pratiques et pièges de confidentialité.",
      ]),
    ],
    pointsForts: [
      "Le tour complet de la suite en une demi-journée, sans survol.",
      "Les réflexes collaboratifs acquis avant tout usage avancé.",
      "Idéal pour réussir une bascule d’équipe vers Google Workspace.",
    ],
    tags: ["google workspace", "prise en main", "collaboration", "débutant"],
  },
  {
    ...base,
    slug: "gmail-maitrise",
    titre: "Gmail : maîtriser sa messagerie",
    resume:
      "Reprendre la main sur sa boîte de réception et gagner du temps chaque jour avec Gmail.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Tout utilisateur de la messagerie",
      "assistants",
      "gestionnaires",
    ],
    prerequis: ["Disposer d’un compte Google Workspace."],
    objectifs: [
      "Organiser sa boîte avec libellés, filtres et recherche avancée.",
      "Traiter efficacement son flux de messages (méthode « boîte à zéro »).",
      "Automatiser le classement et les réponses récurrentes.",
      "Gérer plusieurs identités, signatures et absences.",
      "Collaborer depuis Gmail (tâches, agenda, discussion).",
    ],
    programme: [
      mod("Comprendre et paramétrer Gmail", [
        "Interface, volets et affichages personnalisables.",
        "Signatures, modèles et réponses automatiques.",
        "Raccourcis clavier qui changent le quotidien.",
      ]),
      mod("Organiser et retrouver", [
        "Libellés, catégories et importance.",
        "Recherche avancée et opérateurs.",
        "Filtres pour trier automatiquement les messages.",
      ]),
      mod("Traiter son flux sereinement", [
        "Méthode de traitement et boîte à zéro.",
        "Report, rappel et messages programmés.",
        "Réduire le bruit : notifications et désabonnements.",
      ]),
      mod("Collaborer depuis la messagerie", [
        "Créer une tâche ou un événement depuis un e-mail.",
        "Discussion et espaces intégrés.",
        "Déléguer et gérer une boîte partagée.",
      ]),
    ],
    pointsForts: [
      "Une boîte de réception enfin sous contrôle dès le lendemain.",
      "Filtres et recherche traités en profondeur, pas en surface.",
      "Méthode de traitement concrète et transposable.",
    ],
    tags: ["gmail", "messagerie", "productivité", "débutant"],
  },
  {
    ...base,
    slug: "google-drive-stocker-partager",
    titre: "Google Drive : stocker, organiser et partager",
    resume:
      "Ranger ses fichiers dans le cloud et les partager en toute sécurité, en individuel comme en équipe.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Tout public",
      "équipes projet",
      "référents documentaires",
    ],
    prerequis: ["Savoir utiliser un navigateur et manipuler des fichiers."],
    objectifs: [
      "Comprendre la différence entre Mon Drive et les Drive partagés.",
      "Organiser une arborescence claire et pérenne.",
      "Partager fichiers et dossiers avec les bons niveaux d’accès.",
      "Synchroniser ses fichiers sur son poste de travail.",
      "Retrouver rapidement n’importe quel document.",
    ],
    programme: [
      mod("Prendre en main Drive", [
        "Mon Drive, Drive partagés et stockage.",
        "Importer, créer et prévisualiser des fichiers.",
        "Formats Google et compatibilité avec Office.",
      ]),
      mod("Organiser et retrouver", [
        "Arborescence, couleurs et raccourcis.",
        "Recherche avancée et filtres.",
        "Favoris, récents et suivi des fichiers.",
      ]),
      mod("Partager en sécurité", [
        "Partage par personne, par lien et par groupe.",
        "Droits : lecteur, commentateur, éditeur.",
        "Propriété, transfert et bonnes pratiques de confidentialité.",
      ]),
      mod("Travailler hors ligne et sur son poste", [
        "Application de synchronisation pour ordinateur.",
        "Accès hors connexion.",
        "Versions, corbeille et récupération.",
      ]),
    ],
    pointsForts: [
      "La distinction Mon Drive / Drive partagés enfin claire.",
      "Le partage traité comme un sujet de sécurité, pas un détail.",
      "Une arborescence d’équipe conçue pendant la formation.",
    ],
    tags: ["google drive", "stockage", "partage", "cloud", "débutant"],
  },
  {
    ...base,
    slug: "google-docs-collaboratif",
    titre: "Google Docs : traitement de texte collaboratif",
    resume:
      "Rédiger, mettre en forme et co-écrire des documents professionnels à plusieurs, en temps réel.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Tout rédacteur",
      "assistants",
      "équipes projet",
    ],
    prerequis: ["Aisance avec un traitement de texte (quel qu’il soit)."],
    objectifs: [
      "Mettre en forme un document long avec styles et sommaire.",
      "Co-rédiger en temps réel avec commentaires et suggestions.",
      "Insérer images, tableaux et liens proprement.",
      "Structurer un modèle réutilisable.",
      "Exporter et partager au bon format.",
    ],
    programme: [
      mod("Rédiger et mettre en forme", [
        "Styles de titres, paragraphes et listes.",
        "Sommaire automatique et plan du document.",
        "En-têtes, pieds de page et pagination.",
      ]),
      mod("Enrichir le document", [
        "Images, tableaux et dessins.",
        "Liens, signets et renvois.",
        "Pavés intelligents et menus déroulants.",
      ]),
      mod("Co-rédiger à plusieurs", [
        "Commentaires, mentions et attribution de tâches.",
        "Mode suggestion et validation des modifications.",
        "Historique des versions et comparaison.",
      ]),
      mod("Modèles, partage et export", [
        "Créer et réutiliser un modèle.",
        "Partager et gérer les droits.",
        "Exporter en PDF, Word et autres formats.",
      ]),
    ],
    pointsForts: [
      "La co-rédaction en temps réel traitée sérieusement.",
      "Documents longs et structurés, pas seulement des notes.",
      "Un modèle d’entreprise produit pendant l’atelier.",
    ],
    tags: ["google docs", "traitement de texte", "collaboration", "débutant"],
  },
  {
    ...base,
    slug: "google-sheets-fondamentaux",
    titre: "Google Sheets : les fondamentaux",
    resume:
      "Construire et exploiter des tableaux de calcul fiables, des formules de base à la mise en forme.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Utilisateurs débutants sur tableur",
      "assistants",
      "gestionnaires",
    ],
    prerequis: ["Savoir se servir d’un ordinateur. Aucune notion de tableur requise."],
    objectifs: [
      "Saisir et mettre en forme des données proprement.",
      "Écrire des formules et fonctions de calcul courantes.",
      "Trier, filtrer et mettre en forme conditionnellement.",
      "Créer un premier graphique lisible.",
      "Partager et co-éditer une feuille en sécurité.",
    ],
    programme: [
      mod("Prendre en main le tableur", [
        "Classeurs, feuilles, cellules et plages.",
        "Saisie, formats de nombres et de dates.",
        "Mise en forme et mise en page.",
      ]),
      mod("Calculer avec des formules", [
        "Références relatives et absolues.",
        "Fonctions essentielles (SOMME, MOYENNE, SI, NB.SI…).",
        "Repérer et corriger les erreurs de formule.",
      ]),
      mod("Exploiter ses données", [
        "Tri et filtres.",
        "Mise en forme conditionnelle.",
        "Figer des lignes et travailler sur de grandes listes.",
      ]),
      mod("Visualiser et partager", [
        "Créer et paramétrer un graphique.",
        "Partage, droits et commentaires.",
        "Historique des versions et protection des cellules.",
      ]),
    ],
    pointsForts: [
      "Des bases solides, sans trou, pour ne plus subir le tableur.",
      "Formules introduites par la logique, pas par cœur.",
      "Fichiers d’exercices progressifs à conserver.",
    ],
    tags: ["google sheets", "tableur", "formules", "débutant"],
  },
  {
    ...base,
    slug: "google-sheets-perfectionnement",
    titre: "Google Sheets : perfectionnement, formules et tableaux croisés dynamiques",
    resume:
      "Passer à l’analyse avancée : fonctions puissantes, tableaux croisés dynamiques et automatisation sans code.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Utilisateurs confirmés de Sheets",
      "analystes",
      "contrôleurs de gestion",
    ],
    prerequis: [
      "Maîtriser les bases de Google Sheets (formules simples, tri, filtres).",
    ],
    objectifs: [
      "Maîtriser les fonctions de recherche et les formules matricielles.",
      "Construire et exploiter des tableaux croisés dynamiques.",
      "Nettoyer et consolider des données de plusieurs sources.",
      "Utiliser QUERY et les fonctions dynamiques.",
      "Automatiser des traitements sans écrire de code.",
    ],
    programme: [
      mod("Formules avancées", [
        "RECHERCHEX, INDEX/EQUIV et recherches multicritères.",
        "Fonctions logiques et texte imbriquées.",
        "Formules matricielles dynamiques (ARRAYFORMULA, FILTER).",
      ]),
      mod("Analyser avec les tableaux croisés dynamiques", [
        "Créer, regrouper et filtrer un TCD.",
        "Champs calculés et segments (slicers).",
        "Croiser dates, catégories et indicateurs.",
      ]),
      mod("Données et consolidation", [
        "Importer et consolider plusieurs feuilles (IMPORTRANGE).",
        "Nettoyer les données (SPLIT, fractionnement, doublons).",
        "Interroger ses données avec QUERY.",
      ]),
      mod("Fiabiliser et automatiser sans code", [
        "Validation des données et listes déroulantes.",
        "Mise en forme conditionnelle avancée.",
        "Automatisations simples et bonnes pratiques de performance.",
      ]),
    ],
    pointsForts: [
      "Les tableaux croisés dynamiques enfin maîtrisés de bout en bout.",
      "QUERY et les fonctions dynamiques, la vraie montée de niveau.",
      "Des cas d’analyse directement transposables à vos données.",
    ],
    tags: ["google sheets", "tableaux croisés dynamiques", "query", "avancé"],
  },
  {
    ...base,
    slug: "google-slides-presentations",
    titre: "Google Slides : des présentations qui marquent",
    resume:
      "Concevoir des présentations claires et professionnelles, à présenter seul ou à plusieurs.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Tout public amené à présenter",
      "commerciaux",
      "formateurs",
    ],
    prerequis: ["Aisance avec l’environnement Google Workspace."],
    objectifs: [
      "Structurer un message avant de construire les diapositives.",
      "Utiliser thèmes et masques pour une mise en forme cohérente.",
      "Intégrer images, tableaux, graphiques et vidéos.",
      "Co-construire une présentation à plusieurs.",
      "Présenter avec aisance (notes, mode présentateur).",
    ],
    programme: [
      mod("Poser les bases", [
        "Du message au plan de la présentation.",
        "Thèmes, mises en page et masques des diapositives.",
        "Cohérence visuelle : couleurs, polices, alignements.",
      ]),
      mod("Enrichir les diapositives", [
        "Images, formes et icônes.",
        "Tableaux et graphiques liés à Sheets.",
        "Vidéos, audio et transitions mesurées.",
      ]),
      mod("Collaborer sur la présentation", [
        "Partage, commentaires et co-édition.",
        "Historique des versions.",
        "Importer et exporter (PowerPoint, PDF).",
      ]),
      mod("Présenter avec impact", [
        "Notes de l’orateur et mode présentateur.",
        "Diffuser à distance via Meet.",
        "Boucle automatique et publication.",
      ]),
    ],
    pointsForts: [
      "On part du message, pas du gabarit : des présentations qui portent.",
      "Masques et thèmes pour une cohérence sans effort.",
      "Conseils concrets pour le moment de la prise de parole.",
    ],
    tags: ["google slides", "présentation", "communication", "débutant"],
  },
  {
    ...base,
    slug: "google-agenda-organisation",
    titre: "Google Agenda : organiser et partager son temps",
    resume:
      "Planifier, partager et coordonner agendas et réunions sans perdre le fil ni le contrôle.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Tout public",
      "assistants de direction",
      "managers",
    ],
    prerequis: ["Disposer d’un compte Google Workspace."],
    objectifs: [
      "Créer et gérer plusieurs agendas pour s’y retrouver.",
      "Partager son agenda avec les bons niveaux de visibilité.",
      "Organiser des réunions et gérer les disponibilités.",
      "Automatiser rappels, événements récurrents et fuseaux horaires.",
      "Relier agenda, Meet et salles de réunion.",
    ],
    programme: [
      mod("Maîtriser son agenda", [
        "Affichages, événements et plages horaires.",
        "Événements récurrents, rappels et tâches.",
        "Fuseaux horaires et agendas multiples.",
      ]),
      mod("Organiser des réunions", [
        "Inviter, gérer les réponses et les ressources.",
        "Trouver un créneau et consulter les disponibilités.",
        "Réserver salles et visioconférence Meet.",
      ]),
      mod("Partager et coordonner", [
        "Partage d’agenda et niveaux de visibilité.",
        "Agendas d’équipe et abonnements.",
        "Délégation de la gestion d’un agenda.",
      ]),
      mod("Aller plus loin", [
        "Plages de rendez-vous.",
        "Disponibilités partagées et gestion des absences.",
        "Bonnes pratiques de gestion du temps.",
      ]),
    ],
    pointsForts: [
      "La coordination d’équipe traitée, pas seulement l’agenda perso.",
      "Partage et visibilité clarifiés une bonne fois.",
      "Des automatismes qui épargnent des allers-retours.",
    ],
    tags: ["google agenda", "organisation", "planification", "débutant"],
  },
  {
    ...base,
    slug: "google-meet-reunions",
    titre: "Google Meet : réunir et animer à distance",
    resume:
      "Préparer, animer et sécuriser des réunions à distance efficaces avec Google Meet.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Tout public en télétravail ou hybride",
      "animateurs de réunions",
      "formateurs",
    ],
    prerequis: ["Disposer d’un compte Google Workspace et d’un micro / caméra."],
    objectifs: [
      "Planifier et rejoindre une réunion dans de bonnes conditions.",
      "Partager son écran et présenter avec aisance.",
      "Animer : main levée, sondages, sous-groupes, tableau blanc.",
      "Gérer la sécurité et la modération des participants.",
      "Enregistrer, transcrire et partager le suivi.",
    ],
    programme: [
      mod("Préparer et rejoindre", [
        "Créer une réunion depuis Agenda ou Gmail.",
        "Tester micro, caméra et arrière-plan.",
        "Salle d’attente et accès des participants.",
      ]),
      mod("Présenter et partager", [
        "Partage d’écran, d’onglet ou de fenêtre.",
        "Présenter un document Workspace en direct.",
        "Affichages et épinglage des intervenants.",
      ]),
      mod("Animer une réunion vivante", [
        "Main levée, messages et sondages.",
        "Salles de sous-groupes.",
        "Tableau blanc et questions-réponses.",
      ]),
      mod("Sécuriser et assurer le suivi", [
        "Modération et gestion des participants.",
        "Enregistrement et transcription.",
        "Partage du relevé et des documents associés.",
      ]),
    ],
    pointsForts: [
      "L’animation à distance, pas seulement la technique de connexion.",
      "Sous-groupes, sondages et tableau blanc mis en pratique.",
      "Les réflexes de sécurité et de modération intégrés.",
    ],
    tags: ["google meet", "visioconférence", "réunion", "distanciel", "débutant"],
  },
  {
    ...base,
    slug: "google-forms-formulaires-quiz",
    titre: "Google Forms : formulaires, enquêtes et quiz",
    resume:
      "Collecter des informations et évaluer des connaissances avec des formulaires clairs et exploitables.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Tout public",
      "équipes RH et formation",
      "responsables qualité",
    ],
    prerequis: ["Aisance avec l’environnement Google Workspace."],
    objectifs: [
      "Concevoir un formulaire clair selon l’objectif visé.",
      "Choisir et paramétrer les bons types de questions.",
      "Mettre en place une logique conditionnelle (sections).",
      "Créer un quiz auto-corrigé et noté.",
      "Analyser les réponses et les exploiter dans Sheets.",
    ],
    programme: [
      mod("Construire un formulaire", [
        "Types de questions et options.",
        "Thème, en-tête et aperçu.",
        "Champs obligatoires et validation des réponses.",
      ]),
      mod("Logique et expérience", [
        "Sections et navigation conditionnelle.",
        "Importation de questions et réutilisation.",
        "Messages de confirmation et paramètres de collecte.",
      ]),
      mod("Créer un quiz", [
        "Activer le mode quiz et les barèmes.",
        "Bonnes réponses, points et commentaires.",
        "Correction automatique et feedback aux répondants.",
      ]),
      mod("Diffuser et analyser", [
        "Partage par lien, e-mail ou intégration.",
        "Synthèse des réponses et graphiques.",
        "Export et analyse dans Google Sheets.",
      ]),
    ],
    pointsForts: [
      "Du formulaire de collecte au quiz noté, tout le spectre.",
      "La logique conditionnelle pour des formulaires intelligents.",
      "L’exploitation des réponses dans Sheets abordée concrètement.",
    ],
    tags: ["google forms", "formulaire", "quiz", "enquête", "débutant"],
  },
  {
    ...base,
    slug: "google-sites-intranet",
    titre: "Google Sites : créer un site ou un intranet simple",
    resume:
      "Monter un site interne ou une page projet sans coder, connecté au contenu Google Workspace.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Référents communication interne",
      "chefs de projet",
      "équipes support",
    ],
    prerequis: ["Aisance avec Google Workspace (Drive, Docs)."],
    objectifs: [
      "Structurer l’arborescence et le contenu d’un site.",
      "Mettre en page sans code avec thèmes et sections.",
      "Intégrer documents, agendas, formulaires et vidéos.",
      "Gérer le partage, les droits et la publication.",
      "Maintenir et faire évoluer le site dans le temps.",
    ],
    programme: [
      mod("Concevoir le site", [
        "Objectifs, arborescence et pages.",
        "Thèmes, en-têtes et mise en page.",
        "Sections, colonnes et navigation.",
      ]),
      mod("Intégrer le contenu Workspace", [
        "Textes, images et boutons.",
        "Documents Drive, Docs, Sheets et Slides intégrés.",
        "Agenda, formulaire, carte et vidéo YouTube.",
      ]),
      mod("Partager et publier", [
        "Droits d’édition et de consultation.",
        "Publication interne (organisation) ou publique.",
        "Nom de page et aperçu avant mise en ligne.",
      ]),
      mod("Faire vivre le site", [
        "Mettre à jour sans tout refaire.",
        "Bonnes pratiques de lisibilité et d’accessibilité.",
        "Organiser la maintenance et les contributeurs.",
      ]),
    ],
    pointsForts: [
      "Un intranet d’équipe ou une page projet créé pendant la journée.",
      "Zéro code : tout se fait par glisser-déposer.",
      "L’intégration du contenu Workspace traitée concrètement.",
    ],
    tags: ["google sites", "intranet", "site web", "sans code", "débutant"],
  },
  {
    ...base,
    slug: "apps-script-fondamentaux",
    titre: "Apps Script : automatiser Google Workspace, les fondamentaux",
    resume:
      "Écrire ses premiers scripts pour automatiser Sheets, Gmail, Drive et Agenda sans être développeur.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Utilisateurs avancés de Workspace",
      "analystes",
      "key-users curieux d’automatisation",
    ],
    prerequis: [
      "Maîtriser Google Sheets.",
      "La logique d’une formule ou d’une macro est un plus ; aucune expérience de développement requise.",
    ],
    objectifs: [
      "Comprendre ce qu’Apps Script peut automatiser et ses limites.",
      "Écrire des fonctions simples en JavaScript.",
      "Manipuler Sheets, Gmail, Drive et Agenda par script.",
      "Déclencher un script automatiquement (déclencheurs).",
      "Tester, déboguer et partager ses scripts.",
    ],
    programme: [
      mod("Découvrir Apps Script", [
        "L’éditeur, les projets et les services Google.",
        "Premiers pas en JavaScript (variables, conditions, boucles).",
        "Exécuter, journaliser et autoriser un script.",
      ]),
      mod("Automatiser Sheets", [
        "Lire et écrire des cellules et des plages.",
        "Parcourir des données et calculer.",
        "Menus personnalisés et fonctions sur mesure.",
      ]),
      mod("Relier les applications", [
        "Envoyer et traiter des e-mails avec Gmail.",
        "Créer des fichiers et parcourir Drive.",
        "Créer des événements dans Agenda.",
      ]),
      mod("Déclencher et fiabiliser", [
        "Déclencheurs simples et planifiés.",
        "Gestion des erreurs et journaux d’exécution.",
        "Partage, autorisations et bonnes pratiques.",
      ]),
    ],
    pointsForts: [
      "L’automatisation sur mesure rendue accessible aux non-développeurs.",
      "Des scripts utiles dès la formation (reporting, e-mails, Drive).",
      "JavaScript introduit pas à pas, par l’usage.",
    ],
    tags: ["apps script", "automatisation", "javascript", "intermédiaire"],
  },
  {
    ...base,
    slug: "apps-script-avance",
    titre: "Apps Script avancé : API, services web et modules complémentaires",
    resume:
      "Industrialiser ses automatisations : appels d’API, interfaces et modules complémentaires Workspace.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Makers Apps Script",
      "développeurs citoyens",
      "profils techniques",
    ],
    prerequis: [
      "Avoir suivi « Apps Script : les fondamentaux » ou écrire déjà des scripts.",
    ],
    objectifs: [
      "Structurer et versionner un projet Apps Script robuste.",
      "Appeler des API externes et manipuler du JSON.",
      "Publier des services web et des points d’accès.",
      "Créer des interfaces utilisateur (barres latérales, boîtes de dialogue).",
      "Concevoir et déployer un module complémentaire (add-on).",
    ],
    programme: [
      mod("Structurer un projet solide", [
        "Organisation du code, bibliothèques et versions.",
        "Services avancés et APIs Google activables.",
        "Gestion des autorisations et des portées (scopes).",
      ]),
      mod("Appeler des API et des services web", [
        "UrlFetch, requêtes REST et JSON.",
        "Authentification et secrets.",
        "Publier une application web (doGet / doPost).",
      ]),
      mod("Créer des interfaces", [
        "Barres latérales et boîtes de dialogue (HTML Service).",
        "Communication script ↔ interface.",
        "Menus et expérience utilisateur.",
      ]),
      mod("Modules complémentaires et déploiement", [
        "Concevoir un add-on Workspace.",
        "Tester, déployer et distribuer.",
        "Performance, quotas et supervision.",
      ]),
    ],
    pointsForts: [
      "Le niveau qui transforme un script en véritable application.",
      "Appels d’API et services web démystifiés.",
      "Un module complémentaire conçu et déployé en atelier.",
    ],
    tags: ["apps script", "api", "add-on", "web app", "avancé"],
  },
];
