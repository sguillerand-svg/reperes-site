import type { Formation, ProgramModule } from "../types";

/* Méthodes & évaluation communes — réutilisées puis surchargées si besoin.
   Contenu rédigé originalement pour REPÈRES. */
const METHODES = [
  "Formation-action : on code sur de vrais cas, dès les premières heures.",
  "Alternance d'apports structurés et d'ateliers guidés par le formateur.",
  "Travail possible sur vos propres projets ou dépôts (intra).",
  "Support de cours, fichiers d'exercices et fiches mémo remis à chaque participant.",
];

const EVALUATION = [
  "Évaluation continue des acquis par exercices de code et observation.",
  "Quiz de validation en fin de modules.",
  "Attestation de fin de formation et bilan individualisé.",
];

const base = {
  univers: "developpement" as const,
  methodes: METHODES,
  evaluation: EVALUATION,
  intraSurDevis: true,
  tarifPlaceholder: true,
  modalites: ["Présentiel", "Distanciel"],
};

const mod = (titre: string, points: string[]): ProgramModule => ({ titre, points });

export const developpement: Formation[] = [
  {
    ...base,
    slug: "fondamentaux-web-html-css",
    titre: "Les fondamentaux du web (HTML & CSS)",
    resume:
      "Construire des pages web structurées et mises en forme, de la balise au design responsive.",
    niveau: "Débutant",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: [
      "Débutants en développement",
      "intégrateurs web",
      "chargés de communication web",
    ],
    prerequis: ["Savoir utiliser un ordinateur et naviguer sur le web. Aucune connaissance en code requise."],
    objectifs: [
      "Structurer une page avec du HTML sémantique.",
      "Mettre en forme le contenu avec CSS (couleurs, typographie, espacements).",
      "Comprendre et utiliser le modèle de boîte et le positionnement.",
      "Créer des mises en page modernes avec Flexbox et Grid.",
      "Rendre un site adaptatif aux mobiles et aux tablettes.",
    ],
    programme: [
      mod("Structurer avec HTML", [
        "Anatomie d'une page et balises sémantiques.",
        "Texte, listes, liens, images et tableaux.",
        "Formulaires et champs de saisie.",
      ]),
      mod("Mettre en forme avec CSS", [
        "Sélecteurs, cascade et héritage.",
        "Couleurs, typographie, unités et espacements.",
        "Le modèle de boîte expliqué simplement.",
      ]),
      mod("Mettre en page", [
        "Positionnement et flux du document.",
        "Flexbox pour aligner et répartir.",
        "CSS Grid pour les mises en page à deux dimensions.",
      ]),
      mod("Responsive et bonnes pratiques", [
        "Media queries et approche mobile-first.",
        "Organisation des fichiers et nommage des classes.",
        "Mise en ligne d'un premier site.",
      ]),
    ],
    pointsForts: [
      "Un vrai site responsive codé de A à Z pendant la formation.",
      "Flexbox et Grid traités sérieusement, pas survolés.",
      "Base indispensable avant tout apprentissage de JavaScript.",
    ],
    tags: ["html", "css", "web", "intégration", "débutant"],
  },
  {
    ...base,
    slug: "javascript-fondamentaux",
    titre: "JavaScript : les fondamentaux",
    resume:
      "Apprendre à programmer en JavaScript et rendre une page web réellement interactive.",
    niveau: "Débutant",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: ["Intégrateurs web", "développeurs débutants", "futurs front-end"],
    prerequis: ["Connaître les bases du HTML et du CSS."],
    objectifs: [
      "Maîtriser les variables, types et structures de contrôle.",
      "Écrire et réutiliser des fonctions.",
      "Manipuler tableaux et objets.",
      "Modifier dynamiquement la page avec le DOM.",
      "Réagir aux actions de l'utilisateur via les événements.",
    ],
    programme: [
      mod("Les bases du langage", [
        "Variables, types et opérateurs.",
        "Conditions et boucles.",
        "Fonctions et portée des variables.",
      ]),
      mod("Données et structures", [
        "Tableaux et méthodes essentielles.",
        "Objets et accès aux propriétés.",
        "Chaînes de caractères et nombres.",
      ]),
      mod("Manipuler la page (DOM)", [
        "Sélectionner et modifier des éléments.",
        "Créer et supprimer du contenu.",
        "Modifier styles et classes.",
      ]),
      mod("Interactivité", [
        "Écouter et gérer les événements.",
        "Valider un formulaire côté client.",
        "Mini-projet interactif de bout en bout.",
      ]),
    ],
    pointsForts: [
      "On manipule le DOM sur une vraie page dès le premier jour.",
      "Progression pensée pour les grands débutants en programmation.",
      "Mini-projet fil rouge construit pas à pas.",
    ],
    tags: ["javascript", "dom", "front-end", "débutant"],
  },
  {
    ...base,
    slug: "javascript-moderne-es6-avance",
    titre: "JavaScript moderne (ES6+ et avancé)",
    resume:
      "Monter en puissance sur le JavaScript moderne : syntaxe ES6+, asynchrone et modules.",
    niveau: "Intermédiaire",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: ["Développeurs JavaScript", "front-end", "intégrateurs confirmés"],
    prerequis: [
      "Maîtriser les fondamentaux de JavaScript (variables, fonctions, DOM).",
    ],
    objectifs: [
      "Adopter la syntaxe moderne ES6+ au quotidien.",
      "Maîtriser les fonctions fléchées, la déstructuration et les modules.",
      "Comprendre et utiliser la programmation asynchrone.",
      "Consommer une API avec fetch et async/await.",
      "Structurer son code avec les modules ES.",
    ],
    programme: [
      mod("Syntaxe moderne ES6+", [
        "let/const, portée et littéraux de gabarit.",
        "Fonctions fléchées et paramètres par défaut.",
        "Déstructuration, spread et rest.",
      ]),
      mod("Manipuler les données autrement", [
        "map, filter, reduce et compagnie.",
        "Objets et tableaux en profondeur.",
        "Immutabilité et copies.",
      ]),
      mod("JavaScript asynchrone", [
        "Pile d'exécution et boucle d'événements.",
        "Promesses et chaînage.",
        "async / await et gestion d'erreurs.",
      ]),
      mod("Organiser son code", [
        "Modules ES (import / export).",
        "Consommer une API REST avec fetch.",
        "Bonnes pratiques et pièges courants.",
      ]),
    ],
    pointsForts: [
      "L'asynchrone enfin clair, de la promesse à async/await.",
      "On consomme une vraie API pendant les ateliers.",
      "Les méthodes de tableau qui changent la façon de coder.",
    ],
    tags: ["javascript", "es6", "asynchrone", "api", "intermédiaire"],
  },
  {
    ...base,
    slug: "typescript-typer-applications",
    titre: "TypeScript : typer ses applications",
    resume:
      "Fiabiliser son code JavaScript grâce au typage statique de TypeScript.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Développeurs JavaScript", "front-end", "développeurs back-end Node"],
    prerequis: ["Être à l'aise avec JavaScript moderne (ES6+)."],
    objectifs: [
      "Comprendre l'intérêt du typage statique.",
      "Typer variables, fonctions et objets.",
      "Créer interfaces, types et génériques.",
      "Configurer TypeScript dans un projet réel.",
      "Migrer progressivement une base de code JavaScript.",
    ],
    programme: [
      mod("Premiers pas en TypeScript", [
        "Pourquoi typer : erreurs attrapées à la compilation.",
        "Types de base et inférence.",
        "Configurer le compilateur (tsconfig).",
      ]),
      mod("Modéliser ses données", [
        "Interfaces et alias de types.",
        "Unions, intersections et types littéraux.",
        "Types optionnels et en lecture seule.",
      ]),
      mod("Aller plus loin", [
        "Génériques et réutilisabilité.",
        "Types utilitaires (Partial, Pick, Record…).",
        "Typage des fonctions asynchrones.",
      ]),
      mod("TypeScript en projet", [
        "Intégration avec un projet front ou Node.",
        "Migrer du JavaScript existant.",
        "Bonnes pratiques et pièges du typage.",
      ]),
    ],
    pointsForts: [
      "On type un vrai projet, pas des exemples abstraits.",
      "Stratégie de migration progressive depuis JavaScript.",
      "Les types utilitaires qui font gagner du temps.",
    ],
    tags: ["typescript", "typage", "javascript", "intermédiaire"],
  },
  {
    ...base,
    slug: "python-fondamentaux",
    titre: "Python : les fondamentaux",
    resume:
      "Découvrir la programmation avec Python, un langage lisible et polyvalent.",
    niveau: "Débutant",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: [
      "Débutants en programmation",
      "analystes",
      "ingénieurs et techniciens",
    ],
    prerequis: ["Aisance avec l'ordinateur. Aucune expérience de programmation requise."],
    objectifs: [
      "Comprendre la logique de la programmation.",
      "Maîtriser les types, variables et structures de contrôle.",
      "Écrire et organiser des fonctions.",
      "Manipuler listes, dictionnaires et chaînes.",
      "Lire et écrire des fichiers simples.",
    ],
    programme: [
      mod("Bases du langage", [
        "Variables, types et opérations.",
        "Conditions et boucles.",
        "Entrées / sorties et premiers scripts.",
      ]),
      mod("Structures de données", [
        "Listes et tuples.",
        "Dictionnaires et ensembles.",
        "Parcours et transformations.",
      ]),
      mod("Fonctions et organisation", [
        "Définir et appeler des fonctions.",
        "Arguments, valeurs de retour et portée.",
        "Modules et bibliothèque standard.",
      ]),
      mod("Manipuler des fichiers", [
        "Lire et écrire des fichiers texte.",
        "Gestion des erreurs (try / except).",
        "Mini-script utile de bout en bout.",
      ]),
    ],
    pointsForts: [
      "Un langage idéal pour débuter la programmation.",
      "Chaque notion appliquée sur un petit script utile.",
      "Base commune vers l'automatisation et l'analyse de données.",
    ],
    tags: ["python", "programmation", "scripts", "débutant"],
  },
  {
    ...base,
    slug: "python-automatisation-scripts-metier",
    titre: "Python : automatisation et scripts métier",
    resume:
      "Automatiser les tâches répétitives du quotidien avec des scripts Python fiables.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Analystes", "gestionnaires", "techniciens", "équipes back-office"],
    prerequis: ["Connaître les bases de Python (variables, boucles, fonctions)."],
    objectifs: [
      "Automatiser la manipulation de fichiers et de dossiers.",
      "Lire et générer des fichiers Excel et CSV.",
      "Consommer des données depuis le web et des API.",
      "Structurer un script réutilisable et paramétrable.",
      "Planifier l'exécution d'un script.",
    ],
    programme: [
      mod("Automatiser les fichiers", [
        "Parcourir dossiers et fichiers.",
        "Renommer, trier et archiver en masse.",
        "Manipuler les chemins proprement.",
      ]),
      mod("Tableurs et données", [
        "Lire et écrire des fichiers CSV.",
        "Automatiser Excel (openpyxl).",
        "Nettoyer et consolider des données.",
      ]),
      mod("Récupérer des données", [
        "Appeler une API REST avec requests.",
        "Lire du contenu web (introduction au scraping).",
        "Gérer les erreurs et les cas limites.",
      ]),
      mod("Fiabiliser et planifier", [
        "Structurer un script paramétrable.",
        "Journaliser et gérer les erreurs.",
        "Planifier une exécution automatique.",
      ]),
    ],
    pointsForts: [
      "Des scripts directement réutilisables sur vos tâches.",
      "On automatise Excel et des fichiers réels en atelier.",
      "Approche « gestion des erreurs » dès le départ.",
    ],
    tags: ["python", "automatisation", "excel", "api", "intermédiaire"],
  },
  {
    ...base,
    slug: "python-analyse-donnees-pandas",
    titre: "Python : analyse de données avec pandas",
    resume:
      "Explorer, nettoyer et analyser des jeux de données avec pandas, la boîte à outils du data analyst.",
    niveau: "Intermédiaire",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: ["Analystes", "contrôleurs de gestion", "data analysts débutants"],
    prerequis: ["Connaître les bases de Python."],
    objectifs: [
      "Charger des données depuis divers formats.",
      "Nettoyer et préparer un jeu de données.",
      "Filtrer, trier et agréger avec pandas.",
      "Croiser et fusionner plusieurs sources.",
      "Produire des visualisations exploratoires.",
    ],
    programme: [
      mod("Prendre en main pandas", [
        "Series et DataFrame.",
        "Importer CSV, Excel et autres sources.",
        "Explorer et décrire un jeu de données.",
      ]),
      mod("Nettoyer les données", [
        "Valeurs manquantes et doublons.",
        "Types, conversions et formats de date.",
        "Renommer, filtrer et sélectionner.",
      ]),
      mod("Analyser", [
        "Regroupements et agrégations (groupby).",
        "Tableaux croisés dynamiques.",
        "Fusions et jointures entre sources.",
      ]),
      mod("Visualiser et restituer", [
        "Graphiques exploratoires.",
        "Mettre en forme les résultats.",
        "Exporter et partager son analyse.",
      ]),
    ],
    pointsForts: [
      "On travaille sur de vrais jeux de données du début à la fin.",
      "Le nettoyage de données traité comme il le mérite.",
      "Groupby et jointures démystifiés sur cas concrets.",
    ],
    tags: ["python", "pandas", "data", "analyse", "intermédiaire"],
  },
  {
    ...base,
    slug: "git-github-versionner",
    titre: "Git & GitHub : versionner son code",
    resume:
      "Gérer l'historique de son code et collaborer sereinement grâce à Git et GitHub.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Développeurs débutants",
      "intégrateurs",
      "chefs de projet technique",
    ],
    prerequis: ["Être à l'aise avec son système de fichiers. Savoir coder un peu est un plus."],
    objectifs: [
      "Comprendre le fonctionnement d'un dépôt Git.",
      "Suivre les modifications avec les commits.",
      "Travailler avec les branches et les fusionner.",
      "Collaborer via GitHub (push, pull, pull requests).",
      "Résoudre les conflits et revenir en arrière.",
    ],
    programme: [
      mod("Comprendre Git", [
        "Pourquoi versionner son code.",
        "Dépôt, zone de préparation et commits.",
        "Consulter et lire l'historique.",
      ]),
      mod("Travailler avec les branches", [
        "Créer et basculer entre branches.",
        "Fusionner et gérer les conflits.",
        "Annuler, corriger et revenir en arrière.",
      ]),
      mod("Collaborer avec GitHub", [
        "Dépôts distants : push et pull.",
        "Forks, pull requests et revue.",
        "Gérer les droits et les collaborateurs.",
      ]),
      mod("Bonnes pratiques", [
        "Messages de commit clairs.",
        "Flux de travail (workflow) en équipe.",
        "Fichiers à ignorer et hygiène du dépôt.",
      ]),
    ],
    pointsForts: [
      "On provoque et on résout de vrais conflits en atelier.",
      "Collaboration via pull requests mise en pratique.",
      "Un flux de travail d'équipe directement applicable.",
    ],
    tags: ["git", "github", "versionning", "collaboration", "débutant"],
  },
  {
    ...base,
    slug: "api-rest-comprendre-consommer",
    titre: "Les API REST : comprendre et consommer",
    resume:
      "Comprendre le fonctionnement des API REST et les consommer dans ses propres projets.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Développeurs",
      "chefs de projet technique",
      "analystes qui manipulent des données",
    ],
    prerequis: ["Connaître les bases d'un langage de programmation (JavaScript ou Python)."],
    objectifs: [
      "Comprendre les principes d'une API REST.",
      "Lire une documentation d'API.",
      "Effectuer des requêtes HTTP (GET, POST, PUT, DELETE).",
      "Manipuler les réponses JSON.",
      "Gérer l'authentification et les erreurs.",
    ],
    programme: [
      mod("Comprendre les API REST", [
        "Client, serveur et requête HTTP.",
        "Ressources, verbes et codes de statut.",
        "Lire et interpréter une documentation.",
      ]),
      mod("Consommer une API", [
        "Requêtes GET et récupération de données.",
        "Envoyer des données (POST, PUT, DELETE).",
        "Explorer une API avec un client (Postman, curl).",
      ]),
      mod("Manipuler les données", [
        "Structure et parcours du JSON.",
        "Paramètres, filtres et pagination.",
        "Intégrer les données dans un projet.",
      ]),
      mod("Sécurité et robustesse", [
        "Clés d'API et authentification (tokens).",
        "Gestion des erreurs et des limites.",
        "Bonnes pratiques de consommation.",
      ]),
    ],
    pointsForts: [
      "On interroge de vraies API publiques pendant la formation.",
      "Le JSON et l'authentification démystifiés.",
      "Transposable à JavaScript comme à Python.",
    ],
    tags: ["api", "rest", "http", "json", "intermédiaire"],
  },
  {
    ...base,
    slug: "sql-interroger-bases-donnees",
    titre: "SQL : interroger les bases de données",
    resume:
      "Extraire et analyser les données d'une base relationnelle avec le langage SQL.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Analystes",
      "contrôleurs de gestion",
      "développeurs débutants",
      "chefs de projet",
    ],
    prerequis: ["Aisance avec un tableur. Aucune connaissance en bases de données requise."],
    objectifs: [
      "Comprendre le modèle relationnel.",
      "Écrire des requêtes de sélection et de filtrage.",
      "Trier, agréger et regrouper des données.",
      "Croiser plusieurs tables avec des jointures.",
      "Construire des requêtes d'analyse utiles.",
    ],
    programme: [
      mod("Bases du SQL", [
        "Tables, colonnes et modèle relationnel.",
        "SELECT, WHERE et tri des résultats.",
        "Filtrer avec les opérateurs et conditions.",
      ]),
      mod("Agréger et regrouper", [
        "Fonctions d'agrégation (COUNT, SUM, AVG…).",
        "GROUP BY et HAVING.",
        "Calculs et expressions.",
      ]),
      mod("Croiser les tables", [
        "Relations entre tables et clés.",
        "Jointures internes et externes.",
        "Sous-requêtes et requêtes imbriquées.",
      ]),
      mod("Requêtes d'analyse", [
        "Construire une requête d'analyse réelle.",
        "Lisibilité et bonnes pratiques.",
        "Pièges courants et performance de base.",
      ]),
    ],
    pointsForts: [
      "On interroge une vraie base dès les premières heures.",
      "Les jointures expliquées simplement, enfin claires.",
      "Compétence transposable à tous les moteurs SQL.",
    ],
    tags: ["sql", "base de données", "requêtes", "data", "débutant"],
  },
  {
    ...base,
    slug: "react-interfaces-modernes",
    titre: "React : créer des interfaces modernes",
    resume:
      "Construire des interfaces web dynamiques et composables avec la bibliothèque React.",
    niveau: "Intermédiaire",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: ["Développeurs front-end", "développeurs JavaScript", "intégrateurs confirmés"],
    prerequis: [
      "Maîtriser JavaScript moderne (ES6+ : fonctions fléchées, modules, async).",
    ],
    objectifs: [
      "Comprendre l'approche par composants de React.",
      "Créer des composants avec JSX.",
      "Gérer l'état et les propriétés.",
      "Réagir aux événements et aux effets.",
      "Structurer une petite application complète.",
    ],
    programme: [
      mod("Fondamentaux de React", [
        "Approche par composants et JSX.",
        "Props et composition.",
        "Mettre en place un projet (Vite).",
      ]),
      mod("État et interactivité", [
        "L'état local avec useState.",
        "Gérer les événements utilisateur.",
        "Listes, clés et rendu conditionnel.",
      ]),
      mod("Effets et données", [
        "Cycle de vie et useEffect.",
        "Appeler une API et afficher les données.",
        "Formulaires contrôlés.",
      ]),
      mod("Structurer une application", [
        "Découper en composants réutilisables.",
        "Navigation entre pages (routeur).",
        "Bonnes pratiques et organisation du code.",
      ]),
    ],
    pointsForts: [
      "Une petite application React fonctionnelle à la fin.",
      "La logique des composants et de l'état posée solidement.",
      "Connexion à une vraie API en atelier.",
    ],
    tags: ["react", "front-end", "composants", "javascript", "intermédiaire"],
  },
  {
    ...base,
    slug: "nodejs-back-end-javascript",
    titre: "Node.js : back-end JavaScript",
    resume:
      "Développer des serveurs et des API côté back-end en JavaScript avec Node.js.",
    niveau: "Intermédiaire",
    dureeHeures: 21,
    dureeLabel: "3 jours (21 h)",
    publics: ["Développeurs JavaScript", "développeurs front-end", "développeurs full-stack"],
    prerequis: [
      "Maîtriser JavaScript moderne (ES6+) et les bases de l'asynchrone.",
    ],
    objectifs: [
      "Comprendre l'exécution de JavaScript côté serveur.",
      "Gérer les modules et les dépendances (npm).",
      "Créer un serveur et une API REST avec Express.",
      "Connecter l'application à une base de données.",
      "Sécuriser et structurer un projet back-end.",
    ],
    programme: [
      mod("Découvrir Node.js", [
        "Exécution côté serveur et modèle asynchrone.",
        "Modules et gestion des paquets avec npm.",
        "Manipuler fichiers et variables d'environnement.",
      ]),
      mod("Créer une API avec Express", [
        "Routes, requêtes et réponses.",
        "Middlewares et gestion des erreurs.",
        "Construire une API REST.",
      ]),
      mod("Données et persistance", [
        "Connexion à une base de données.",
        "Opérations de lecture et d'écriture.",
        "Validation des données entrantes.",
      ]),
      mod("Fiabiliser le projet", [
        "Authentification (introduction aux tokens).",
        "Structurer et organiser le code.",
        "Bonnes pratiques et sécurité de base.",
      ]),
    ],
    pointsForts: [
      "Une API REST réellement construite pendant la formation.",
      "Le même langage côté front et côté back.",
      "Connexion à une base de données traitée concrètement.",
    ],
    tags: ["node.js", "back-end", "express", "api", "intermédiaire"],
  },
  {
    ...base,
    slug: "qualite-code-bonnes-pratiques",
    titre: "Qualité de code et bonnes pratiques (tests, revue)",
    resume:
      "Écrire un code lisible, testé et maintenable, et collaborer efficacement en équipe.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Développeurs", "lead techniques", "équipes de développement"],
    prerequis: ["Avoir une pratique régulière d'un langage de programmation."],
    objectifs: [
      "Reconnaître les signes d'un code de qualité.",
      "Écrire des tests automatisés pertinents.",
      "Mettre en place le linting et le formatage.",
      "Mener et recevoir une revue de code constructive.",
      "Réduire la dette technique au quotidien.",
    ],
    programme: [
      mod("Un code lisible et maintenable", [
        "Nommage, structure et lisibilité.",
        "Refactorer sans tout casser.",
        "Les odeurs de code (code smells).",
      ]),
      mod("Tester son code", [
        "Pourquoi et quoi tester.",
        "Tests unitaires et premiers exemples.",
        "Tests d'intégration (introduction).",
      ]),
      mod("Outiller la qualité", [
        "Linting et formatage automatique.",
        "Intégration continue (principes).",
        "Automatiser les contrôles.",
      ]),
      mod("Collaborer par la revue", [
        "Mener une revue de code utile.",
        "Donner et recevoir du feedback.",
        "Gérer et suivre la dette technique.",
      ]),
    ],
    pointsForts: [
      "On écrit de vrais tests et on refactore du code réel.",
      "La revue de code pratiquée entre participants.",
      "Des réflexes de qualité applicables dès le lendemain.",
    ],
    tags: ["qualité", "tests", "revue de code", "bonnes pratiques", "intermédiaire"],
  },
  {
    ...base,
    slug: "vs-code-productivite-developpeur",
    titre: "VS Code : productivité du développeur",
    resume:
      "Tirer le meilleur de Visual Studio Code pour coder plus vite et plus confortablement.",
    niveau: "Tous niveaux",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Développeurs",
      "intégrateurs web",
      "toute personne qui écrit du code régulièrement",
    ],
    prerequis: ["Avoir VS Code installé et coder occasionnellement."],
    objectifs: [
      "Maîtriser l'interface et la navigation de VS Code.",
      "Gagner en vitesse grâce aux raccourcis et à l'édition multiple.",
      "Installer et configurer les extensions utiles.",
      "Déboguer son code depuis l'éditeur.",
      "Utiliser Git intégré et le terminal.",
    ],
    programme: [
      mod("Prendre en main l'éditeur", [
        "Interface, palette de commandes et paramètres.",
        "Navigation rapide dans les fichiers et le code.",
        "Raccourcis clavier essentiels.",
      ]),
      mod("Éditer plus vite", [
        "Curseurs multiples et sélections.",
        "Extraits de code (snippets) et complétion.",
        "Recherche et remplacement avancés.",
      ]),
      mod("Outiller son environnement", [
        "Extensions incontournables et configuration.",
        "Terminal intégré et tâches.",
        "Git et contrôle de version dans l'éditeur.",
      ]),
      mod("Déboguer et personnaliser", [
        "Débogueur intégré : points d'arrêt et inspection.",
        "Thèmes et espace de travail.",
        "Synchronisation des réglages.",
      ]),
    ],
    pointsForts: [
      "Des gains de productivité sensibles dès le lendemain.",
      "Raccourcis et édition multiple pratiqués en direct.",
      "Adaptable à tout langage et tout profil.",
    ],
    tags: ["vs code", "productivité", "outils", "tous niveaux"],
  },
  {
    ...base,
    slug: "parcours-developpeur-web-full-stack-initiation",
    titre: "Parcours : développeur web full-stack (initiation)",
    resume:
      "Acquérir les bases du développement web du front au back, et construire une première application complète.",
    niveau: "Débutant",
    dureeHeures: 70,
    dureeLabel: "10 jours (70 h)",
    publics: [
      "Débutants en développement",
      "personnes en reconversion",
      "intégrateurs souhaitant élargir leurs compétences",
    ],
    prerequis: ["Aisance avec l'ordinateur et forte motivation. Aucune expérience de code requise."],
    objectifs: [
      "Structurer et styliser des pages avec HTML et CSS.",
      "Rendre une interface interactive avec JavaScript.",
      "Versionner et collaborer avec Git et GitHub.",
      "Créer une API et la connecter à une base de données.",
      "Construire et déployer une première application full-stack.",
    ],
    programme: [
      mod("Front-end : les bases", [
        "HTML sémantique et CSS responsive.",
        "JavaScript : logique et manipulation du DOM.",
        "Petits projets interactifs.",
      ]),
      mod("Outils et collaboration", [
        "Git et GitHub au quotidien.",
        "Organiser un projet et son code.",
        "Consommer une API REST.",
      ]),
      mod("Back-end et données", [
        "Node.js et création d'une API avec Express.",
        "Introduction au SQL et aux bases de données.",
        "Relier le front et le back.",
      ]),
      mod("Projet full-stack", [
        "Concevoir une application de bout en bout.",
        "Construire, tester et corriger.",
        "Déployer et présenter son projet.",
      ]),
    ],
    pointsForts: [
      "Un vrai projet full-stack déployé à l'issue du parcours.",
      "Front, back et base de données réunis dans un même fil rouge.",
      "Accompagnement pensé pour les débutants et les reconversions.",
    ],
    tags: ["parcours", "full-stack", "web", "javascript", "débutant"],
  },
];
