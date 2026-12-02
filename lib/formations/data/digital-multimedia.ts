import type { Formation, ProgramModule } from "../types";

/* Méthodes & évaluation communes — réutilisées puis surchargées si besoin.
   Contenu rédigé originalement pour REPÈRES. */
const METHODES = [
  "Formation-action : chaque notion est mise en pratique sur des cas concrets.",
  "Alternance d'apports structurés et d'ateliers guidés par le formateur.",
  "Travail possible sur vos propres visuels, contenus ou projets (intra).",
  "Support de cours, fichiers d'exercices et fiches mémo remis à chaque participant.",
];

const EVALUATION = [
  "Évaluation continue des acquis par exercices pratiques et observation.",
  "Quiz de validation en fin de modules.",
  "Attestation de fin de formation et bilan individualisé.",
];

const base = {
  univers: "digital-multimedia" as const,
  methodes: METHODES,
  evaluation: EVALUATION,
  intraSurDevis: true,
  tarifPlaceholder: true,
  modalites: ["Présentiel", "Distanciel"],
};

const mod = (titre: string, points: string[]): ProgramModule => ({ titre, points });

export const digitalMultimedia: Formation[] = [
  {
    ...base,
    slug: "photoshop-initiation",
    titre: "Photoshop : initiation",
    resume:
      "Retoucher, détourer et composer ses premières images avec Photoshop, du cadrage à l'export.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Assistants communication",
      "chargés de marketing",
      "indépendants",
      "toute personne amenée à retoucher des images",
    ],
    prerequis: ["Aisance avec l'environnement informatique (Windows ou macOS)."],
    objectifs: [
      "Comprendre l'interface, les plans de travail et la notion de calques.",
      "Recadrer, redresser et préparer une image pour le web ou l'impression.",
      "Effectuer des retouches courantes : luminosité, contraste, correction.",
      "Détourer un sujet et le placer sur un nouveau fond.",
      "Exporter aux bons formats et à la bonne résolution.",
    ],
    programme: [
      mod("Prendre en main Photoshop", [
        "Interface, espaces de travail et préférences.",
        "Résolution, taille d'image et modes colorimétriques.",
        "Ouvrir, recadrer et redresser une photo.",
      ]),
      mod("Travailler avec les calques", [
        "Créer, organiser et fusionner des calques.",
        "Calques de réglage et correction non destructive.",
        "Masques de fusion : révéler et masquer sans effacer.",
      ]),
      mod("Retoucher et détourer", [
        "Corriger luminosité, contraste et colorimétrie.",
        "Tampon, correcteur et suppression d'éléments indésirables.",
        "Outils de sélection et détourage d'un sujet.",
      ]),
      mod("Composer et exporter", [
        "Assembler une composition simple (image + texte).",
        "Préparer un visuel pour le web et pour l'impression.",
        "Enregistrer, exporter et archiver son travail.",
      ]),
    ],
    pointsForts: [
      "Des visuels retouchés et exportés dès la fin du premier jour.",
      "La logique des calques et masques posée une bonne fois pour toutes.",
      "70 % d'atelier sur des images concrètes.",
    ],
    tags: ["photoshop", "retouche", "image", "débutant"],
  },
  {
    ...base,
    slug: "photoshop-perfectionnement",
    titre: "Photoshop : perfectionnement",
    resume:
      "Gagner en précision et en productivité : détourage avancé, retouche haute qualité et flux de production.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Graphistes", "photographes", "chargés de production visuelle"],
    prerequis: [
      "Avoir suivi « Photoshop : initiation » ou pratiquer régulièrement le logiciel.",
    ],
    objectifs: [
      "Maîtriser les techniques de détourage complexe (cheveux, transparence).",
      "Retoucher un portrait et un produit avec un rendu professionnel.",
      "Travailler de façon non destructive avec objets dynamiques et filtres.",
      "Automatiser les tâches répétitives et accélérer sa production.",
      "Gérer couleurs et export pour une qualité constante.",
    ],
    programme: [
      mod("Sélection et détourage avancés", [
        "Sélection et masque, plage de couleurs, couches.",
        "Détourer cheveux, fourrure et éléments transparents.",
        "Masques vectoriels et tracés de précision.",
      ]),
      mod("Retouche professionnelle", [
        "Retouche beauté : séparation de fréquences.",
        "Retouche produit et nettoyage de détails.",
        "Réglages colorimétriques avancés et harmonisation.",
      ]),
      mod("Flux non destructif", [
        "Objets dynamiques et filtres dynamiques.",
        "Compositions avec modes de fusion avancés.",
        "Camera Raw comme filtre et développement d'images.",
      ]),
      mod("Productivité et export", [
        "Scripts, actions et traitement par lots.",
        "Gestion de la couleur et profils ICC.",
        "Exports multiples et préparation de livrables.",
      ]),
    ],
    pointsForts: [
      "Les détourages réputés difficiles enfin maîtrisés.",
      "Un flux non destructif qui fait gagner des heures.",
      "Cas de retouche portrait et produit de niveau professionnel.",
    ],
    tags: ["photoshop", "retouche", "détourage", "avancé"],
  },
  {
    ...base,
    slug: "illustrator-dessin-vectoriel",
    titre: "Illustrator : dessin vectoriel",
    resume:
      "Créer logos, icônes et illustrations vectorielles nettes à toutes les tailles avec Illustrator.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Assistants communication",
      "graphistes débutants",
      "indépendants",
      "chargés de marketing",
    ],
    prerequis: ["Aisance informatique. Des notions de Photoshop sont un plus."],
    objectifs: [
      "Comprendre la différence entre vectoriel et bitmap.",
      "Manipuler formes, tracés et outil Plume.",
      "Gérer couleurs, dégradés et aspects.",
      "Composer un logo et un jeu d'icônes cohérent.",
      "Exporter pour le web, l'impression et le partage.",
    ],
    programme: [
      mod("Les bases du vectoriel", [
        "Vectoriel vs bitmap : principes et usages.",
        "Interface, plans de travail et calques.",
        "Formes simples, alignement et répartition.",
      ]),
      mod("Tracés et plume", [
        "Maîtriser l'outil Plume et les points d'ancrage.",
        "Combiner des formes avec le Pathfinder.",
        "Vectoriser et nettoyer un tracé.",
      ]),
      mod("Couleurs et aspects", [
        "Nuanciers, dégradés et dégradés de formes.",
        "Aspects, contours et effets.",
        "Texte et typographie vectorielle.",
      ]),
      mod("Produire des livrables", [
        "Concevoir un logo décliné en plusieurs versions.",
        "Créer un jeu d'icônes cohérent.",
        "Exporter aux formats SVG, PDF, PNG et pour l'impression.",
      ]),
    ],
    pointsForts: [
      "Un logo et des icônes produits pendant la formation.",
      "L'outil Plume dédramatisé par des exercices progressifs.",
      "Des fichiers prêts à l'emploi pour le web et l'impression.",
    ],
    tags: ["illustrator", "vectoriel", "logo", "icônes"],
  },
  {
    ...base,
    slug: "indesign-mise-en-page",
    titre: "InDesign : mise en page",
    resume:
      "Mettre en page brochures, plaquettes et documents multipages professionnels avec InDesign.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Chargés de communication",
      "assistants",
      "graphistes débutants",
      "responsables édition",
    ],
    prerequis: ["Aisance informatique. Des notions de Photoshop ou Illustrator aident."],
    objectifs: [
      "Structurer un document avec gabarits et pages types.",
      "Gérer blocs texte, blocs image et chaînage.",
      "Maîtriser styles de paragraphe et de caractère.",
      "Composer une brochure multipage cohérente.",
      "Exporter un fichier prêt pour l'impression et pour le web.",
    ],
    programme: [
      mod("Structurer un document", [
        "Format, marges, colonnes et fonds perdus.",
        "Gabarits, pages types et numérotation.",
        "Repères, grille et mise en page modulaire.",
      ]),
      mod("Texte et typographie", [
        "Blocs de texte, chaînage et habillage.",
        "Styles de paragraphe et de caractère.",
        "Hiérarchie, lisibilité et ponctuation typographique.",
      ]),
      mod("Images et couleurs", [
        "Importer, cadrer et ajuster les images.",
        "Nuancier, couleurs quadri et tons directs.",
        "Tableaux et éléments répétés.",
      ]),
      mod("Finaliser et exporter", [
        "Contrôle en amont et correction des liens.",
        "Export PDF pour l'impression (presse).",
        "Export PDF interactif et diffusion web.",
      ]),
    ],
    pointsForts: [
      "Une brochure multipage réellement mise en page durant les 2 jours.",
      "Gabarits et styles pour gagner en rapidité et en cohérence.",
      "Des PDF conformes aux attentes des imprimeurs.",
    ],
    tags: ["indesign", "mise en page", "pao", "édition"],
  },
  {
    ...base,
    slug: "canva-visuels-pro",
    titre: "Canva : créer des visuels pro",
    resume:
      "Produire rapidement des visuels soignés et cohérents pour la communication, sans logiciel complexe.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Chargés de communication",
      "indépendants",
      "associations",
      "équipes sans graphiste dédié",
    ],
    prerequis: ["Aucun prérequis. Un compte Canva (gratuit ou pro) est utile."],
    objectifs: [
      "Prendre en main l'interface et la logique des modèles.",
      "Créer des visuels aux bons formats (réseaux, print, présentation).",
      "Mettre en place un kit de marque cohérent.",
      "Travailler à plusieurs et réutiliser ses gabarits.",
      "Exporter et planifier ses contenus.",
    ],
    programme: [
      mod("Découvrir Canva", [
        "Interface, projets et bibliothèque de modèles.",
        "Formats et dimensions selon les usages.",
        "Éléments, photos, icônes et texte.",
      ]),
      mod("Composer un visuel efficace", [
        "Règles de composition et de lisibilité.",
        "Palette, typographies et hiérarchie.",
        "Retouche rapide et suppression d'arrière-plan.",
      ]),
      mod("Marque et travail d'équipe", [
        "Créer un kit de marque (logos, couleurs, polices).",
        "Gabarits réutilisables et déclinaisons.",
        "Partage, collaboration et commentaires.",
      ]),
      mod("Diffuser ses contenus", [
        "Exports image, PDF et vidéo.",
        "Formats animés simples.",
        "Planification et publication.",
      ]),
    ],
    pointsForts: [
      "Autonome sur Canva en une seule journée.",
      "Un kit de marque et des gabarits repartis prêts à l'emploi.",
      "Idéal pour les équipes sans graphiste.",
    ],
    tags: ["canva", "visuels", "communication", "débutant"],
  },
  {
    ...base,
    slug: "premiere-pro-montage-video",
    titre: "Premiere Pro : montage vidéo",
    resume:
      "Monter une vidéo de A à Z : dérushage, montage, son, titres et export professionnel.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Chargés de communication",
      "créateurs de contenu",
      "journalistes",
      "indépendants",
    ],
    prerequis: ["Aisance informatique. Aucune expérience de montage requise."],
    objectifs: [
      "Organiser son projet, ses rushes et son plan de travail.",
      "Réaliser un montage rythmé et des transitions propres.",
      "Étalonner l'image et équilibrer le son.",
      "Ajouter titres, sous-titres et habillage.",
      "Exporter aux formats adaptés à chaque diffusion.",
    ],
    programme: [
      mod("Organiser son projet", [
        "Interface, séquences et réglages projet.",
        "Importer, dérusher et classer les médias.",
        "Montage de base sur la timeline.",
      ]),
      mod("Monter et rythmer", [
        "Coupes, raccords et rythme du montage.",
        "Transitions et effets maîtrisés.",
        "Travail de la narration et du story-telling.",
      ]),
      mod("Image et son", [
        "Correction colorimétrique et étalonnage.",
        "Mixage audio, voix off et musique.",
        "Nettoyage et niveaux sonores.",
      ]),
      mod("Habillage et export", [
        "Titres, sous-titres et incrustations.",
        "Habillage graphique simple.",
        "Exports web, réseaux et diffusion.",
      ]),
    ],
    pointsForts: [
      "Une vidéo finalisée et exportée à l'issue de la formation.",
      "Le son traité sérieusement, trop souvent négligé.",
      "Des réglages d'export fiables pour chaque plateforme.",
    ],
    tags: ["premiere pro", "montage", "vidéo"],
  },
  {
    ...base,
    slug: "montage-video-reseaux-sociaux",
    titre: "Montage vidéo pour les réseaux sociaux (CapCut / mobile)",
    resume:
      "Produire des vidéos verticales dynamiques pour Reels, TikTok et Shorts, directement depuis son mobile.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Community managers",
      "créateurs de contenu",
      "indépendants",
      "chargés de communication",
    ],
    prerequis: ["Disposer d'un smartphone récent. Aucune expérience de montage requise."],
    objectifs: [
      "Comprendre les codes des formats courts et verticaux.",
      "Filmer des rushes exploitables avec son smartphone.",
      "Monter rapidement sur CapCut (mobile et bureau).",
      "Ajouter sous-titres automatiques, musiques et effets.",
      "Exporter et publier selon chaque plateforme.",
    ],
    programme: [
      mod("Codes des vidéos courtes", [
        "Formats, durées et attentes par réseau.",
        "Accroches, rythme et rétention.",
        "Repérer et s'inspirer des tendances.",
      ]),
      mod("Filmer avec son smartphone", [
        "Cadrage vertical, lumière et stabilité.",
        "Son mobile et captation de la voix.",
        "Organiser ses prises pour un montage simple.",
      ]),
      mod("Monter sur CapCut", [
        "Découpe, rythme et transitions.",
        "Sous-titres automatiques et stylisés.",
        "Musiques, effets sonores et habillage.",
      ]),
      mod("Publier et optimiser", [
        "Export et formats par plateforme.",
        "Couverture, titre et accroche.",
        "Bonnes pratiques de publication et de régularité.",
      ]),
    ],
    pointsForts: [
      "Plusieurs vidéos courtes publiables produites en atelier.",
      "Une méthode tenable pour publier régulièrement.",
      "Sous-titrage et accroches qui retiennent l'attention.",
    ],
    tags: ["capcut", "vidéo", "réseaux sociaux", "mobile", "reels"],
  },
  {
    ...base,
    slug: "after-effects-motion-design",
    titre: "After Effects : motion design (initiation)",
    resume:
      "Animer textes, logos et illustrations pour créer ses premières animations motion design.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Graphistes", "monteurs", "chargés de communication visuelle"],
    prerequis: [
      "Pratiquer un outil de création visuelle (Photoshop, Illustrator ou montage vidéo).",
    ],
    objectifs: [
      "Comprendre l'interface, les compositions et les couches.",
      "Maîtriser les images clés et les courbes d'animation.",
      "Animer texte, logo et formes de façon fluide.",
      "Intégrer des éléments Illustrator ou Photoshop.",
      "Exporter une animation pour le web et la vidéo.",
    ],
    programme: [
      mod("Découvrir After Effects", [
        "Interface, compositions et couches.",
        "Notion de timeline et de propriétés.",
        "Premiers mouvements animés.",
      ]),
      mod("Animer avec les images clés", [
        "Images clés : position, échelle, opacité, rotation.",
        "Courbes de vitesse et interpolations.",
        "Principes d'animation pour un rendu fluide.",
      ]),
      mod("Texte, formes et logos", [
        "Animation de texte et préréglages.",
        "Calques de forme et tracés animés.",
        "Importer et animer un logo Illustrator.",
      ]),
      mod("Finaliser et exporter", [
        "Précomposition et organisation du projet.",
        "Rendu via la file d'attente et Media Encoder.",
        "Exports vidéo, GIF et formats web.",
      ]),
    ],
    pointsForts: [
      "Une animation de logo ou de texte finalisée en 2 jours.",
      "Les principes d'animation qui font la différence.",
      "Passerelles concrètes avec Illustrator et Photoshop.",
    ],
    tags: ["after effects", "motion design", "animation"],
  },
  {
    ...base,
    slug: "wordpress-creer-site",
    titre: "WordPress : créer et gérer son site",
    resume:
      "Construire et administrer un site vitrine professionnel avec WordPress, sans écrire de code.",
    niveau: "Débutant",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Indépendants",
      "chargés de communication",
      "associations",
      "TPE / PME",
    ],
    prerequis: ["Aisance avec le web et la bureautique. Aucune compétence en code requise."],
    objectifs: [
      "Comprendre le fonctionnement de WordPress et de son tableau de bord.",
      "Installer un thème et structurer ses pages.",
      "Créer et organiser contenus, menus et médias.",
      "Ajouter des fonctionnalités via les extensions.",
      "Sécuriser, sauvegarder et maintenir son site.",
    ],
    programme: [
      mod("Mettre en place le site", [
        "Hébergement, nom de domaine et installation.",
        "Tableau de bord et réglages essentiels.",
        "Choisir et installer un thème.",
      ]),
      mod("Créer les contenus", [
        "Pages, articles et éditeur de blocs.",
        "Médias, images et mise en forme.",
        "Menus, navigation et page d'accueil.",
      ]),
      mod("Étendre avec les extensions", [
        "Formulaires de contact et SEO de base.",
        "Galerie, réseaux sociaux et performances.",
        "Choisir des extensions fiables sans surcharger.",
      ]),
      mod("Sécuriser et maintenir", [
        "Mises à jour, sauvegardes et sécurité.",
        "Gestion des utilisateurs et des rôles.",
        "Suivi, maintenance et bonnes pratiques.",
      ]),
    ],
    pointsForts: [
      "Un site vitrine en ligne et administrable à la fin des 2 jours.",
      "Autonomie totale sur la mise à jour des contenus.",
      "Les bons réflexes de sécurité et de sauvegarde.",
    ],
    tags: ["wordpress", "site web", "cms", "débutant"],
  },
  {
    ...base,
    slug: "seo-fondamentaux",
    titre: "SEO : les fondamentaux du référencement naturel",
    resume:
      "Comprendre le référencement naturel et appliquer les optimisations de base pour gagner en visibilité.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Chargés de communication",
      "indépendants",
      "responsables de site",
      "chargés de marketing",
    ],
    prerequis: ["Gérer ou suivre un site web (idéalement le vôtre)."],
    objectifs: [
      "Comprendre comment fonctionnent les moteurs de recherche.",
      "Identifier les mots-clés pertinents pour son activité.",
      "Optimiser contenus, titres et balises.",
      "Repérer les freins techniques les plus courants.",
      "Suivre ses positions et son trafic.",
    ],
    programme: [
      mod("Comprendre le SEO", [
        "Fonctionnement des moteurs et de l'indexation.",
        "Les trois piliers : technique, contenu, popularité.",
        "Intention de recherche et parcours utilisateur.",
      ]),
      mod("Mots-clés et contenu", [
        "Recherche et sélection de mots-clés.",
        "Rédiger un contenu optimisé et utile.",
        "Balises title, méta-description et structure Hn.",
      ]),
      mod("Bases techniques et suivi", [
        "Vitesse, mobile et bonnes pratiques techniques.",
        "Introduction au netlinking.",
        "Suivre ses résultats (Search Console, positions).",
      ]),
    ],
    pointsForts: [
      "Un diagnostic de départ de votre propre site.",
      "Des optimisations applicables dès le lendemain.",
      "Le jargon SEO rendu clair et actionnable.",
    ],
    tags: ["seo", "référencement", "visibilité", "débutant"],
  },
  {
    ...base,
    slug: "seo-strategie-avancee",
    titre: "SEO : stratégie et référencement avancé",
    resume:
      "Bâtir une stratégie SEO structurée : audit technique, maillage, contenu et netlinking.",
    niveau: "Avancé",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Responsables SEO / web",
      "chargés de marketing digital",
      "consultants",
    ],
    prerequis: ["Maîtriser les fondamentaux du SEO ou avoir suivi la formation initiale."],
    objectifs: [
      "Réaliser un audit SEO technique et éditorial.",
      "Construire une stratégie de mots-clés et de contenu.",
      "Optimiser le maillage interne et l'architecture.",
      "Piloter une stratégie de netlinking.",
      "Mesurer la performance et prioriser les actions.",
    ],
    programme: [
      mod("Audit et stratégie", [
        "Audit technique, éditorial et concurrentiel.",
        "Cartographie des mots-clés et des intentions.",
        "Définir des objectifs et des indicateurs.",
      ]),
      mod("Technique et architecture", [
        "Crawl, indexation et budget de crawl.",
        "Architecture, maillage interne et silos.",
        "Données structurées et performances web (Core Web Vitals).",
      ]),
      mod("Contenu et autorité", [
        "Stratégie de contenu et clusters thématiques.",
        "Optimisation sémantique et cocon.",
        "Netlinking : acquisition et qualité des liens.",
      ]),
      mod("Pilotage et mesure", [
        "Suivi des positions, du trafic et des conversions.",
        "Tableaux de bord et reporting.",
        "Prioriser et planifier la feuille de route.",
      ]),
    ],
    pointsForts: [
      "Une feuille de route SEO repartie prête à exécuter.",
      "Audit mené sur un cas réel pendant la formation.",
      "Du technique au contenu, une vision complète.",
    ],
    tags: ["seo", "stratégie", "audit", "netlinking", "avancé"],
  },
  {
    ...base,
    slug: "reseaux-sociaux-strategie",
    titre: "Réseaux sociaux : stratégie et ligne éditoriale",
    resume:
      "Définir une présence sociale cohérente : objectifs, cibles, choix des réseaux et ligne éditoriale.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: [
      "Chargés de communication",
      "indépendants",
      "dirigeants de TPE",
      "responsables marketing",
    ],
    prerequis: ["Utiliser au moins un réseau social, même à titre personnel."],
    objectifs: [
      "Clarifier ses objectifs et ses audiences.",
      "Choisir les réseaux adaptés à son activité.",
      "Construire une ligne éditoriale et des piliers de contenu.",
      "Planifier ses publications avec un calendrier éditorial.",
      "Définir des indicateurs de suivi simples.",
    ],
    programme: [
      mod("Cadrer sa présence sociale", [
        "Objectifs, cibles et promesse de marque.",
        "Panorama des réseaux et de leurs usages.",
        "Choisir où être présent (et où ne pas l'être).",
      ]),
      mod("Ligne éditoriale et contenus", [
        "Piliers de contenu et ton de marque.",
        "Formats et rythmes de publication.",
        "Trouver et organiser des idées de contenus.",
      ]),
      mod("Planifier et mesurer", [
        "Construire un calendrier éditorial.",
        "Outils de planification et d'organisation.",
        "Indicateurs clés et lecture des statistiques.",
      ]),
    ],
    pointsForts: [
      "Une ligne éditoriale et un calendrier repartis prêts à l'emploi.",
      "Une stratégie taillée pour vos moyens réels.",
      "Des indicateurs simples pour ne pas se disperser.",
    ],
    tags: ["réseaux sociaux", "stratégie", "ligne éditoriale", "débutant"],
  },
  {
    ...base,
    slug: "community-management",
    titre: "Community management : animer et modérer",
    resume:
      "Animer ses communautés au quotidien, créer de l'engagement et gérer les situations sensibles.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Community managers",
      "chargés de communication",
      "chargés de marketing digital",
    ],
    prerequis: ["Avoir une présence sociale ou connaître les bases des réseaux sociaux."],
    objectifs: [
      "Structurer l'animation quotidienne de ses communautés.",
      "Créer des contenus engageants adaptés à chaque réseau.",
      "Animer, répondre et fédérer une communauté.",
      "Modérer et gérer les situations difficiles.",
      "Suivre l'engagement et rendre compte.",
    ],
    programme: [
      mod("Le métier de CM", [
        "Rôle, posture et organisation du quotidien.",
        "Charte éditoriale et ton de marque.",
        "Outils de gestion et de veille.",
      ]),
      mod("Créer de l'engagement", [
        "Formats engageants par réseau.",
        "Rédaction sociale et accroches.",
        "Animer, interagir et fédérer.",
      ]),
      mod("Modération et crises", [
        "Règles de modération et gestion des avis.",
        "Désamorcer les conflits et les trolls.",
        "Anticiper et gérer une situation de crise.",
      ]),
      mod("Mesure et reporting", [
        "Indicateurs d'engagement et de communauté.",
        "Lecture des statistiques natives.",
        "Reporting et recommandations.",
      ]),
    ],
    pointsForts: [
      "Une charte et un plan d'animation repartis opérationnels.",
      "La gestion de crise traitée avec des cas concrets.",
      "Des formats d'engagement directement réutilisables.",
    ],
    tags: ["community management", "réseaux sociaux", "animation", "modération"],
  },
  {
    ...base,
    slug: "google-analytics-4",
    titre: "Mesure d'audience : Google Analytics 4",
    resume:
      "Configurer, lire et exploiter Google Analytics 4 pour piloter l'audience et les conversions de son site.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: [
      "Chargés de marketing digital",
      "responsables de site",
      "chargés de communication",
      "e-commerçants",
    ],
    prerequis: ["Gérer ou suivre un site web. Des notions de web analytics aident."],
    objectifs: [
      "Comprendre le modèle de données de GA4 (événements).",
      "Mettre en place une collecte propre et des conversions.",
      "Lire et interpréter les principaux rapports.",
      "Construire des explorations et des rapports personnalisés.",
      "Suivre les performances et en tirer des décisions.",
    ],
    programme: [
      mod("Comprendre GA4", [
        "Du modèle Universal Analytics à GA4.",
        "Événements, paramètres et utilisateurs.",
        "Propriétés, flux de données et interface.",
      ]),
      mod("Configurer la collecte", [
        "Installation et vérification du suivi.",
        "Événements personnalisés et conversions.",
        "Paramétrage et respect de la vie privée (consentement).",
      ]),
      mod("Analyser les rapports", [
        "Acquisition, engagement et rétention.",
        "Parcours et entonnoirs de conversion.",
        "Segments et comparaisons.",
      ]),
      mod("Explorer et décider", [
        "Explorations et rapports personnalisés.",
        "Tableaux de bord et partage.",
        "Transformer les données en décisions.",
      ]),
    ],
    pointsForts: [
      "Une configuration GA4 propre mise en place sur un cas réel.",
      "Les événements et conversions enfin clairs.",
      "Des explorations directement utiles au pilotage.",
    ],
    tags: ["google analytics", "ga4", "web analytics", "mesure d'audience"],
  },
  {
    ...base,
    slug: "parcours-contenus-visuels",
    titre: "Parcours : créer et publier ses contenus visuels",
    resume:
      "De l'image à la vidéo jusqu'à la publication : un parcours complet pour produire et diffuser ses contenus.",
    niveau: "Tous niveaux",
    dureeHeures: 28,
    dureeLabel: "4 jours (28 h)",
    publics: [
      "Chargés de communication",
      "indépendants",
      "créateurs de contenu",
      "équipes sans studio dédié",
    ],
    prerequis: ["Aisance informatique. Aucune compétence graphique préalable requise."],
    objectifs: [
      "Produire des visuels cohérents avec un outil adapté.",
      "Retoucher et préparer ses images pour chaque canal.",
      "Monter des vidéos courtes pour les réseaux.",
      "Construire une ligne éditoriale et un calendrier.",
      "Publier et suivre la performance de ses contenus.",
    ],
    programme: [
      mod("Concevoir ses visuels", [
        "Principes de composition et de marque.",
        "Créer des visuels avec Canva et retoucher avec Photoshop.",
        "Formats et exports par canal.",
      ]),
      mod("Produire de la vidéo courte", [
        "Filmer et dérusher simplement.",
        "Monter et sous-titrer pour les réseaux.",
        "Habillage, musique et export.",
      ]),
      mod("Structurer sa diffusion", [
        "Ligne éditoriale et piliers de contenu.",
        "Calendrier éditorial et organisation.",
        "Outils de planification et de publication.",
      ]),
      mod("Publier et mesurer", [
        "Bonnes pratiques de publication par réseau.",
        "Indicateurs clés et lecture des statistiques.",
        "Ajuster et pérenniser sa production.",
      ]),
    ],
    pointsForts: [
      "Un vrai kit de contenus (visuels + vidéos) produit pendant le parcours.",
      "De la création à la publication, la chaîne complète.",
      "Une organisation tenable pour publier régulièrement.",
    ],
    tags: ["parcours", "contenus visuels", "vidéo", "réseaux sociaux"],
  },
];
