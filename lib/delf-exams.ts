import { evaluateSpeakingResponse } from "./speaking-evaluator";
import type { CefrLevel, DelfScores } from "./types";

export interface DelfMcqQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  points: number;
  explanation: string;
}

export interface DelfListeningDoc {
  id: string;
  title: string;
  context: string;
  transcriptFr: string;
  questions: DelfMcqQuestion[];
}

export interface DelfReadingDoc {
  id: string;
  title: string;
  sourceLabel: string;
  passageFr: string;
  questions: DelfMcqQuestion[];
}

export interface DelfWritingTask {
  title: string;
  promptFr: string;
  promptEn: string;
  minWords: number;
  targetWords: string;
  keyChecklist: string[];
}

export interface DelfSpeakingTask {
  promptId: string;
  title: string;
  promptFr: string;
  promptEn: string;
  targetExpressions: string[];
}

export interface DelfExamPaper {
  id: string;
  title: string;
  level: CefrLevel;
  formatLabel: string;
  estimatedMinutes: number;
  listening: DelfListeningDoc[];
  reading: DelfReadingDoc[];
  writing: DelfWritingTask;
  speaking: DelfSpeakingTask;
}

export const DELF_EXAM_PAPERS: DelfExamPaper[] = [
  {
    id: "delf-b1-new-1",
    title: "DELF B1 — Sujet Complet (Nouveau Format #1)",
    level: "B1",
    formatLabel: "New Format · 4 Sections · 100 pts",
    estimatedMinutes: 35,
    listening: [
      {
        id: "b1-l1",
        title: "Document 1 — Chronique radio : Les bibliothèques de quartier",
        context: "Écoutez cette chronique diffusée sur une radio culturelle francophone.",
        transcriptFr:
          "Bonjour à tous. Cette semaine, la ville de Lyon inaugure de nouveaux horaires pour ses bibliothèques de quartier. Désormais, elles resteront ouvertes jusqu'à vingt-et-une heures du mardi au vendredi, et même le dimanche après-midi. Selon la directrice du réseau, cette décision répond à une forte demande des étudiants et des jeunes actifs qui ne pouvaient pas venir en journée. En plus du prêt de livres, des ateliers de conversation en langues étrangères gratuits seront proposés chaque jeudi soir sans inscription préalable.",
        questions: [
          {
            id: "b1-l1-q1",
            prompt: "Quel changement principal la ville de Lyon met-elle en place ?",
            options: [
              "L'élargissement des horaires d'ouverture des bibliothèques",
              "La fermeture des bibliothèques le dimanche",
              "La création d'un abonnement payant pour les étudiants",
              "Le remplacement des livres papier par des tablettes",
            ],
            correctIndex: 0,
            points: 4,
            explanation:
              "Les bibliothèques restent désormais ouvertes jusqu'à 21h du mardi au vendredi et le dimanche après-midi.",
          },
          {
            id: "b1-l1-q2",
            prompt: "À qui cette mesure répond-elle principalement ?",
            options: [
              "Aux étudiants et jeunes actifs occupés en journée",
              "Uniquement aux enfants des écoles primaires",
              "Aux touristes de passage à Lyon",
              "Aux libraires indépendants du centre-ville",
            ],
            correctIndex: 0,
            points: 4,
            explanation:
              "La directrice précise que cela répond à la demande des étudiants et des jeunes actifs.",
          },
          {
            id: "b1-l1-q3",
            prompt: "Que propose la bibliothèque chaque jeudi soir ?",
            options: [
              "Des ateliers gratuits de conversation en langues étrangères sans inscription",
              "Des cours de cinéma payants sur réservation",
              "Une vente de livres d'occasion",
              "Des conférences uniquement en ligne",
            ],
            correctIndex: 0,
            points: 4.5,
            explanation:
              "Des ateliers de conversation en langues étrangères gratuits et sans inscription préalable ont lieu chaque jeudi soir.",
          },
        ],
      },
      {
        id: "b1-l2",
        title: "Document 2 — Entretien : Voyager en train de nuit en Europe",
        context: "Écoutez cet entretien avec Camille, journaliste spécialiste de mobilité durable.",
        transcriptFr:
          "Depuis trois ans, le train de nuit connaît un véritable retour en grâce en Europe. Bien que le billet puisse parfois coûter un peu plus cher qu'un vol à bas prix, de nombreux voyageurs préfèrent cette option pour réduire leur empreinte carbone et arriver directement en centre-ville dès le matin. Toutefois, Camille souligne que le principal obstacle reste le manque de wagons modernes et la difficulté de réserver un trajet combinant plusieurs pays sur un seul site.",
        questions: [
          {
            id: "b1-l2-q1",
            prompt: "Pourquoi beaucoup de voyageurs choisissent-ils le train de nuit malgré son prix ?",
            options: [
              "Pour réduire leur empreinte carbone et arriver directement au centre-ville",
              "Parce qu'il est toujours deux fois moins cher que l'avion",
              "Parce que les trajets durent moins d'une heure",
              "Parce qu'il n'y a jamais besoin de réserver",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "L'entretien cite la réduction de l'empreinte carbone et l'arrivée directe au centre-ville le matin.",
          },
          {
            id: "b1-l2-q2",
            prompt: "Quel obstacle majeur Camille mentionne-t-elle ?",
            options: [
              "Le manque de wagons modernes et la réservation complexe entre plusieurs pays",
              "Le refus des gares d'accueillir des trains la nuit",
              "Le bruit excessif dans les centres-villes",
              "L'absence totale de demande chez les jeunes",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Elle souligne le manque de wagons modernes et la difficulté de réserver un trajet multi-pays sur un seul site.",
          },
        ],
      },
    ],
    reading: [
      {
        id: "b1-r1",
        title: "Texte 1 — La semaine de quatre jours à l'essai",
        sourceLabel: "Article de presse · Société (DELF B1)",
        passageFr:
          "Depuis un an, une trentaine d'entreprises françaises testent la semaine de quatre jours sans baisse de salaire. L'objectif n'est pas de travailler moins efficacement, mais de supprimer les réunions inutiles afin de concentrer l'effort sur les tâches essentielles. Dans la majorité des sociétés participantes, les salariés déclarent être moins fatigués et plus motivés. Cependant, certains responsables estiment que ce rythme convient difficilement aux métiers nécessitant une présence continue auprès du public, comme la santé ou le commerce de proximité.",
        questions: [
          {
            id: "b1-r1-q1",
            prompt: "Comment les entreprises testant la semaine de quatre jours maintiennent-elles leur productivité ?",
            options: [
              "En supprimant les réunions inutiles pour se concentrer sur l'essentiel",
              "En réduisant les salaires de vingt pour cent",
              "En obligeant les salariés à travailler le week-end",
              "En embauchant uniquement des stagiaires",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Le texte indique que l'objectif est de supprimer les réunions inutiles afin de concentrer l'effort sur les tâches essentielles.",
          },
          {
            id: "b1-r1-q2",
            prompt: "Quelle limite est relevée par certains responsables ?",
            options: [
              "Ce modèle s'adapte mal aux métiers demandant une présence continue auprès du public",
              "Les salariés refusent d'avoir un jour libre supplémentaire",
              "La loi interdit totalement cette organisation en France",
              "Les clients préfèrent que les magasins soient fermés trois jours",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Les secteurs comme la santé ou le commerce de proximité nécessitent une présence continue auprès du public.",
          },
        ],
      },
      {
        id: "b1-r2",
        title: "Texte 2 — Réparer plutôt que jeter : le succès des Repair Cafés",
        sourceLabel: "Chronique · Écologie quotidienne (DELF B1)",
        passageFr:
          "Dans plus de deux cents communes, des ateliers appelés « Repair Cafés » accueillent gratuitement les habitants qui souhaitent réparer un grille-pain, un vélo ou un ordinateur portable. Encadrés par des bénévoles passionnés, les visiteurs n'abandonnent pas simplement leur appareil : ils apprennent les gestes de base pour diagnostiquer la panne eux-mêmes. Au-delà de l'économie financière et de la réduction des déchets, ces rencontres créent un précieux lien intergénérationnel dans les quartiers.",
        questions: [
          {
            id: "b1-r2-q1",
            prompt: "Quelle est la particularité du fonctionnement d'un Repair Café ?",
            options: [
              "Les visiteurs apprennent à réparer leur objet avec l'aide de bénévoles",
              "On laisse son appareil et on paie une facture une semaine plus tard",
              "On échange son vieil appareil contre un modèle neuf en magasin",
              "L'atelier est réservé aux ingénieurs professionnels",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Les visiteurs n'abandonnent pas simplement leur appareil : ils apprennent à diagnostiquer et réparer avec les bénévoles.",
          },
          {
            id: "b1-r2-q2",
            prompt: "Quel bénéfice social le texte mentionne-t-il en plus de l'aspect écologique ?",
            options: [
              "La création d'un lien intergénérationnel dans les quartiers",
              "L'augmentation des ventes dans les centres commerciaux",
              "La construction de nouvelles usines locales",
              "La diminution des impôts municipaux",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Le texte conclut que ces rencontres créent un précieux lien intergénérationnel dans les quartiers.",
          },
        ],
      },
    ],
    writing: {
      title: "Production écrite — Essai argumenté (DELF B1)",
      promptFr:
        "Votre ville souhaite remplacer plusieurs parkings du centre-ville par des jardins partagés et des pistes cyclables. Vous écrivez sur le forum citoyen de la mairie pour donner votre avis, expliquer les avantages et les limites de ce projet, et proposer une solution équilibrée. (120 à 180 mots recommandés)",
      promptEn:
        "Your city plans to replace downtown parking lots with community gardens and bike lanes. Write a structured forum response weighing pros/cons and proposing a balanced solution.",
      minWords: 60,
      targetWords: "120–180 mots",
      keyChecklist: [
        "Prendre position clairement (À mon avis / Selon moi)",
        "Utiliser au moins 2 connecteurs logiques (D'une part, Cependant, En effet, En conclusion)",
        "Intégrer un exemple concret et une proposition équilibrée",
      ],
    },
    speaking: {
      promptId: "delf-b1-remote-work",
      title: "Production orale — Point de vue argumenté (DELF B1)",
      promptFr:
        "Selon vous, le travail à distance améliore-t-il vraiment l'équilibre entre vie professionnelle et vie personnelle ? Présentez votre opinion avec des exemples précis.",
      promptEn:
        "Does remote work genuinely improve work-life balance? Give your opinion with concrete examples (speak via mic or write your oral script).",
      targetExpressions: ["À mon avis", "D'une part... d'autre part", "Cependant", "Il faut que"],
    },
  },
  {
    id: "delf-b2-new-1",
    title: "DELF B2 — Sujet Complet (Nouveau Format #1)",
    level: "B2",
    formatLabel: "New Format · 4 Sections · 100 pts",
    estimatedMinutes: 40,
    listening: [
      {
        id: "b2-l1",
        title: "Document 1 — Débat radio : L'intelligence artificielle dans la création artistique",
        context: "Écoutez cet extrait d'une émission de débat culturel sur France Culture.",
        transcriptFr:
          "Lors du débat d'aujourd'hui, l'écrivaine Nadia Benali a nuancé les craintes entourant l'intelligence artificielle dans l'édition. Certes, reconnaît-elle, les outils génératifs bouleversent certains métiers techniques comme la mise en page ou la traduction rapide. Néanmoins, elle soutient que la littérature exige une expérience vécue, une subjectivité et une prise de risque stylistique qu'aucun algorithme statistique ne saurait véritablement incarner. Elle appelle toutefois les éditeurs à une transparence totale sur l'origine humaine des œuvres publiées.",
        questions: [
          {
            id: "b2-l1-q1",
            prompt: "Quelle est la position nuancée de Nadia Benali face à l'IA ?",
            options: [
              "L'IA transforme certains métiers techniques mais ne peut remplacer la subjectivité littéraire",
              "L'IA va faire disparaître tous les écrivains d'ici deux ans",
              "L'IA n'a aucun impact sur le secteur de l'édition",
              "Il faudrait interdire tout outil informatique dans les maisons d'édition",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Elle concède l'impact sur les métiers techniques tout en défendant l'irremplaçable subjectivité humaine en littérature.",
          },
          {
            id: "b2-l1-q2",
            prompt: "Que réclame-t-elle aux maisons d'édition ?",
            options: [
              "Une transparence totale sur l'origine humaine des œuvres publiées",
              "La suppression des droits d'auteur classiques",
              "L'augmentation du prix des romans imprimés",
              "La fermeture des librairies numériques",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Elle demande aux éditeurs une transparence totale sur l'origine humaine des œuvres.",
          },
        ],
      },
      {
        id: "b2-l2",
        title: "Document 2 — Chronique économique : Le droit à la déconnexion",
        context: "Écoutez cette chronique consacrée aux nouvelles pratiques managériales.",
        transcriptFr:
          "Bien que le droit à la déconnexion soit inscrit dans le code du travail français depuis 2017, une enquête récente révèle que près d'un cadre sur deux consulte encore ses courriels professionnels pendant ses congés. Les sociologues expliquent ce paradoxe moins par une pression explicite de la hiérarchie que par une culture implicite de l'urgence permanente. Pour y remédier, plusieurs groupes expérimentent désormais la mise en veille automatique des serveurs de messagerie après dix-neuf heures.",
        questions: [
          {
            id: "b2-l2-q1",
            prompt: "Comment les sociologues expliquent-ils que les cadres consultent leurs e-mails en vacances ?",
            options: [
              "Surtout par une culture implicite de l'urgence permanente",
              "Par l'absence totale de loi encadrant la déconnexion",
              "Parce que les employés n'ont plus accès au téléphone",
              "Parce que les congés payés ont été supprimés",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Les sociologues pointent moins une pression explicite qu'une culture implicite de l'urgence permanente.",
          },
          {
            id: "b2-l2-q2",
            prompt: "Quelle solution concrète certaines entreprises testent-elles ?",
            options: [
              "La mise en veille automatique des serveurs de messagerie après 19 heures",
              "L'obligation de répondre aux messages en moins de dix minutes",
              "Le remplacement des courriels par des lettres manuscrites",
              "La réduction des vacances d'été",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Elles expérimentent la mise en veille automatique des serveurs de messagerie après 19h.",
          },
        ],
      },
    ],
    reading: [
      {
        id: "b2-r1",
        title: "Texte 1 — Villes-éponges : repenser l'urbanisme face au climat",
        sourceLabel: "Éditorial · Urbanisme & Climat (DELF B2)",
        passageFr:
          "Longtemps, l'urbanisme moderne a privilégié le bitume et l'évacuation rapide des eaux de pluie vers les égouts. Or, face à la multiplication des épisodes caniculaires et des orages violents, ce modèle montre ses limites. Inspirées par le concept de « ville-éponge », plusieurs métropoles désimperméabilisent leurs places publiques, multiplient les sols perméables et réintroduisent des zones humides capables d'absorber les excès d'eau tout en rafraîchissant l'air ambiant. Si l'investissement initial paraît élevé, les économistes rappellent que le coût de l'inaction face aux inondations urbaines serait incomparablement plus lourd à moyen terme.",
        questions: [
          {
            id: "b2-r1-q1",
            prompt: "Quel principe définit la « ville-éponge » selon le texte ?",
            options: [
              "Rendre les sols perméables pour absorber l'eau de pluie et rafraîchir la ville",
              "Recouvrir entièrement les parcs de bitume étanche",
              "Déplacer toutes les habitations hors des zones urbaines",
              "Construire des murs anti-pluie autour des quartiers historiques",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "La ville-éponge désimperméabilise les sols et réintroduit des zones humides pour absorber l'eau et rafraîchir l'air.",
          },
          {
            id: "b2-r1-q2",
            prompt: "Quel argument économique est avancé pour justifier cet aménagement ?",
            options: [
              "Ne rien faire coûterait beaucoup plus cher à moyen terme à cause des inondations",
              "Ces travaux ne nécessitent aucun financement public",
              "Ils permettent d'augmenter immédiatement les taxes routières",
              "Ils suppriment tout besoin d'entretien municipal",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Les économistes rappellent que le coût de l'inaction face aux inondations serait incomparablement plus lourd.",
          },
        ],
      },
      {
        id: "b2-r2",
        title: "Texte 2 — L'attention, nouvelle ressource rare",
        sourceLabel: "Essai · Médias & Culture (DELF B2)",
        passageFr:
          "Jamais l'accès au savoir n'a été aussi immédiat, et pourtant jamais la concentration prolongée n'a semblé aussi fragile. Les notifications incessantes fragmentent notre temps de lecture en séquences de quelques secondes, favorisant le survol au détriment de l'analyse critique. Plutôt que de diaboliser la technologie, de nombreux pédagogues plaident pour une véritable « hygiène attentionnelle » : réserver des plages quotidiennes sans écran afin de redonner toute sa place à la lecture longue et à la réflexion lente.",
        questions: [
          {
            id: "b2-r2-q1",
            prompt: "Quel paradoxe l'auteur met-il en évidence dès la première phrase ?",
            options: [
              "Le savoir est immédiatement accessible alors que la concentration prolongée s'affaiblit",
              "Les livres numériques coûtent plus cher que les livres papier",
              "Les jeunes lisent davantage de romans longs qu'auparavant",
              "Internet a supprimé les bibliothèques universitaires",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "L'accès au savoir est immédiat, mais la concentration prolongée n'a jamais semblé aussi fragile.",
          },
          {
            id: "b2-r2-q2",
            prompt: "Que préconisent les pédagogues cités dans le texte ?",
            options: [
              "Instaurer des moments quotidiens sans écran plutôt que de rejeter toute technologie",
              "Interdire définitivement Internet dans les universités",
              "Remplacer tous les livres par des vidéos de quinze secondes",
              "Multiplier les notifications éducatives sur smartphone",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Ils plaident pour une « hygiène attentionnelle » avec des plages quotidiennes sans écran sans diaboliser la technologie.",
          },
        ],
      },
    ],
    writing: {
      title: "Production écrite — Lettre formelle argumentée (DELF B2)",
      promptFr:
        "La direction de votre université ou entreprise envisage de supprimer la bibliothèque physique pour tout passer au format 100 % numérique. Vous écrivez une lettre formelle argumentée à la direction afin d'exprimer vos réserves nuancées et de proposer un modèle hybride. (180 à 250 mots recommandés)",
      promptEn:
        "Your university/company plans to close its physical library and go 100% digital. Write a formal argumentative letter expressing nuanced reservations and proposing a hybrid model.",
      minWords: 80,
      targetWords: "180–250 mots",
      keyChecklist: [
        "Registre formel (Madame la Directrice / Monsieur le Directeur, Je vous prie d'agréer...)",
        "Concession structurée (Certes... néanmoins / Bien que + subjonctif)",
        "Proposition constructive d'un modèle hybride",
      ],
    },
    speaking: {
      promptId: "delf-b2-urban-ecology",
      title: "Production orale — Exposé & Défense d'opinion (DELF B2)",
      promptFr:
        "Faut-il rendre les centres-villes historiques entièrement piétons ? Présentez les enjeux économiques et écologiques, puis défendez une position nuancée.",
      promptEn:
        "Should historic city centers become fully pedestrian? Weigh economic and ecological stakes and defend a nuanced stance.",
      targetExpressions: [
        "Certes... néanmoins",
        "Il convient de souligner que",
        "Bien que + subjonctif",
        "En définitive",
      ],
    },
  },
  {
    id: "delf-a2-1",
    title: "DELF A2 — Sujet Complet (Consolidation A2 → B1)",
    level: "A2",
    formatLabel: "Official Structure · 4 Sections · 100 pts",
    estimatedMinutes: 25,
    listening: [
      {
        id: "a2-l1",
        title: "Document 1 — Message téléphonique d'un ami",
        context: "Écoutez ce message laissé par Lucas sur votre répondeur.",
        transcriptFr:
          "Salut ! C'est Lucas. Je t'appelle pour samedi soir : finalement, le restaurant italien près de la gare est complet, mais j'ai réservé une table à la crêperie bretonne rue Victor Hugo pour vingt heures. Est-ce que tu peux apporter le livre de français dont tu m'as parlé ? Rappelle-moi si l'horaire te convient. À samedi !",
        questions: [
          {
            id: "a2-l1-q1",
            prompt: "Où Lucas a-t-il finalement réservé pour samedi soir ?",
            options: [
              "À la crêperie bretonne rue Victor Hugo",
              "Au restaurant italien près de la gare",
              "Chez lui",
              "Au café du musée",
            ],
            correctIndex: 0,
            points: 12.5,
            explanation:
              "Le restaurant italien était complet, il a donc réservé à la crêperie bretonne rue Victor Hugo pour 20h.",
          },
          {
            id: "a2-l1-q2",
            prompt: "Que demande Lucas d'apporter ?",
            options: [
              "Un livre de français",
              "Un dessert fait maison",
              "Des billets de train",
              "Un parapluie",
            ],
            correctIndex: 0,
            points: 12.5,
            explanation:
              "Lucas demande d'apporter le livre de français dont vous lui avez parlé.",
          },
        ],
      },
    ],
    reading: [
      {
        id: "a2-r1",
        title: "Texte 1 — Annonce : Club de lecture francophone",
        sourceLabel: "Affiche culturelle · A2",
        passageFr:
          "Vous apprenez le français et vous aimez lire ? Le club « Lire Ensemble » se réunit deux samedis par mois à 15 heures au Café des Arts. Chaque participant présente un roman court ou un article qu'il a aimé, autour d'un thé offert par l'association. L'entrée est libre et ouverte dès le niveau A2.",
        questions: [
          {
            id: "a2-r1-q1",
            prompt: "À quelle fréquence le club « Lire Ensemble » se réunit-il ?",
            options: [
              "Deux samedis par mois à 15 heures",
              "Tous les lundis matin",
              "Une fois par an en juillet",
              "Chaque soir de la semaine",
            ],
            correctIndex: 0,
            points: 12.5,
            explanation:
              "Le club se réunit deux samedis par mois à 15 heures au Café des Arts.",
          },
          {
            id: "a2-r1-q2",
            prompt: "Qu'est-ce qui est vrai concernant l'inscription ?",
            options: [
              "L'entrée est libre dès le niveau A2 et un thé est offert",
              "Il faut payer 50 euros avant de venir",
              "Le club est réservé aux niveaux C2 uniquement",
              "Il est interdit de parler d'articles de presse",
            ],
            correctIndex: 0,
            points: 12.5,
            explanation:
              "L'entrée est libre dès le niveau A2 et l'association offre un thé.",
          },
        ],
      },
    ],
    writing: {
      title: "Production écrite — Récit & Invitation (DELF A2)",
      promptFr:
        "Vous avez passé un excellent week-end dans une nouvelle ville. Écrivez un e-mail à votre ami(e) francophone pour raconter ce que vous avez fait (passé composé / imparfait) et l'inviter à repartir avec vous le mois prochain. (60 à 90 mots)",
      promptEn:
        "Write an email to a French-speaking friend telling them about a great weekend trip (using past tenses) and inviting them next month.",
      minWords: 40,
      targetWords: "60–90 mots",
      keyChecklist: [
        "Formule d'ouverture et de fin amicales (Salut / Amitiés)",
        "Raconter au passé composé et à l'imparfait",
        "Proposer une invitation pour le mois prochain",
      ],
    },
    speaking: {
      promptId: "delf-b1-remote-work",
      title: "Production orale — Monologue suivi (DELF A2 → B1)",
      promptFr:
        "Parlez de votre routine idéale pour apprendre une langue étrangère et expliquez quelles activités vous aident le plus au quotidien.",
      promptEn:
        "Describe your ideal routine for learning a foreign language and explain which daily activities help you most.",
      targetExpressions: ["D'abord", "Ensuite", "Parce que", "J'aime beaucoup"],
    },
  },
];

export interface WritingGradeBreakdown {
  score: number; // out of 25
  wordCount: number;
  strengths: string[];
  improvements: string[];
  feedback: string;
}

const WRITING_CONNECTORS = [
  "d'une part",
  "d'autre part",
  "cependant",
  "néanmoins",
  "neanmoins",
  "toutefois",
  "pourtant",
  "en effet",
  "en revanche",
  "par ailleurs",
  "bien que",
  "certes",
  "en conclusion",
  "en définitive",
  "donc",
  "car",
  "parce que",
  "ensuite",
  "d'abord",
  "enfin",
];

const WRITING_GRAMMAR_SIGNALS = [
  "bien que",
  "pour que",
  "afin que",
  "il faut que",
  "soit",
  "fasse",
  "puisse",
  "voudrais",
  "faudrait",
  "serait",
  "pourrait",
  "devrait",
  "dont",
  "lequel",
  "laquelle",
  "j'ai ",
  "nous avons",
  "était",
  "étaient",
];

export function gradeWritingSubmission(params: {
  text: string;
  task: DelfWritingTask;
  level: CefrLevel;
}): WritingGradeBreakdown {
  const cleaned = params.text.trim();
  const lower = cleaned.toLowerCase();
  const words = cleaned.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = cleaned
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (wordCount < 10) {
    return {
      score: 4,
      wordCount,
      strengths: [],
      improvements: [
        `Write at least ${params.task.minWords} words (${params.task.targetWords}) to satisfy the DELF ${params.level} writing grid.`,
      ],
      feedback: "Response is too brief for a full DELF writing evaluation.",
    };
  }

  const connectorsFound = WRITING_CONNECTORS.filter((c) => lower.includes(c));
  const grammarFound = WRITING_GRAMMAR_SIGNALS.filter((g) => lower.includes(g));
  const accentsFound = (cleaned.match(/[éèêëàâîïôùûüçœ]/gi) ?? []).length;

  let score = 8;
  // Task & length coverage (up to +6)
  if (wordCount >= params.task.minWords * 0.6) score += 2.5;
  if (wordCount >= params.task.minWords) score += 2.5;
  if (wordCount >= params.task.minWords * 1.4) score += 1;

  // Coherence & connectors (up to +5)
  score += Math.min(5, connectorsFound.length * 1.5);

  // Morphosyntax & accents (up to +4)
  score += Math.min(3, grammarFound.length * 1);
  if (accentsFound >= 4) score += 1;

  // Structure (sentences / paragraphs) (up to +2)
  if (sentences.length >= 4) score += 1;
  if (cleaned.includes("\n")) score += 1;

  const finalScore = Math.max(5, Math.min(24.5, Math.round(score * 2) / 2));

  const strengths: string[] = [];
  if (wordCount >= params.task.minWords) {
    strengths.push(`Solid length (${wordCount} words) aligned with ${params.task.targetWords}.`);
  }
  if (connectorsFound.length >= 2) {
    strengths.push(`Clear argumentation using connectors: ${connectorsFound.slice(0, 4).join(", ")}.`);
  }
  if (grammarFound.length >= 2) {
    strengths.push("Varied French verb moods and clause structures detected.");
  }
  if (strengths.length === 0) {
    strengths.push("Clear communicative response addressing the DELF prompt.");
  }

  const improvements: string[] = [];
  if (wordCount < params.task.minWords) {
    improvements.push(`Expand your response toward ${params.task.targetWords} with a concrete example.`);
  }
  if (connectorsFound.length < 2) {
    improvements.push("Add logical signposts such as « D'une part », « Cependant », and « En conclusion ».");
  }
  if (accentsFound < 3) {
    improvements.push("Double-check French accents (é, è, ê, à, ç) to avoid orthographic point deductions.");
  }

  return {
    score: finalScore,
    wordCount,
    strengths,
    improvements,
    feedback:
      finalScore >= 18
        ? `Strong DELF ${params.level} writing performance with well-structured argumentation.`
        : finalScore >= 13
          ? `Passing DELF ${params.level} draft — enrich transitions and complex clauses to break 18/25.`
          : `Developing draft — focus on length (${params.task.targetWords}) and explicit logical connectors.`,
  };
}

export interface AutoGradedExamReport {
  examId: string;
  examTitle: string;
  level: CefrLevel;
  scores: DelfScores;
  totalScore: number;
  passed: boolean;
  listeningReview: Array<{
    questionId: string;
    correct: boolean;
    selectedIndex: number | null;
    correctIndex: number;
    explanation: string;
  }>;
  readingReview: Array<{
    questionId: string;
    correct: boolean;
    selectedIndex: number | null;
    correctIndex: number;
    explanation: string;
  }>;
  writingReview: WritingGradeBreakdown;
  speakingReview: ReturnType<typeof evaluateSpeakingResponse>;
}

export function gradeFullDelfExam(params: {
  exam: DelfExamPaper;
  listeningAnswers: Record<string, number>;
  readingAnswers: Record<string, number>;
  writingText: string;
  speakingTranscript: string;
  speakingInputMode?: "mic" | "text";
}): AutoGradedExamReport {
  const listeningQuestions = params.exam.listening.flatMap((d) => d.questions);
  let listeningPoints = 0;
  const listeningMax = listeningQuestions.reduce((s, q) => s + q.points, 0) || 25;
  const listeningReview = listeningQuestions.map((q) => {
    const selected =
      typeof params.listeningAnswers[q.id] === "number"
        ? params.listeningAnswers[q.id]
        : null;
    const correct = selected === q.correctIndex;
    if (correct) listeningPoints += q.points;
    return {
      questionId: q.id,
      correct,
      selectedIndex: selected,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    };
  });
  const listeningScore = Math.round(((listeningPoints / listeningMax) * 25) * 2) / 2;

  const readingQuestions = params.exam.reading.flatMap((d) => d.questions);
  let readingPoints = 0;
  const readingMax = readingQuestions.reduce((s, q) => s + q.points, 0) || 25;
  const readingReview = readingQuestions.map((q) => {
    const selected =
      typeof params.readingAnswers[q.id] === "number"
        ? params.readingAnswers[q.id]
        : null;
    const correct = selected === q.correctIndex;
    if (correct) readingPoints += q.points;
    return {
      questionId: q.id,
      correct,
      selectedIndex: selected,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    };
  });
  const readingScore = Math.round(((readingPoints / readingMax) * 25) * 2) / 2;

  const writingReview = gradeWritingSubmission({
    text: params.writingText,
    task: params.exam.writing,
    level: params.exam.level,
  });

  const speakingReview = evaluateSpeakingResponse({
    promptId: params.exam.speaking.promptId,
    transcript: params.speakingTranscript.trim() || "Bonjour.",
    inputMode: params.speakingInputMode ?? "text",
  });

  const scores: DelfScores = {
    listening: listeningScore,
    reading: readingScore,
    writing: writingReview.score,
    speaking: speakingReview.overallScore,
  };

  const totalScore = Number(
    (scores.listening + scores.reading + scores.writing + scores.speaking).toFixed(1)
  );
  const passed =
    totalScore >= 50 &&
    scores.listening >= 5 &&
    scores.reading >= 5 &&
    scores.writing >= 5 &&
    scores.speaking >= 5;

  return {
    examId: params.exam.id,
    examTitle: params.exam.title,
    level: params.exam.level,
    scores,
    totalScore,
    passed,
    listeningReview,
    readingReview,
    writingReview,
    speakingReview,
  };
}

export const OFFICIAL_PAST_PAPERS = [
  {
    level: "DELF B1 (New & Old Formats)",
    title: "4 Official CIEP Sample Papers + Audio + Grids",
    url: "http://www.delfdalf.fr/delf-b1-sample-papers.html",
    note: "Includes Sample Paper 4 (New Format) PDF, MP3 audio & grading scales",
  },
  {
    level: "DELF B2",
    title: "Official CIEP DELF B2 Sample Papers + Audio",
    url: "http://www.delfdalf.fr/delf-b2-sample-papers.html",
    note: "Full collective papers, speaking topics & examiner grids",
  },
  {
    level: "DELF A2",
    title: "Official CIEP DELF A2 Sample Papers + Audio",
    url: "http://www.delfdalf.fr/delf-a2-sample-papers.html",
    note: "Foundation A2 papers & audio recordings",
  },
] as const;
