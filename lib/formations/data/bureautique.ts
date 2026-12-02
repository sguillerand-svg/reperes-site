import type { Formation, ProgramModule } from "../types";

/* Méthodes & évaluation communes — réutilisées puis surchargées si besoin.
   Contenu rédigé originalement pour REPÈRES. */
const METHODES = [
  "Formation-action : chaque notion est mise en pratique sur des cas concrets.",
  "Alternance d'apports structurés et d'ateliers guidés par le formateur.",
  "Travail possible sur vos propres fichiers / documents (intra).",
  "Support de cours, fichiers d'exercices et fiches mémo remis à chaque participant.",
];

const EVALUATION = [
  "Évaluation continue des acquis par exercices pratiques et observation.",
  "Quiz de validation en fin de modules.",
  "Attestation de fin de formation et bilan individualisé.",
];

const EVALUATION_CERT = [
  "Évaluation continue par ateliers pratiques tout au long du parcours.",
  "Tests blancs chronométrés et révision ciblée des compétences évaluées.",
  "Passage de la certification TOSA (voucher inclus) et attestation de fin de formation.",
];

const base = {
  univers: "bureautique" as const,
  methodes: METHODES,
  evaluation: EVALUATION,
  intraSurDevis: true,
  tarifPlaceholder: true,
  modalites: ["Présentiel", "Distanciel"],
};

const mod = (titre: string, points: string[]): ProgramModule => ({ titre, points });

export const bureautique: Formation[] = [
  {
    ...base,
    slug: "excel-initiation",
    titre: "Excel : initiation",
    resume:
      "Prendre Excel en main pour construire et exploiter ses premiers tableaux sans se battre avec l'outil.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Nouveaux utilisateurs d'Excel",
      "assistants et gestionnaires",
      "toute personne amenée à tenir des tableaux",
    ],
    prerequis: ["Savoir utiliser un ordinateur et naviguer dans Windows."],
    objectifs: [
      "Se repérer dans l'interface d'Excel et gagner en aisance.",
      "Saisir, mettre en forme et imprimer un tableau propre.",
      "Construire des calculs simples et les premières fonctions.",
      "Trier et filtrer une liste de données.",
      "Créer un premier graphique lisible.",
    ],
    programme: [
      mod("Découvrir l'environnement", [
        "Ruban, onglets, barre de formules et aides.",
        "Classeurs, feuilles, cellules et plages.",
        "Enregistrer, ouvrir et organiser ses fichiers.",
      ]),
      mod("Saisir et mettre en forme", [
        "Saisie, recopie et séries automatiques.",
        "Formats de nombre, dates et pourcentages.",
        "Bordures, couleurs et mise en page pour l'impression.",
      ]),
      mod("Calculer au quotidien", [
        "Opérations de base et références de cellules.",
        "Références relatives et absolues (le signe $).",
        "Premières fonctions : SOMME, MOYENNE, MIN, MAX, NB.",
      ]),
      mod("Exploiter et visualiser", [
        "Trier et filtrer une liste.",
        "Créer et personnaliser un graphique simple.",
        "Bonnes habitudes pour des tableaux réutilisables.",
      ]),
    ],
    pointsForts: [
      "Rythme adapté aux grands débutants, sans jargon.",
      "Des tableaux directement utiles à votre poste dès le lendemain.",
      "Fiches mémo pour ne plus chercher la bonne manipulation.",
    ],
    tags: ["excel", "tableur", "initiation", "débutant"],
  },
  {
    ...base,
    slug: "excel-intermediaire",
    titre: "Excel : intermédiaire",
    resume:
      "Fiabiliser ses tableaux et accélérer son travail grâce aux fonctions et aux outils de données.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Utilisateurs d'Excel réguliers",
      "assistants, gestionnaires",
      "toute personne autodidacte souhaitant combler ses lacunes",
    ],
    prerequis: ["Avoir suivi « Excel : initiation » ou utiliser déjà Excel au quotidien."],
    objectifs: [
      "Structurer des tableaux fiables et faciles à maintenir.",
      "Maîtriser les fonctions courantes de calcul et de condition.",
      "Rechercher des informations avec RECHERCHEX / RECHERCHEV.",
      "Mettre en forme conditionnellement pour faire parler les données.",
      "Exploiter listes et tris avancés.",
    ],
    programme: [
      mod("Calculs qui font gagner du temps", [
        "Fonctions SI, ET, OU et imbrications simples.",
        "NB.SI, SOMME.SI et leurs variantes « ensemble ».",
        "Nommer des plages pour des formules lisibles.",
      ]),
      mod("Rechercher et croiser des données", [
        "RECHERCHEX (et RECHERCHEV pour l'existant).",
        "Gérer les erreurs avec SIERREUR.",
        "Combiner plusieurs feuilles.",
      ]),
      mod("Mettre en valeur et contrôler", [
        "Mise en forme conditionnelle utile.",
        "Validation des données et listes déroulantes.",
        "Protéger cellules et feuilles.",
      ]),
      mod("Exploiter une liste", [
        "Tris multicritères et filtres.",
        "Sous-totaux et mise en forme en tableau.",
        "Nettoyer et préparer des données importées.",
      ]),
    ],
    pointsForts: [
      "On comble enfin les trous d'un apprentissage « sur le tas ».",
      "RECHERCHEX démystifiée sur des cas réels.",
      "Des automatismes qui réduisent les erreurs de saisie.",
    ],
    tags: ["excel", "tableur", "fonctions", "intermédiaire"],
  },
  {
    ...base,
    slug: "excel-avance-fonctions-formules",
    titre: "Excel avancé : fonctions et formules",
    resume:
      "Construire des formules puissantes et fiables pour automatiser des calculs complexes.",
    niveau: "Avancé",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Utilisateurs confirmés d'Excel",
      "contrôleurs de gestion",
      "analystes et chargés d'études",
    ],
    prerequis: ["Maîtriser les fonctions courantes et les références absolues."],
    objectifs: [
      "Imbriquer fonctions logiques et conditionnelles sans s'y perdre.",
      "Maîtriser les fonctions de recherche modernes.",
      "Manipuler texte, dates et heures avec précision.",
      "Exploiter les formules matricielles dynamiques.",
      "Auditer et fiabiliser des formules complexes.",
    ],
    programme: [
      mod("Logique et conditions avancées", [
        "SI imbriqués, SI.CONDITIONS, SI.MULTIPLE.",
        "Agrégats conditionnels multicritères.",
        "Combiner conditions et recherches.",
      ]),
      mod("Recherche et tableaux dynamiques", [
        "RECHERCHEX avancée et INDEX / EQUIV.",
        "Fonctions de tableaux dynamiques (FILTRE, TRIER, UNIQUE).",
        "Listes en cascade.",
      ]),
      mod("Texte, dates et heures", [
        "Découper et recomposer du texte.",
        "Calculs de durées et de jours ouvrés.",
        "Convertir des données mal formatées.",
      ]),
      mod("Fiabiliser ses classeurs", [
        "Audit de formules et évaluation pas à pas.",
        "Gestion des erreurs et contrôles.",
        "Organiser un classeur de calcul maintenable.",
      ]),
    ],
    pointsForts: [
      "Les fonctions modernes qui remplacent les usines à gaz.",
      "Approche « fiabilité » : moins d'erreurs, plus de confiance.",
      "Des formules que vous saurez relire dans six mois.",
    ],
    tags: ["excel", "formules", "fonctions", "avancé"],
  },
  {
    ...base,
    slug: "excel-tcd",
    titre: "Excel : tableaux croisés dynamiques",
    resume:
      "Synthétiser et analyser de gros volumes de données en quelques clics, sans une seule formule.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Utilisateurs d'Excel amenés à analyser des données",
      "contrôleurs de gestion",
      "responsables et managers",
    ],
    prerequis: ["Savoir construire un tableau et utiliser les fonctions de base."],
    objectifs: [
      "Préparer des données exploitables en tableau croisé.",
      "Construire et réorganiser un tableau croisé dynamique.",
      "Regrouper, trier et filtrer les analyses.",
      "Ajouter des calculs et des indicateurs personnalisés.",
      "Illustrer avec des graphiques croisés et des segments.",
    ],
    programme: [
      mod("Préparer les données", [
        "Les règles d'une bonne base de données.",
        "Mettre en forme de tableau structuré.",
        "Éviter les pièges de saisie qui bloquent l'analyse.",
      ]),
      mod("Construire un TCD", [
        "Champs en lignes, colonnes, valeurs et filtres.",
        "Réorganiser l'analyse par glisser-déposer.",
        "Actualiser quand les données changent.",
      ]),
      mod("Affiner l'analyse", [
        "Regrouper par dates, tranches et catégories.",
        "Calculs : % du total, écarts, cumuls.",
        "Champs et éléments calculés.",
      ]),
      mod("Visualiser et partager", [
        "Graphiques croisés dynamiques.",
        "Segments et chronologies interactifs.",
        "Mettre en forme un tableau de synthèse présentable.",
      ]),
    ],
    pointsForts: [
      "L'outil d'analyse le plus rentable d'Excel, enfin maîtrisé.",
      "Des synthèses construites en minutes, pas en heures.",
      "Travail possible sur vos propres extractions (intra).",
    ],
    tags: ["excel", "tcd", "analyse", "intermédiaire"],
  },
  {
    ...base,
    slug: "excel-power-query",
    titre: "Excel Power Query : importer et transformer",
    resume:
      "Automatiser le nettoyage et la consolidation de données répétitifs grâce à Power Query.",
    niveau: "Avancé",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Analystes et contrôleurs de gestion",
      "utilisateurs confirmés d'Excel",
      "toute personne qui retraite des exports à la main",
    ],
    prerequis: ["Bonne maîtrise d'Excel (tableaux, fonctions, TCD recommandés)."],
    objectifs: [
      "Comprendre la logique de requête et de rafraîchissement.",
      "Importer depuis fichiers, dossiers et autres sources.",
      "Nettoyer et transformer les données sans formules.",
      "Combiner plusieurs sources (fusion et ajout).",
      "Rafraîchir un traitement en un clic.",
    ],
    programme: [
      mod("Comprendre Power Query", [
        "Pourquoi arrêter de nettoyer à la main.",
        "L'éditeur, les étapes et la requête rejouable.",
        "Charger vers un tableau ou le modèle.",
      ]),
      mod("Transformer les données", [
        "Supprimer, renommer, typer et diviser des colonnes.",
        "Remplacer, remplir, pivoter et dépivoter.",
        "Colonnes personnalisées et conditionnelles.",
      ]),
      mod("Combiner plusieurs sources", [
        "Ajouter des tables (empiler des exports).",
        "Fusionner des tables (rapprocher par clé).",
        "Importer tous les fichiers d'un dossier.",
      ]),
      mod("Industrialiser", [
        "Paramétrer et documenter ses requêtes.",
        "Rafraîchir et maintenir dans le temps.",
        "Bonnes pratiques et pièges courants.",
      ]),
    ],
    pointsForts: [
      "Le retraitement mensuel qui prenait une journée se fait en un clic.",
      "Aucune formule : tout se fait par étapes rejouables.",
      "La passerelle idéale vers Power BI.",
    ],
    tags: ["excel", "power query", "etl", "avancé"],
  },
  {
    ...base,
    slug: "excel-vba-initiation",
    titre: "Excel VBA : initiation",
    resume:
      "Écrire ses premières macros pour automatiser les tâches Excel répétitives et fastidieuses.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Utilisateurs avancés d'Excel",
      "contrôleurs de gestion",
      "toute personne qui répète les mêmes manipulations",
    ],
    prerequis: ["Très bonne maîtrise d'Excel. Aucune expérience de programmation requise."],
    objectifs: [
      "Comprendre ce qu'est une macro et quand l'utiliser.",
      "Enregistrer, lire et nettoyer une macro.",
      "Écrire du code VBA simple et structuré.",
      "Manipuler cellules, plages et feuilles par le code.",
      "Automatiser une tâche réelle de bout en bout.",
    ],
    programme: [
      mod("Premiers pas en automatisation", [
        "Enregistreur de macros : forces et limites.",
        "L'éditeur Visual Basic et ses fenêtres.",
        "Exécuter, déboguer et sécuriser les macros.",
      ]),
      mod("Les bases du langage", [
        "Variables, types et constantes.",
        "Objets, propriétés et méthodes.",
        "Manipuler Range, Cells, feuilles et classeurs.",
      ]),
      mod("Logique et interactions", [
        "Conditions (If, Select Case).",
        "Boucles (For, Do While).",
        "Messages et saisies (MsgBox, InputBox).",
      ]),
      mod("Automatiser une tâche réelle", [
        "Structurer son code en procédures.",
        "Gérer les erreurs simplement.",
        "Lancer la macro depuis un bouton.",
      ]),
    ],
    pointsForts: [
      "On repart avec une macro qui fait gagner du temps chaque semaine.",
      "Programmation abordée pas à pas, sans prérequis.",
      "Démystifie l'enregistreur et ses limites.",
    ],
    tags: ["excel", "vba", "macros", "automatisation"],
  },
  {
    ...base,
    slug: "excel-vba-perfectionnement",
    titre: "Excel VBA : perfectionnement",
    resume:
      "Concevoir des applications VBA robustes : formulaires, gestion d'erreurs et code maintenable.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Utilisateurs écrivant déjà des macros",
      "automaticiens Excel",
      "contrôleurs de gestion confirmés",
    ],
    prerequis: ["Avoir suivi « Excel VBA : initiation » ou écrire déjà des macros."],
    objectifs: [
      "Structurer un projet VBA clair et réutilisable.",
      "Créer des formulaires (UserForms) ergonomiques.",
      "Manipuler des volumes de données performants.",
      "Gérer les erreurs et les événements proprement.",
      "Interagir avec d'autres applications Office.",
    ],
    programme: [
      mod("Structurer son code", [
        "Modules, procédures et fonctions.",
        "Portée des variables et bonnes pratiques.",
        "Tableaux (arrays) pour la performance.",
      ]),
      mod("Formulaires et interactions", [
        "Créer et piloter des UserForms.",
        "Contrôles, événements et validation de saisie.",
        "Guider l'utilisateur dans un processus.",
      ]),
      mod("Robustesse et performance", [
        "Gestion d'erreurs (On Error) maîtrisée.",
        "Événements de classeur et de feuille.",
        "Accélérer le code (ScreenUpdating, traitements en mémoire).",
      ]),
      mod("Ouvrir Excel sur l'extérieur", [
        "Piloter Word ou Outlook depuis Excel.",
        "Lire et écrire des fichiers.",
        "Documenter et transmettre son outil.",
      ]),
    ],
    pointsForts: [
      "On passe de la macro bricolée à l'outil fiable et transmissible.",
      "Les UserForms traités concrètement.",
      "Patrons de gestion d'erreurs directement réutilisables.",
    ],
    tags: ["excel", "vba", "userform", "avancé"],
  },
  {
    ...base,
    slug: "excel-tableaux-de-bord",
    titre: "Excel : créer des tableaux de bord",
    resume:
      "Concevoir des tableaux de bord clairs et dynamiques pour piloter son activité d'un coup d'œil.",
    niveau: "Avancé",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Contrôleurs de gestion",
      "responsables et managers",
      "analystes et chargés de reporting",
    ],
    prerequis: ["Maîtriser les fonctions, les tableaux croisés dynamiques et les graphiques."],
    objectifs: [
      "Définir les bons indicateurs avant de construire.",
      "Structurer données, calculs et restitution.",
      "Concevoir des visuels lisibles et pertinents.",
      "Rendre le tableau de bord interactif.",
      "Automatiser l'actualisation des indicateurs.",
    ],
    programme: [
      mod("Cadrer avant de construire", [
        "Identifier les indicateurs clés (KPI) utiles.",
        "Séparer données, calculs et affichage.",
        "Maquetter la restitution.",
      ]),
      mod("Préparer les données", [
        "Tableaux structurés et Power Query pour l'alimentation.",
        "TCD comme moteur de calcul.",
        "Mesures et calculs d'indicateurs.",
      ]),
      mod("Concevoir les visuels", [
        "Choisir le bon graphique selon le message.",
        "Jauges, écarts, tendances et sparklines.",
        "Mise en forme conditionnelle au service de la lecture.",
      ]),
      mod("Rendre vivant et durable", [
        "Segments et contrôles interactifs.",
        "Actualisation en un clic.",
        "Mise en page et diffusion professionnelle.",
      ]),
    ],
    pointsForts: [
      "Un tableau de bord réel construit pendant la journée.",
      "L'accent sur la lisibilité, pas sur l'effet « sapin de Noël ».",
      "Interactivité sans macros.",
    ],
    tags: ["excel", "tableau de bord", "kpi", "reporting", "avancé"],
  },
  {
    ...base,
    slug: "word-initiation",
    titre: "Word : initiation",
    resume:
      "Rédiger et mettre en forme des documents propres et professionnels sans perdre de temps.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Nouveaux utilisateurs de Word",
      "assistants et secrétaires",
      "toute personne amenée à rédiger des documents",
    ],
    prerequis: ["Savoir utiliser un ordinateur et le clavier."],
    objectifs: [
      "Se repérer dans Word et saisir efficacement.",
      "Mettre en forme caractères et paragraphes proprement.",
      "Structurer un document avec des titres.",
      "Insérer tableaux et images.",
      "Préparer et imprimer un document.",
    ],
    programme: [
      mod("Découvrir Word", [
        "Interface, ruban et affichages.",
        "Saisir, corriger et se déplacer dans le texte.",
        "Enregistrer et organiser ses documents.",
      ]),
      mod("Mettre en forme", [
        "Police, taille, couleur et alignements.",
        "Retraits, interlignes et espacements.",
        "Puces, numéros et tabulations simples.",
      ]),
      mod("Structurer et enrichir", [
        "Utiliser les styles de titre.",
        "Insérer un tableau simple.",
        "Ajouter images et objets.",
      ]),
      mod("Finaliser et imprimer", [
        "En-têtes, pieds de page et numérotation.",
        "Vérification orthographique.",
        "Mise en page et impression.",
      ]),
    ],
    pointsForts: [
      "On apprend tout de suite les bons réflexes de mise en forme.",
      "Fini les documents qui « sautent » dès qu'on les modifie.",
      "Exercices calqués sur vos courriers et comptes rendus.",
    ],
    tags: ["word", "traitement de texte", "initiation", "débutant"],
  },
  {
    ...base,
    slug: "word-perfectionnement",
    titre: "Word perfectionnement : styles et publipostage",
    resume:
      "Gagner en productivité avec les styles, les modèles et le publipostage pour des documents normalisés.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Utilisateurs réguliers de Word",
      "assistants et gestionnaires",
      "chargés de communication",
    ],
    prerequis: ["Avoir suivi « Word : initiation » ou utiliser Word couramment."],
    objectifs: [
      "Automatiser la mise en forme avec les styles.",
      "Créer et utiliser des modèles de documents.",
      "Réaliser un publipostage courriers et étiquettes.",
      "Insérer des champs et éléments automatiques.",
      "Gagner en cohérence sur tous ses documents.",
    ],
    programme: [
      mod("Styles et cohérence", [
        "Comprendre et appliquer les styles.",
        "Modifier et créer ses propres styles.",
        "Thèmes et jeux de couleurs.",
      ]),
      mod("Modèles réutilisables", [
        "Créer un modèle d'entreprise.",
        "Blocs de construction et insertions automatiques.",
        "Champs (date, numérotation, informations).",
      ]),
      mod("Publipostage", [
        "Préparer une source de données (Excel).",
        "Fusionner un courrier type.",
        "Étiquettes, enveloppes et règles de fusion.",
      ]),
      mod("Productivité au quotidien", [
        "Correction automatique et raccourcis.",
        "Comparaison et suivi de modifications.",
        "Protéger et finaliser un document.",
      ]),
    ],
    pointsForts: [
      "Le publipostage enfin maîtrisé, de la source à l'impression.",
      "Des modèles qui uniformisent les documents de toute l'équipe.",
      "On ne remet plus en forme « à la main ».",
    ],
    tags: ["word", "styles", "publipostage", "modèles", "intermédiaire"],
  },
  {
    ...base,
    slug: "word-documents-longs-modeles",
    titre: "Word : documents longs et modèles",
    resume:
      "Maîtriser rapports, mémoires et notices longues : sommaire, sections et modèles robustes.",
    niveau: "Avancé",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Rédacteurs de rapports et de mémoires",
      "chargés de qualité et de documentation",
      "assistants de direction",
    ],
    prerequis: ["Maîtriser les styles de Word."],
    objectifs: [
      "Structurer un document long avec le mode plan.",
      "Générer sommaire, index et tables automatiques.",
      "Gérer sections, en-têtes et numérotations variables.",
      "Insérer notes, légendes et renvois.",
      "Bâtir un modèle fiable pour des documents récurrents.",
    ],
    programme: [
      mod("Structurer un document long", [
        "Mode plan et hiérarchie des titres.",
        "Styles de titre et numérotation automatique.",
        "Naviguer efficacement dans un gros document.",
      ]),
      mod("Tables et références", [
        "Table des matières automatique.",
        "Légendes, table des illustrations et index.",
        "Renvois et signets.",
      ]),
      mod("Sections et mise en page", [
        "Sauts de section et pages de garde.",
        "En-têtes / pieds différents par section.",
        "Numérotation et orientation variables.",
      ]),
      mod("Modèles durables", [
        "Construire un modèle de rapport.",
        "Notes de bas de page et bibliographie.",
        "Fiabiliser un document partagé.",
      ]),
    ],
    pointsForts: [
      "Les documents de 80 pages cessent d'être un cauchemar.",
      "Sommaire et numérotation qui se mettent à jour seuls.",
      "Un modèle réutilisable repart avec vous.",
    ],
    tags: ["word", "documents longs", "modèles", "avancé"],
  },
  {
    ...base,
    slug: "powerpoint-initiation",
    titre: "PowerPoint : initiation",
    resume:
      "Construire une présentation claire et soignée, de la première diapositive au diaporama.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Nouveaux utilisateurs de PowerPoint",
      "assistants et commerciaux",
      "toute personne amenée à présenter",
    ],
    prerequis: ["Savoir utiliser un ordinateur et Windows."],
    objectifs: [
      "Se repérer dans PowerPoint et créer des diapositives.",
      "Mettre en forme texte, images et formes.",
      "Organiser et structurer un diaporama.",
      "Ajouter des transitions et des animations simples.",
      "Projeter et diffuser sa présentation.",
    ],
    programme: [
      mod("Découvrir PowerPoint", [
        "Interface, affichages et modes de travail.",
        "Créer, dupliquer et organiser des diapositives.",
        "Dispositions et espaces réservés.",
      ]),
      mod("Mettre en forme le contenu", [
        "Texte, puces et niveaux.",
        "Images, formes et icônes.",
        "Alignement et cohérence visuelle.",
      ]),
      mod("Structurer le propos", [
        "Mode plan et enchaînement des idées.",
        "Tableaux et graphiques simples.",
        "SmartArt pour illustrer une logique.",
      ]),
      mod("Animer et projeter", [
        "Transitions et animations de base.",
        "Mode présentateur et notes.",
        "Exporter, imprimer et partager.",
      ]),
    ],
    pointsForts: [
      "On repart avec une présentation complète et présentable.",
      "Les bons réflexes pour éviter les diapositives surchargées.",
      "Mode présentateur et notes maîtrisés.",
    ],
    tags: ["powerpoint", "présentation", "initiation", "débutant"],
  },
  {
    ...base,
    slug: "powerpoint-perfectionnement",
    titre: "PowerPoint perfectionnement : masque et animations",
    resume:
      "Industrialiser ses présentations avec le masque des diapositives et des animations maîtrisées.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Utilisateurs réguliers de PowerPoint",
      "chargés de communication",
      "formateurs et commerciaux",
    ],
    prerequis: ["Avoir suivi « PowerPoint : initiation » ou utiliser PowerPoint couramment."],
    objectifs: [
      "Maîtriser le masque des diapositives et les dispositions.",
      "Créer un modèle à la charte de l'entreprise.",
      "Animer avec justesse, sans surcharger.",
      "Utiliser les transitions avancées (dont Morphose).",
      "Gagner du temps grâce aux modèles et aux thèmes.",
    ],
    programme: [
      mod("Masque et modèle", [
        "Comprendre le masque des diapositives.",
        "Créer des dispositions personnalisées.",
        "Appliquer une charte graphique cohérente.",
      ]),
      mod("Objets avancés", [
        "Aligner, grouper et répartir proprement.",
        "Graphiques, tableaux et SmartArt soignés.",
        "Images détourées et visuels impactants.",
      ]),
      mod("Animations maîtrisées", [
        "Animations d'entrée, d'emphase et de trajectoire.",
        "Volet d'animation et séquençage.",
        "Transition Morphose pour des effets fluides.",
      ]),
      mod("Productivité", [
        "Enregistrer et réutiliser un modèle.",
        "Sections et réorganisation rapide.",
        "Export vidéo et formats de diffusion.",
      ]),
    ],
    pointsForts: [
      "Le masque enfin compris : plus de mise en forme répétée.",
      "Des animations au service du message, jamais gratuites.",
      "Un modèle d'entreprise construit en atelier.",
    ],
    tags: ["powerpoint", "masque", "animations", "intermédiaire"],
  },
  {
    ...base,
    slug: "powerpoint-presentation-percutante",
    titre: "PowerPoint : concevoir une présentation percutante",
    resume:
      "Passer du diaporama qui endort au support qui convainc : message, structure et impact visuel.",
    niveau: "Tous niveaux",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Commerciaux et avant-vente",
      "managers et dirigeants",
      "formateurs et chefs de projet",
    ],
    prerequis: ["Savoir créer une présentation dans PowerPoint."],
    objectifs: [
      "Clarifier son message et son fil conducteur.",
      "Structurer un récit qui tient l'attention.",
      "Concevoir des diapositives épurées et lisibles.",
      "Choisir les bons visuels et données à montrer.",
      "Préparer une prise de parole appuyée par le support.",
    ],
    programme: [
      mod("Partir du message", [
        "Objectif, audience et message clé.",
        "Le fil narratif : accroche, tension, résolution.",
        "Une idée par diapositive.",
      ]),
      mod("Concevoir des diapositives qui parlent", [
        "Épurer : moins de texte, plus d'impact.",
        "Hiérarchie visuelle et lisibilité.",
        "Couleurs, typographies et cohérence.",
      ]),
      mod("Montrer les données", [
        "Choisir le bon visuel pour un chiffre.",
        "Simplifier un graphique pour le faire parler.",
        "Schémas et illustrations utiles.",
      ]),
      mod("Préparer la prise de parole", [
        "Le support comme appui, pas comme prompteur.",
        "Mode présentateur et répétition.",
        "Gérer les questions et les imprévus.",
      ]),
    ],
    pointsForts: [
      "On travaille le fond autant que la forme.",
      "Méthode transposable à toutes vos présentations.",
      "Retouche d'un de vos supports réels en atelier.",
    ],
    tags: ["powerpoint", "storytelling", "communication", "tous niveaux"],
  },
  {
    ...base,
    slug: "outlook-messagerie-organisation",
    titre: "Outlook : organiser sa messagerie et son temps",
    resume:
      "Reprendre la main sur sa boîte de réception, son agenda et ses tâches pour travailler plus sereinement.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Tous utilisateurs d'Outlook",
      "assistants et gestionnaires",
      "managers débordés par les mails",
    ],
    prerequis: ["Utiliser Outlook pour envoyer et recevoir des messages."],
    objectifs: [
      "Traiter efficacement sa boîte de réception.",
      "Classer et retrouver ses messages sans s'y noyer.",
      "Automatiser le tri avec règles et catégories.",
      "Gérer agenda, réunions et disponibilités.",
      "Suivre ses tâches et son temps.",
    ],
    programme: [
      mod("Maîtriser sa messagerie", [
        "Anatomie d'un message efficace.",
        "Dossiers, catégories et recherche.",
        "Pièces jointes et bonnes pratiques d'envoi.",
      ]),
      mod("Automatiser le tri", [
        "Règles de classement automatique.",
        "Actions rapides et nettoyage.",
        "Boîte de réception prioritaire et indésirables.",
      ]),
      mod("Organiser son temps", [
        "Agenda, rendez-vous et récurrences.",
        "Organiser une réunion et gérer les disponibilités.",
        "Partage d'agenda et délégation.",
      ]),
      mod("Tâches et méthode", [
        "Transformer un mail en tâche.",
        "Suivi, rappels et priorisation.",
        "Une méthode simple pour une boîte à zéro.",
      ]),
    ],
    pointsForts: [
      "Une méthode concrète pour vider sa boîte sans stress.",
      "Les règles qui trient les mails à votre place.",
      "Agenda et tâches enfin reliés.",
    ],
    tags: ["outlook", "messagerie", "organisation", "productivité"],
  },
  {
    ...base,
    slug: "access-initiation",
    titre: "Access : initiation aux bases de données",
    resume:
      "Créer sa première base de données relationnelle pour dépasser les limites d'Excel.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Utilisateurs d'Excel atteignant ses limites",
      "gestionnaires de données",
      "assistants et chargés de suivi",
    ],
    prerequis: ["Bonne aisance bureautique. La logique d'un tableur est un plus."],
    objectifs: [
      "Comprendre la logique d'une base de données relationnelle.",
      "Créer des tables et définir des relations.",
      "Saisir et contrôler les données via des formulaires.",
      "Interroger les données avec des requêtes.",
      "Produire des états imprimables.",
    ],
    programme: [
      mod("Comprendre les bases de données", [
        "Pourquoi une base plutôt qu'un tableur.",
        "Tables, champs, enregistrements et clés.",
        "Découvrir l'interface d'Access.",
      ]),
      mod("Structurer les données", [
        "Créer des tables et choisir les types de champs.",
        "Relations entre tables et intégrité.",
        "Importer des données existantes.",
      ]),
      mod("Saisir et interroger", [
        "Formulaires de saisie conviviaux.",
        "Requêtes de sélection et critères.",
        "Requêtes multi-tables et calculs.",
      ]),
      mod("Restituer", [
        "États imprimables et regroupements.",
        "Mise en forme des restitutions.",
        "Bonnes pratiques et sauvegarde.",
      ]),
    ],
    pointsForts: [
      "La sortie par le haut quand Excel ne suffit plus.",
      "La logique relationnelle expliquée simplement.",
      "Une mini-application fonctionnelle construite en 2 jours.",
    ],
    tags: ["access", "base de données", "relationnel", "débutant"],
  },
  {
    ...base,
    slug: "bureautique-remise-a-niveau",
    titre: "Bureautique : remise à niveau générale",
    resume:
      "Reprendre des bases solides sur Word, Excel, PowerPoint et Outlook pour être à l'aise au quotidien.",
    niveau: "Tous niveaux",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Personnes autodidactes souhaitant consolider leurs acquis",
      "retours à l'emploi et reconversions",
      "toute personne en manque d'aisance bureautique",
    ],
    prerequis: ["Savoir utiliser un ordinateur. Aucun prérequis logiciel."],
    objectifs: [
      "Gagner en aisance sur l'environnement Windows et les fichiers.",
      "Rédiger et mettre en forme un document Word propre.",
      "Construire et calculer un tableau Excel simple.",
      "Réaliser une présentation PowerPoint claire.",
      "Gérer sa messagerie et son agenda Outlook.",
    ],
    programme: [
      mod("Socle commun", [
        "Windows, fichiers et dossiers.",
        "Points communs aux applications Office.",
        "Copier-coller, impression et enregistrement.",
      ]),
      mod("Word au quotidien", [
        "Saisir et mettre en forme un document.",
        "Structurer avec les styles de titre.",
        "Insérer tableaux et images.",
      ]),
      mod("Excel au quotidien", [
        "Construire un tableau lisible.",
        "Calculs et fonctions de base.",
        "Trier, filtrer et graphiques simples.",
      ]),
      mod("PowerPoint et Outlook", [
        "Créer une présentation claire.",
        "Gérer sa boîte mail et son agenda.",
        "Travailler entre les applications.",
      ]),
    ],
    pointsForts: [
      "Un tour d'horizon complet pour reprendre confiance.",
      "Rythme bienveillant, adapté à chacun.",
      "Idéale avant un parcours certifiant TOSA.",
    ],
    tags: ["bureautique", "remise à niveau", "office", "tous niveaux"],
  },
  {
    ...base,
    slug: "excel-certifiant-tosa",
    titre: "Excel — parcours certifiant TOSA",
    resume:
      "Monter en compétence sur Excel et valider son niveau par la certification TOSA, éligible au CPF.",
    niveau: "Tous niveaux",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: [
      "Toute personne souhaitant certifier son niveau Excel",
      "demandeurs d'emploi et salariés en évolution",
      "candidats finançant via leur CPF",
    ],
    prerequis: ["Utiliser Excel, même de façon partielle. Un positionnement précise le niveau de départ."],
    objectifs: [
      "Consolider ses compétences Excel, de la saisie à l'analyse.",
      "Maîtriser fonctions, tableaux croisés dynamiques et graphiques.",
      "Fiabiliser et mettre en forme des tableaux professionnels.",
      "Se préparer aux conditions réelles de l'examen TOSA.",
      "Obtenir un score TOSA valorisable sur le CV.",
    ],
    programme: [
      mod("Socle et environnement", [
        "Interface, formats et mise en forme.",
        "Calculs, références relatives et absolues.",
        "Fonctions essentielles (SOMME, SI, NB.SI…).",
      ]),
      mod("Fonctions et exploitation", [
        "Fonctions de recherche (RECHERCHEX) et conditionnelles.",
        "Texte, dates et gestion des erreurs.",
        "Tris, filtres et tableaux structurés.",
      ]),
      mod("Analyse et restitution", [
        "Tableaux croisés dynamiques.",
        "Graphiques pertinents et lisibles.",
        "Mise en forme conditionnelle et contrôles.",
      ]),
      mod("Préparation et passage TOSA", [
        "Révision par compétence de la grille TOSA.",
        "Tests blancs chronométrés et corrections.",
        "Stratégie et passage de la certification.",
      ]),
    ],
    pointsForts: [
      "Parcours modulé selon le positionnement initial.",
      "Tests blancs dans les conditions de l'examen.",
      "Certification reconnue et éligible au CPF, voucher inclus.",
    ],
    evaluation: EVALUATION_CERT,
    certifiante: true,
    certification: "TOSA",
    cpf: true,
    tags: ["excel", "certification", "tosa", "cpf"],
  },
  {
    ...base,
    slug: "word-certifiant-tosa",
    titre: "Word — parcours certifiant TOSA",
    resume:
      "Maîtriser Word et certifier son niveau avec le TOSA, éligible au CPF.",
    niveau: "Tous niveaux",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: [
      "Toute personne souhaitant certifier son niveau Word",
      "demandeurs d'emploi et salariés en évolution",
      "candidats finançant via leur CPF",
    ],
    prerequis: ["Utiliser Word, même de façon partielle. Un positionnement précise le niveau de départ."],
    objectifs: [
      "Consolider ses compétences Word, de la saisie aux documents longs.",
      "Maîtriser styles, modèles et publipostage.",
      "Structurer des documents professionnels et normalisés.",
      "Se préparer aux conditions réelles de l'examen TOSA.",
      "Obtenir un score TOSA valorisable sur le CV.",
    ],
    programme: [
      mod("Socle et mise en forme", [
        "Interface, saisie et déplacement.",
        "Mise en forme caractères et paragraphes.",
        "Puces, tabulations et listes.",
      ]),
      mod("Structurer avec les styles", [
        "Styles de titre et cohérence.",
        "Tableaux, images et objets.",
        "En-têtes, pieds de page et sections.",
      ]),
      mod("Automatiser et finaliser", [
        "Modèles de documents.",
        "Publipostage courriers et étiquettes.",
        "Table des matières et documents longs.",
      ]),
      mod("Préparation et passage TOSA", [
        "Révision par compétence de la grille TOSA.",
        "Tests blancs chronométrés et corrections.",
        "Stratégie et passage de la certification.",
      ]),
    ],
    pointsForts: [
      "Parcours modulé selon le positionnement initial.",
      "Tests blancs dans les conditions de l'examen.",
      "Certification reconnue et éligible au CPF, voucher inclus.",
    ],
    evaluation: EVALUATION_CERT,
    certifiante: true,
    certification: "TOSA",
    cpf: true,
    tags: ["word", "certification", "tosa", "cpf"],
  },
  {
    ...base,
    slug: "powerpoint-certifiant-tosa",
    titre: "PowerPoint — parcours certifiant TOSA",
    resume:
      "Concevoir des présentations efficaces et certifier son niveau PowerPoint avec le TOSA, éligible au CPF.",
    niveau: "Tous niveaux",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: [
      "Toute personne souhaitant certifier son niveau PowerPoint",
      "demandeurs d'emploi et salariés en évolution",
      "candidats finançant via leur CPF",
    ],
    prerequis: ["Utiliser PowerPoint, même de façon partielle. Un positionnement précise le niveau de départ."],
    objectifs: [
      "Consolider ses compétences PowerPoint, de la diapositive au diaporama.",
      "Maîtriser masque, modèles et animations.",
      "Concevoir des présentations claires et professionnelles.",
      "Se préparer aux conditions réelles de l'examen TOSA.",
      "Obtenir un score TOSA valorisable sur le CV.",
    ],
    programme: [
      mod("Socle et contenu", [
        "Interface, diapositives et dispositions.",
        "Texte, images, formes et SmartArt.",
        "Tableaux et graphiques.",
      ]),
      mod("Industrialiser", [
        "Masque des diapositives et modèles.",
        "Charte graphique et thèmes.",
        "Sections et organisation.",
      ]),
      mod("Animer et diffuser", [
        "Transitions et animations maîtrisées.",
        "Mode présentateur et notes.",
        "Export et formats de diffusion.",
      ]),
      mod("Préparation et passage TOSA", [
        "Révision par compétence de la grille TOSA.",
        "Tests blancs chronométrés et corrections.",
        "Stratégie et passage de la certification.",
      ]),
    ],
    pointsForts: [
      "Parcours modulé selon le positionnement initial.",
      "Tests blancs dans les conditions de l'examen.",
      "Certification reconnue et éligible au CPF, voucher inclus.",
    ],
    evaluation: EVALUATION_CERT,
    certifiante: true,
    certification: "TOSA",
    cpf: true,
    tags: ["powerpoint", "certification", "tosa", "cpf"],
  },
];
