import type { Formation, ProgramModule } from "../types";

/* Méthodes & évaluation communes — réutilisées puis surchargées si besoin.
   Contenu rédigé originalement pour REPÈRES. */
const METHODES = [
  "Formation-action : chaque notion est mise en pratique sur des cas concrets.",
  "Alternance d'apports structurés et d'ateliers guidés par le formateur.",
  "Travail possible sur vos propres documents / processus (intra), avec des outils autorisés dans votre organisation.",
  "Support de cours, bibliothèque de prompts et fiches mémo remis à chaque participant.",
];

const EVALUATION = [
  "Évaluation continue des acquis par exercices pratiques et observation.",
  "Quiz de validation en fin de modules.",
  "Attestation de fin de formation et bilan individualisé.",
];

const base = {
  univers: "ia" as const,
  methodes: METHODES,
  evaluation: EVALUATION,
  intraSurDevis: true,
  tarifPlaceholder: true,
  modalites: ["Présentiel", "Distanciel"],
};

const mod = (titre: string, points: string[]): ProgramModule => ({ titre, points });

export const ia: Formation[] = [
  {
    ...base,
    slug: "ia-generative-decouverte",
    titre: "IA générative : découverte et cadrage des usages",
    resume:
      "Comprendre ce qu'est l'IA générative, ce qu'elle sait faire (et ne sait pas faire) et comment l'engager de façon utile et responsable.",
    niveau: "Débutant",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Tout public", "équipes métier", "managers"],
    prerequis: ["Aucun prérequis technique."],
    objectifs: [
      "Comprendre les grands principes de l'IA générative sans jargon.",
      "Distinguer les usages pertinents des usages à éviter.",
      "Repérer les limites : erreurs plausibles, biais, confidentialité.",
      "Identifier de premiers cas d'usage utiles dans son activité.",
      "Adopter des réflexes de vérification et de prudence.",
    ],
    programme: [
      mod("De quoi parle-t-on ?", [
        "IA générative, modèles de langage, assistants : les mots clés.",
        "Ce que la technologie permet aujourd'hui, concrètement.",
        "Exemples de productions : texte, synthèse, idéation, images.",
      ]),
      mod("Forces et limites", [
        "Pourquoi une réponse peut être fausse tout en paraissant crédible.",
        "Biais, sources, fraîcheur de l'information.",
        "L'humain reste responsable de la validation.",
      ]),
      mod("Cadrer un usage responsable", [
        "Rester maître de ses données : ce que l'on saisit ou non.",
        "Premiers cas d'usage à faible risque dans son métier.",
        "Règles simples pour un usage cadré au quotidien.",
      ]),
    ],
    pointsForts: [
      "Une mise au clair en une demi-journée, accessible à tous.",
      "Insiste sur l'usage utile, vérifié et respectueux des données.",
      "Repart avec une première liste de cas d'usage pour son équipe.",
    ],
    tags: ["ia générative", "découverte", "sensibilisation", "débutant"],
  },
  {
    ...base,
    slug: "prompting-fondamentaux",
    titre: "Prompting : les fondamentaux du dialogue avec l'IA",
    resume:
      "Apprendre à formuler des demandes claires pour obtenir des réponses utiles et fiables d'un assistant IA.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Tout public", "utilisateurs d'assistants IA", "équipes métier"],
    prerequis: ["Avoir accès à un assistant IA (ChatGPT, Copilot ou équivalent)."],
    objectifs: [
      "Comprendre ce qui fait la qualité d'une demande (prompt).",
      "Structurer une consigne : contexte, objectif, format attendu.",
      "Itérer et reformuler pour affiner une réponse.",
      "Vérifier et corriger ce que produit l'assistant.",
      "Constituer sa propre bibliothèque de prompts réutilisables.",
    ],
    programme: [
      mod("Bien formuler sa demande", [
        "Les ingrédients d'un prompt efficace : rôle, contexte, objectif.",
        "Préciser le format, le ton et le niveau de détail attendus.",
        "Les erreurs de formulation les plus fréquentes.",
      ]),
      mod("Dialoguer et itérer", [
        "Affiner une réponse par reformulation successive.",
        "Donner des exemples pour guider l'assistant.",
        "Découper une tâche complexe en étapes.",
      ]),
      mod("Vérifier et capitaliser", [
        "Relire avec esprit critique : repérer erreurs et approximations.",
        "Ne pas divulguer d'informations sensibles.",
        "Construire et organiser sa bibliothèque de prompts.",
      ]),
    ],
    pointsForts: [
      "Beaucoup de pratique sur des cas professionnels réels.",
      "Une méthode simple et reproductible pour écrire ses prompts.",
      "Réflexe de vérification intégré dès le départ.",
    ],
    tags: ["prompting", "prompt", "fondamentaux", "débutant"],
  },
  {
    ...base,
    slug: "prompting-techniques-avancees",
    titre: "Prompting : techniques avancées",
    resume:
      "Aller plus loin dans la conception de prompts : raisonnement guidé, modèles réutilisables et workflows structurés.",
    niveau: "Avancé",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Utilisateurs réguliers d'assistants IA", "référents IA", "équipes métier avancées"],
    prerequis: ["Pratiquer déjà un assistant IA au quotidien ou avoir suivi « Prompting : les fondamentaux »."],
    objectifs: [
      "Maîtriser des techniques de prompting structuré.",
      "Guider le raisonnement de l'assistant par étapes.",
      "Concevoir des modèles de prompts paramétrables.",
      "Enchaîner des prompts pour des tâches complexes.",
      "Évaluer et fiabiliser la qualité des réponses.",
    ],
    programme: [
      mod("Structurer le raisonnement", [
        "Demander un raisonnement par étapes et le vérifier.",
        "Fournir des exemples pour cadrer le résultat.",
        "Donner un rôle, des contraintes et des critères de réussite.",
      ]),
      mod("Modèles et réutilisation", [
        "Concevoir des modèles de prompts paramétrables.",
        "Gabarits par type de tâche (synthèse, analyse, rédaction).",
        "Partager et documenter ses modèles en équipe.",
      ]),
      mod("Workflows et fiabilité", [
        "Enchaîner plusieurs prompts pour une tâche complexe.",
        "Croiser les réponses et détecter les incohérences.",
        "Garder un humain dans la boucle de validation.",
      ]),
    ],
    pointsForts: [
      "Des techniques concrètes, testées sur vos propres cas.",
      "Des modèles de prompts directement réutilisables.",
      "Approche orientée fiabilité et esprit critique.",
    ],
    tags: ["prompting", "avancé", "techniques", "workflow"],
  },
  {
    ...base,
    slug: "chatgpt-quotidien",
    titre: "ChatGPT au quotidien professionnel",
    resume:
      "Gagner en efficacité sur ses tâches courantes avec ChatGPT, en gardant la maîtrise de ses contenus et de ses données.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Tout public", "assistants", "équipes métier", "indépendants"],
    prerequis: ["Disposer d'un accès à ChatGPT."],
    objectifs: [
      "Prendre en main l'interface et ses principales fonctions.",
      "Rédiger, synthétiser et reformuler des documents professionnels.",
      "Préparer réunions, courriers et comptes rendus.",
      "Vérifier les réponses et éviter les pièges courants.",
      "Adopter un usage respectueux de la confidentialité.",
    ],
    programme: [
      mod("Prendre en main ChatGPT", [
        "Interface, historique et bonnes pratiques de base.",
        "Écrire une première demande efficace.",
        "Ce que l'on peut saisir, et ce que l'on garde confidentiel.",
      ]),
      mod("Écrire et synthétiser", [
        "Rédiger courriels, notes et courriers.",
        "Résumer un document long ou une réunion.",
        "Reformuler, traduire et adapter le ton.",
      ]),
      mod("Organiser et préparer", [
        "Préparer un ordre du jour ou un compte rendu.",
        "Structurer des idées et un plan.",
        "Créer des listes de contrôle et des modèles.",
      ]),
      mod("Usage maîtrisé", [
        "Relire et corriger : l'IA se trompe parfois.",
        "Protéger les données sensibles de l'organisation.",
        "Se constituer des modèles de prompts utiles.",
      ]),
    ],
    pointsForts: [
      "Des gains de temps concrets sur les tâches de tous les jours.",
      "Nombreux exemples transposables immédiatement.",
      "Attention constante à la vérification et à la confidentialité.",
    ],
    tags: ["chatgpt", "productivité", "bureautique", "débutant"],
  },
  {
    ...base,
    slug: "ia-copilot-microsoft-365",
    titre: "Microsoft Copilot : usages dans Microsoft 365",
    resume:
      "Utiliser Copilot dans Word, Excel, PowerPoint, Outlook et Teams pour accélérer ses tâches sans perdre la maîtrise.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Utilisateurs de Microsoft 365", "équipes métier", "assistants"],
    prerequis: [
      "Utiliser régulièrement Microsoft 365.",
      "Disposer d'une licence Copilot active dans son organisation.",
    ],
    objectifs: [
      "Comprendre le fonctionnement de Copilot dans Microsoft 365.",
      "Rédiger et résumer dans Word et Outlook.",
      "Analyser et mettre en forme des données dans Excel.",
      "Préparer des présentations dans PowerPoint.",
      "Synthétiser réunions et échanges dans Teams.",
    ],
    programme: [
      mod("Comprendre Copilot", [
        "Où Copilot intervient dans Microsoft 365.",
        "Le rôle du contexte (fichiers, messages, calendrier).",
        "Confidentialité et périmètre des données de l'organisation.",
      ]),
      mod("Copilot pour écrire et communiquer", [
        "Rédiger et retravailler un document dans Word.",
        "Trier, résumer et répondre dans Outlook.",
        "Résumer une réunion et dégager les décisions dans Teams.",
      ]),
      mod("Copilot pour les données et les présentations", [
        "Explorer et mettre en forme des données dans Excel.",
        "Construire une première trame de présentation dans PowerPoint.",
        "Limites à connaître et vérifications nécessaires.",
      ]),
    ],
    pointsForts: [
      "Couvre les applications Microsoft 365 les plus utilisées.",
      "Cas pratiques proches du travail réel des participants.",
      "Rappelle en continu la nécessité de relire et valider.",
    ],
    tags: ["copilot", "microsoft 365", "productivité", "intermédiaire"],
  },
  {
    ...base,
    slug: "ia-bureautique",
    titre: "IA & bureautique : gagner du temps sur Word, Excel, PowerPoint",
    resume:
      "Intégrer l'IA dans ses outils bureautiques pour rédiger, calculer et présenter plus vite, quel que soit l'assistant utilisé.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Utilisateurs de la bureautique", "assistants", "équipes administratives"],
    prerequis: ["Savoir utiliser Word, Excel et PowerPoint au niveau courant."],
    objectifs: [
      "Identifier les tâches bureautiques où l'IA fait gagner du temps.",
      "Rédiger et corriger des documents plus rapidement.",
      "Préparer formules, mises en forme et analyses simples dans un tableur.",
      "Accélérer la création de supports de présentation.",
      "Vérifier systématiquement les résultats produits.",
    ],
    programme: [
      mod("IA et traitement de texte", [
        "Rédiger, reformuler et corriger un document.",
        "Structurer un rapport ou une note.",
        "Adapter le ton et le niveau de détail.",
      ]),
      mod("IA et tableur", [
        "Expliquer et proposer des formules.",
        "Préparer un tableau et une analyse simple.",
        "Vérifier les calculs : l'IA peut se tromper.",
      ]),
      mod("IA et présentation", [
        "Construire la trame d'un support.",
        "Synthétiser un contenu en points clés.",
        "Soigner la cohérence et la lisibilité.",
      ]),
    ],
    pointsForts: [
      "Applicable avec l'assistant déjà disponible dans l'organisation.",
      "Des cas concrets sur les trois outils phares.",
      "Insiste sur la relecture et la vérification des résultats.",
    ],
    tags: ["bureautique", "word", "excel", "powerpoint", "productivité"],
  },
  {
    ...base,
    slug: "ia-power-platform",
    titre: "IA & Power Platform : l'IA dans les applications et les flux",
    resume:
      "Exploiter les fonctions d'IA de la Power Platform pour enrichir applications et automatisations, de façon cadrée.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Makers Power Platform", "chefs de projet digital", "développeurs citoyens"],
    prerequis: ["Connaître les bases de Power Apps ou Power Automate."],
    objectifs: [
      "Situer les capacités d'IA disponibles dans la Power Platform.",
      "Intégrer des traitements d'IA dans un flux Power Automate.",
      "Enrichir une application avec des fonctions intelligentes.",
      "Comprendre les enjeux de coûts, de données et de gouvernance.",
      "Cadrer un usage fiable et supervisé.",
    ],
    programme: [
      mod("Panorama de l'IA dans la plateforme", [
        "Où se trouvent les fonctions d'IA (flux, applications, agents).",
        "Cas d'usage réalistes et valeur apportée.",
        "Données mobilisées et points de vigilance.",
      ]),
      mod("IA dans les flux et les applications", [
        "Ajouter un traitement d'IA dans un flux Power Automate.",
        "Enrichir une application avec une fonction intelligente.",
        "Traiter texte et documents : extraction et synthèse.",
      ]),
      mod("Cadrage et gouvernance", [
        "Coûts, quotas et licences : les ordres de grandeur.",
        "Confidentialité et périmètre des données.",
        "Supervision, tests et maintien de l'humain dans la boucle.",
      ]),
    ],
    pointsForts: [
      "Fait le lien entre IA et outils low-code déjà en place.",
      "Ateliers sur des flux et applications concrets.",
      "Vision claire des coûts et de la gouvernance.",
    ],
    tags: ["power platform", "power automate", "ia", "intermédiaire"],
  },
  {
    ...base,
    slug: "ia-marketing-contenu",
    titre: "IA pour le marketing et la création de contenu",
    resume:
      "Utiliser l'IA pour accélérer idéation, rédaction et déclinaison de contenus marketing, dans le respect de la marque et des droits.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Équipes marketing", "communication", "community managers", "indépendants"],
    prerequis: ["Pratiquer la production de contenus. Un premier usage de l'IA est un plus."],
    objectifs: [
      "Mobiliser l'IA pour l'idéation et la recherche d'angles.",
      "Rédiger et décliner des contenus sur plusieurs canaux.",
      "Maintenir une cohérence de ton et de marque.",
      "Respecter droits, sources et transparence.",
      "Garder la relecture humaine au centre du processus.",
    ],
    programme: [
      mod("Idéation et cadrage éditorial", [
        "Explorer des angles, titres et accroches.",
        "Définir un brief et une charte de ton pour l'IA.",
        "Adapter le message à une cible.",
      ]),
      mod("Produire et décliner", [
        "Rédiger articles, posts et newsletters.",
        "Décliner un même message par canal.",
        "Reformuler, traduire et résumer.",
      ]),
      mod("Qualité, marque et responsabilité", [
        "Garder une voix de marque cohérente.",
        "Vérifier faits, sources et droits d'usage.",
        "Transparence et relecture humaine systématique.",
      ]),
    ],
    pointsForts: [
      "Orientée production réelle sur vos contenus.",
      "Préserve la cohérence de marque et l'esprit critique.",
      "Aborde clairement droits, sources et transparence.",
    ],
    tags: ["marketing", "contenu", "communication", "intermédiaire"],
  },
  {
    ...base,
    slug: "ia-rh-recrutement",
    titre: "IA pour les RH et le recrutement",
    resume:
      "Employer l'IA sur les tâches RH et de recrutement en connaissant ses apports, ses limites et le cadre juridique applicable.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Équipes RH", "recruteurs", "responsables formation", "managers"],
    prerequis: ["Exercer une fonction RH ou de recrutement."],
    objectifs: [
      "Repérer les tâches RH où l'IA apporte un vrai gain.",
      "Rédiger offres, trames d'entretien et communications RH.",
      "Comprendre les risques de biais et de discrimination.",
      "Situer le cadre RGPD et les décisions sur les personnes.",
      "Définir des règles d'usage responsables.",
    ],
    programme: [
      mod("Usages RH utiles", [
        "Rédiger offres d'emploi et fiches de poste.",
        "Préparer trames d'entretien et questions.",
        "Synthétiser et structurer des informations RH.",
      ]),
      mod("Recrutement : apports et vigilances", [
        "Aide à la rédaction et à l'organisation, non à la décision.",
        "Risques de biais et de discrimination à anticiper.",
        "Pourquoi la décision reste humaine et justifiée.",
      ]),
      mod("Cadre et responsabilité", [
        "Données personnelles et RGPD côté RH.",
        "Transparence vis-à-vis des candidats et salariés.",
        "Règles d'usage internes à poser.",
      ]),
    ],
    pointsForts: [
      "Centrée sur des usages RH réalistes et prudents.",
      "Traite explicitement biais, discrimination et RGPD.",
      "Rappelle que la décision sur une personne reste humaine.",
    ],
    tags: ["rh", "recrutement", "rgpd", "éthique", "intermédiaire"],
  },
  {
    ...base,
    slug: "ia-images-generation",
    titre: "IA & images : génération et retouche assistée",
    resume:
      "Produire et retoucher des visuels avec l'IA pour ses besoins professionnels, en respectant droits et transparence.",
    niveau: "Débutant",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Communication", "marketing", "formateurs", "indépendants"],
    prerequis: ["Aucun prérequis technique. Un usage courant d'un ordinateur suffit."],
    objectifs: [
      "Comprendre le fonctionnement de la génération d'images.",
      "Décrire un visuel pour obtenir un résultat exploitable.",
      "Retoucher et adapter une image existante.",
      "Connaître les limites et les écueils fréquents.",
      "Respecter droits, mentions et transparence sur l'usage de l'IA.",
    ],
    programme: [
      mod("Comprendre la génération d'images", [
        "Principes et vocabulaire de base.",
        "Ce que les outils savent bien faire, et moins bien.",
        "Formats, résolutions et usages réalistes.",
      ]),
      mod("Produire et retoucher", [
        "Décrire un visuel pour cadrer le résultat.",
        "Itérer pour affiner style et composition.",
        "Retouches simples et adaptations d'une image.",
      ]),
      mod("Droits et responsabilité", [
        "Droits d'usage, marques et personnes représentées.",
        "Transparence sur le recours à l'IA.",
        "Vérifier avant toute diffusion.",
      ]),
    ],
    pointsForts: [
      "Beaucoup de pratique pour des visuels réellement utilisables.",
      "Aborde clairement droits et transparence.",
      "Accessible sans compétence en infographie.",
    ],
    tags: ["images", "génération", "retouche", "création", "débutant"],
  },
  {
    ...base,
    slug: "ia-panorama-assistants",
    titre: "Panorama des assistants IA : ChatGPT, Copilot, Gemini, Claude",
    resume:
      "Comparer les principaux assistants IA pour choisir le bon outil selon le besoin et le contexte de l'organisation.",
    niveau: "Tous niveaux",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Tout public", "référents IA", "managers", "équipes métier"],
    prerequis: ["Aucun prérequis technique."],
    objectifs: [
      "Situer les principaux assistants IA du marché.",
      "Comprendre leurs points communs et différences d'usage.",
      "Choisir un outil selon le besoin et l'environnement de travail.",
      "Repérer les critères de sécurité et de confidentialité.",
      "Éviter les erreurs de choix et d'usage fréquentes.",
    ],
    programme: [
      mod("Qui est qui ?", [
        "Présentation de ChatGPT, Copilot, Gemini et Claude.",
        "Logiques d'intégration (web, suite bureautique, écosystème).",
        "Points communs et différences perçues à l'usage.",
      ]),
      mod("Choisir selon le besoin", [
        "Relier un type de tâche à un outil adapté.",
        "Intégration à l'environnement de travail existant.",
        "Critères de confidentialité et de sécurité.",
      ]),
      mod("Bien démarrer", [
        "Premiers réflexes communs à tous les assistants.",
        "Limites partagées : vérification et confidentialité.",
        "Construire un usage cadré dans l'organisation.",
      ]),
    ],
    pointsForts: [
      "Une vue comparée et neutre en une demi-journée.",
      "Aide concrète au choix selon le contexte.",
      "Factuelle : sans classement ni promesse exagérée.",
    ],
    tags: ["panorama", "assistants", "comparatif", "tous niveaux"],
  },
  {
    ...base,
    slug: "ia-donnees-entreprise-rag",
    titre: "IA & données d'entreprise : sensibilisation RAG et confidentialité",
    resume:
      "Comprendre comment connecter l'IA aux données de l'organisation et quels réflexes de confidentialité adopter.",
    niveau: "Intermédiaire",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Référents IA", "chefs de projet", "équipes SI", "responsables métier"],
    prerequis: ["Un usage régulier des assistants IA. Des notions de SI sont un plus."],
    objectifs: [
      "Comprendre le principe du RAG (réponses fondées sur vos documents).",
      "Distinguer usage grand public et usage sur données d'entreprise.",
      "Identifier les enjeux de confidentialité et d'accès.",
      "Repérer les limites et risques (sources, fuites, erreurs).",
      "Poser des règles de confidentialité et de supervision.",
    ],
    programme: [
      mod("Relier l'IA aux données", [
        "Le principe du RAG expliqué simplement.",
        "Pourquoi fonder les réponses sur ses propres documents.",
        "Exemples d'usages internes réalistes.",
      ]),
      mod("Confidentialité et accès", [
        "Rester maître de ses données : ce qui sort, ce qui reste.",
        "Droits d'accès et cloisonnement de l'information.",
        "Points de vigilance sur les outils grand public.",
      ]),
      mod("Limites et supervision", [
        "Sources, citations et vérification des réponses.",
        "Risques de fuite et d'erreur à anticiper.",
        "Gouvernance, traçabilité et rôle de l'humain.",
      ]),
    ],
    pointsForts: [
      "Démythifie le RAG sans entrer dans le code.",
      "Centrée sur la confidentialité et la maîtrise des données.",
      "Prudente : met en avant les limites et la supervision.",
    ],
    tags: ["rag", "données", "confidentialité", "sécurité", "intermédiaire"],
  },
  {
    ...base,
    slug: "ia-cadre-juridique-ethique",
    titre: "Cadre juridique et éthique de l'IA : RGPD et AI Act",
    resume:
      "Connaître les grands repères juridiques et éthiques pour utiliser l'IA de façon conforme et responsable.",
    niveau: "Tous niveaux",
    dureeHeures: 7,
    dureeLabel: "1 jour (7 h)",
    publics: ["Managers", "RH", "juristes et DPO", "référents conformité", "chefs de projet"],
    prerequis: ["Aucun prérequis technique. Une pratique de l'IA aide à contextualiser."],
    objectifs: [
      "Situer le RGPD face aux usages de l'IA.",
      "Comprendre la logique du règlement européen (AI Act) par niveaux de risque.",
      "Identifier les obligations de transparence et d'information.",
      "Repérer les enjeux éthiques : biais, explicabilité, responsabilité.",
      "Poser des règles d'usage internes responsables.",
    ],
    programme: [
      mod("RGPD et IA", [
        "Données personnelles mobilisées par les outils d'IA.",
        "Bases légales, information et droits des personnes.",
        "Vigilances sur les outils grand public.",
      ]),
      mod("Le règlement européen (AI Act)", [
        "Logique par niveaux de risque et ce qu'elle implique.",
        "Obligations de transparence et d'information.",
        "Ce que les organisations peuvent anticiper.",
      ]),
      mod("Éthique et usage responsable", [
        "Biais, discrimination et explicabilité.",
        "Responsabilité : la décision reste humaine.",
        "Élaborer une charte d'usage de l'IA.",
      ]),
    ],
    pointsForts: [
      "Des repères clairs sur un sujet en évolution.",
      "Factuelle et prudente, sans conseil juridique individualisé.",
      "Débouche sur une trame de charte d'usage interne.",
    ],
    tags: ["juridique", "éthique", "rgpd", "ai act", "conformité"],
  },
  {
    ...base,
    slug: "ia-managers-decideurs",
    titre: "IA pour managers et décideurs : piloter l'adoption",
    resume:
      "Donner aux managers les clés pour cadrer, prioriser et accompagner l'adoption de l'IA dans leurs équipes.",
    niveau: "Tous niveaux",
    dureeHeures: 3.5,
    dureeLabel: "Demi-journée (3h30)",
    publics: ["Managers", "dirigeants", "responsables métier", "chefs de projet"],
    prerequis: ["Aucun prérequis technique."],
    objectifs: [
      "Comprendre ce que l'IA change concrètement pour une équipe.",
      "Identifier et prioriser les cas d'usage à valeur.",
      "Anticiper les risques : données, conformité, acceptation.",
      "Poser un cadre d'usage et accompagner la montée en compétences.",
      "Définir un premier plan d'adoption réaliste.",
    ],
    programme: [
      mod("Ce que l'IA change pour l'équipe", [
        "Apports réalistes et attentes à tempérer.",
        "Impacts sur les tâches et les compétences.",
        "Facteurs d'acceptation et de résistance.",
      ]),
      mod("Prioriser et cadrer", [
        "Repérer les cas d'usage utiles et à faible risque.",
        "Grille effort / impact pour prioriser.",
        "Poser des règles d'usage et de confidentialité.",
      ]),
      mod("Accompagner l'adoption", [
        "Monter en compétences sans laisser personne de côté.",
        "Mesurer et ajuster dans la durée.",
        "Ébauche d'un plan d'adoption.",
      ]),
    ],
    pointsForts: [
      "Pensée pour décider et piloter, pas pour coder.",
      "Repart avec une grille de priorisation et un plan d'action.",
      "Insiste sur un déploiement cadré et responsable.",
    ],
    tags: ["management", "décideurs", "adoption", "stratégie", "tous niveaux"],
  },
  {
    ...base,
    slug: "ia-parcours-processus-metier",
    titre: "Parcours : intégrer l'IA générative dans ses processus métier",
    resume:
      "De l'identification des cas d'usage à leur mise en œuvre cadrée : un parcours complet pour ancrer l'IA dans ses processus.",
    niveau: "Intermédiaire",
    dureeHeures: 14,
    dureeLabel: "2 jours (14 h)",
    publics: ["Référents IA", "chefs de projet", "équipes métier", "responsables de service"],
    prerequis: [
      "Avoir une pratique de base d'un assistant IA.",
      "Connaître les processus de son service.",
    ],
    objectifs: [
      "Cartographier les tâches d'un processus et repérer les leviers d'IA.",
      "Prioriser les cas d'usage selon la valeur et le risque.",
      "Construire des prompts et des modèles adaptés aux tâches.",
      "Cadrer confidentialité, vérification et supervision humaine.",
      "Formaliser un plan d'intégration et de suivi.",
    ],
    programme: [
      mod("Cartographier et prioriser", [
        "Décomposer un processus en tâches.",
        "Repérer les tâches où l'IA apporte de la valeur.",
        "Prioriser selon l'effort, l'impact et le risque.",
      ]),
      mod("Concevoir les usages", [
        "Construire prompts et modèles par tâche.",
        "Enchaîner les étapes pour un cas complet.",
        "Tester sur des exemples réels du service.",
      ]),
      mod("Cadrer et sécuriser", [
        "Rester maître des données et respecter la confidentialité.",
        "Points de vérification et validation humaine.",
        "Règles d'usage et traçabilité.",
      ]),
      mod("Déployer et suivre", [
        "Formaliser un plan d'intégration.",
        "Accompagner les utilisateurs et documenter.",
        "Mesurer, ajuster et faire évoluer les usages.",
      ]),
    ],
    pointsForts: [
      "Un parcours de bout en bout appliqué à vos processus.",
      "La méthode REPÈRES : usages cadrés, vérifiés et responsables.",
      "Repart avec un plan d'intégration concret.",
    ],
    tags: ["parcours", "processus", "ia générative", "projet", "intermédiaire"],
  },
];
