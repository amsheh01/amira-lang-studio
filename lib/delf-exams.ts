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
  shortLabel: string;
  theme: string;
  level: CefrLevel;
  formatLabel: string;
  estimatedMinutes: number;
  listening: DelfListeningDoc[];
  reading: DelfReadingDoc[];
  writing: DelfWritingTask;
  speaking: DelfSpeakingTask;
}

export const DELF_EXAM_PAPERS: DelfExamPaper[] = [
  // ======================== DELF B1 PAPER #1 ========================
  {
    id: "delf-b1-paper-1",
    title: "DELF B1 — Examen Complet #1",
    shortLabel: "DELF B1 · Sujet #1",
    theme: "Vie urbaine, mobilité durable & semaine de 4 jours",
    level: "B1",
    formatLabel: "Nouveau Format · 4 Sections · 100 pts",
    estimatedMinutes: 35,
    listening: [
      {
        id: "b1p1-l1",
        title: "Document 1 — Chronique radio : Les bibliothèques de quartier",
        context: "Écoutez cette chronique diffusée sur une radio culturelle francophone.",
        transcriptFr:
          "Bonjour à tous. Cette semaine, la ville de Lyon inaugure de nouveaux horaires pour ses bibliothèques de quartier. Désormais, elles resteront ouvertes jusqu'à vingt-et-une heures du mardi au vendredi, et même le dimanche après-midi. Selon la directrice du réseau, cette décision répond à une forte demande des étudiants et des jeunes actifs qui ne pouvaient pas venir en journée. En plus du prêt de livres, des ateliers de conversation en langues étrangères gratuits seront proposés chaque jeudi soir sans inscription préalable.",
        questions: [
          {
            id: "b1p1-l1-q1",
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
            id: "b1p1-l1-q2",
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
            id: "b1p1-l1-q3",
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
        id: "b1p1-l2",
        title: "Document 2 — Entretien : Voyager en train de nuit en Europe",
        context: "Écoutez cet entretien avec Camille, journaliste spécialiste de mobilité durable.",
        transcriptFr:
          "Depuis trois ans, le train de nuit connaît un véritable retour en grâce en Europe. Bien que le billet puisse parfois coûter un peu plus cher qu'un vol à bas prix, de nombreux voyageurs préfèrent cette option pour réduire leur empreinte carbone et arriver directement en centre-ville dès le matin. Toutefois, Camille souligne que le principal obstacle reste le manque de wagons modernes et la difficulté de réserver un trajet combinant plusieurs pays sur un seul site.",
        questions: [
          {
            id: "b1p1-l2-q1",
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
            id: "b1p1-l2-q2",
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
        id: "b1p1-r1",
        title: "Texte 1 — La semaine de quatre jours à l'essai",
        sourceLabel: "Article de presse · Société (DELF B1)",
        passageFr:
          "Depuis un an, une trentaine d'entreprises françaises testent la semaine de quatre jours sans baisse de salaire. L'objectif n'est pas de travailler moins efficacement, mais de supprimer les réunions inutiles afin de concentrer l'effort sur les tâches essentielles. Dans la majorité des sociétés participantes, les salariés déclarent être moins fatigués et plus motivés. Cependant, certains responsables estiment que ce rythme convient difficilement aux métiers nécessitant une présence continue auprès du public, comme la santé ou le commerce de proximité.",
        questions: [
          {
            id: "b1p1-r1-q1",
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
            id: "b1p1-r1-q2",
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
        id: "b1p1-r2",
        title: "Texte 2 — Réparer plutôt que jeter : le succès des Repair Cafés",
        sourceLabel: "Chronique · Écologie quotidienne (DELF B1)",
        passageFr:
          "Dans plus de deux cents communes, des ateliers appelés « Repair Cafés » accueillent gratuitement les habitants qui souhaitent réparer un grille-pain, un vélo ou un ordinateur portable. Encadrés par des bénévoles passionnés, les visiteurs n'abandonnent pas simplement leur appareil : ils apprennent les gestes de base pour diagnostiquer la panne eux-mêmes. Au-delà de l'économie financière et de la réduction des déchets, ces rencontres créent un précieux lien intergénérationnel dans les quartiers.",
        questions: [
          {
            id: "b1p1-r2-q1",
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
            id: "b1p1-r2-q2",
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
      title: "Production écrite — Forum citoyen (DELF B1)",
      promptFr:
        "Votre ville souhaite remplacer plusieurs parkings du centre-ville par des jardins partagés et des pistes cyclables. Vous écrivez sur le forum citoyen de la mairie pour donner votre avis, expliquer les avantages et les limites de ce projet, et proposer une solution équilibrée. (120 à 180 mots recommandés)",
      promptEn:
        "Your city plans to replace downtown parking lots with community gardens and bike lanes. Write a structured forum post weighing pros/cons and proposing a balanced solution.",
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
        "Does remote work genuinely improve work-life balance? Give your opinion with concrete examples.",
      targetExpressions: ["À mon avis", "D'une part... d'autre part", "Cependant", "Il faut que"],
    },
  },

  // ======================== DELF B1 PAPER #2 ========================
  {
    id: "delf-b1-paper-2",
    title: "DELF B1 — Examen Complet #2",
    shortLabel: "DELF B1 · Sujet #2",
    theme: "Alimentation locale, cinéma indépendant & études à l'étranger",
    level: "B1",
    formatLabel: "Nouveau Format · 4 Sections · 100 pts",
    estimatedMinutes: 35,
    listening: [
      {
        id: "b1p2-l1",
        title: "Document 1 — Reportage : Les paniers de légumes à l'université",
        context: "Écoutez ce reportage réalisé sur le campus de Bordeaux.",
        transcriptFr:
          "Chaque mercredi midi, une association étudiante de Bordeaux distribue cent cinquante paniers de fruits et légumes cultivés par des agriculteurs situés à moins de quarante kilomètres du campus. Pour cinq euros seulement, les étudiants repartent avec des produits de saison et deux fiches de recettes simples et rapides. Selon Mehdi, le président de l'association, l'initiative aide les jeunes à mieux manger malgré un budget serré, tout en garantissant un revenu juste aux producteurs locaux.",
        questions: [
          {
            id: "b1p2-l1-q1",
            prompt: "Que contient le panier proposé aux étudiants pour cinq euros ?",
            options: [
              "Des fruits et légumes locaux de saison accompagnés de fiches de recettes",
              "Des plats préparés livrés par un restaurant rapide",
              "Uniquement des produits importés en boîte",
              "Un abonnement annuel au restaurant universitaire",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Les étudiants reçoivent des fruits et légumes de saison produits à moins de 40 km et deux fiches de recettes simples.",
          },
          {
            id: "b1p2-l1-q2",
            prompt: "Quel double objectif Mehdi met-il en avant ?",
            options: [
              "Aider les étudiants à bien manger à petit prix et rémunérer justement les agriculteurs",
              "Fermer les supermarchés du quartier et ouvrir une école de cuisine",
              "Exporter des légumes bordelais vers l'étranger",
              "Remplacer les cours du mercredi par du jardinage obligatoire",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "L'action aide les jeunes avec un budget serré tout en assurant un revenu juste aux producteurs locaux.",
          },
        ],
      },
      {
        id: "b1p2-l2",
        title: "Document 2 — Interview : Pourquoi les jeunes retournent au cinéma de quartier",
        context: "Écoutez Claire, directrice d'une petite salle indépendante à Nantes.",
        transcriptFr:
          "Contrairement à ce qu'on imaginait avec l'essor des plateformes de streaming, notre salle de quartier attire de plus en plus de spectateurs de moins de trente ans. Ils ne viennent pas seulement voir un film : ils cherchent une expérience collective. Après les projections du vendredi, nous organisons un débat libre d'une demi-heure autour d'un café. Beaucoup nous disent qu'ils apprécient de couper leur téléphone pendant deux heures et d'échanger ensuite leurs impressions en vrai.",
        questions: [
          {
            id: "b1p2-l2-q1",
            prompt: "Qu'est-ce qui surprend Claire concernant la fréquentation de sa salle ?",
            options: [
              "Le nombre croissant de spectateurs de moins de trente ans malgré le streaming",
              "La disparition complète du public jeune",
              "Le fait que personne ne veuille regarder de films le vendredi",
              "L'augmentation du prix des plateformes de musique",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Malgré les plateformes de streaming, la salle attire de plus en plus de jeunes de moins de 30 ans.",
          },
          {
            id: "b1p2-l2-q2",
            prompt: "Qu'est-ce qui plaît particulièrement aux jeunes spectateurs le vendredi ?",
            options: [
              "Couper leur téléphone et participer au débat libre après la séance",
              "Pouvoir utiliser leur ordinateur portable pendant le film",
              "Regarder trois films gratuitement à la maison",
              "Voter pour interdire les films étrangers",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Ils apprécient de déconnecter leur téléphone deux heures et de discuter en vrai pendant le débat libre.",
          },
        ],
      },
    ],
    reading: [
      {
        id: "b1p2-r1",
        title: "Texte 1 — Partir étudier un semestre à l'étranger : un vrai déclic",
        sourceLabel: "Magazine étudiant · Mobilité (DELF B1)",
        passageFr:
          "De plus en plus d'étudiants profitent d'un programme d'échange pour passer un semestre dans un autre pays. Si les premières semaines peuvent sembler déstabilisantes entre les démarches administratives et la barrière de la langue, la quasi-totalité des anciens participants décrivent cette expérience comme décisive. Ils soulignent qu'elle développe non seulement l'aisance linguistique, mais surtout l'autonomie et la capacité d'adaptation — des qualités très recherchées par les recruteurs.",
        questions: [
          {
            id: "b1p2-r1-q1",
            prompt: "Quelle difficulté les étudiants rencontrent-ils souvent au début de leur séjour ?",
            options: [
              "Les démarches administratives et la barrière de la langue",
              "L'interdiction de suivre des cours à l'université",
              "L'impossibilité de rentrer dans leur pays après le semestre",
              "L'absence de diplôme reconnu en Europe",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Le texte mentionne que les premières semaines sont déstabilisantes à cause des démarches administratives et de la langue.",
          },
          {
            id: "b1p2-r1-q2",
            prompt: "Quelles qualités appréciées des employeurs cette expérience renforce-t-elle ?",
            options: [
              "L'autonomie et la capacité d'adaptation, en plus de la langue",
              "Uniquement la rapidité en mathématiques",
              "Le refus du travail en équipe",
              "La préférence pour les emplois sans contact humain",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "L'article met en avant l'aisance linguistique, l'autonomie et la capacité d'adaptation.",
          },
        ],
      },
      {
        id: "b1p2-r2",
        title: "Texte 2 — Les « cafés silencieux » gagnent du terrain",
        sourceLabel: "Tendances · Vie quotidienne (DELF B1)",
        passageFr:
          "Dans plusieurs grandes villes francophones, un nouveau concept séduit les lecteurs et les travailleurs indépendants : les cafés silencieux. À l'entrée, les clients sont invités à mettre leur téléphone en mode avion et à chuchoter uniquement au comptoir pour commander. Loin d'être froids, ces lieux misent sur une lumière douce, des fauteuils confortables et une sélection de thés artisanaux. Certains habitués avouent y retrouver une concentration qu'ils n'arrivent plus à atteindre chez eux.",
        questions: [
          {
            id: "b1p2-r2-q1",
            prompt: "Quelle règle les clients acceptent-ils en entrant dans un café silencieux ?",
            options: [
              "Mettre leur téléphone en mode avion et chuchoter seulement au comptoir",
              "Ne rien commander pendant toute la journée",
              "Écouter de la musique forte avec des haut-parleurs",
              "Participer à un débat à voix haute toutes les heures",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Les clients mettent leur téléphone en mode avion et chuchotent uniquement au comptoir pour commander.",
          },
          {
            id: "b1p2-r2-q2",
            prompt: "Pourquoi certains habitués apprécient-ils particulièrement ces cafés ?",
            options: [
              "Ils y retrouvent une concentration difficile à obtenir chez eux",
              "Ils peuvent y passer des appels professionnels toute l'après-midi",
              "Les boissons y sont distribuées sans aucun serveur",
              "Ils remplacent totalement les bureaux d'entreprise",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Les habitués disent y retrouver une concentration qu'ils n'atteignent plus à la maison.",
          },
        ],
      },
    ],
    writing: {
      title: "Production écrite — Courriel à un magazine francophone (DELF B1)",
      promptFr:
        "Un magazine en ligne lance un débat : « Faut-il apprendre une langue étrangère surtout grâce aux applications mobiles ou avec des livres et un professeur ? » Rédigez votre réponse argumentée en partageant votre expérience personnelle et vos conseils. (120 à 180 mots recommandés)",
      promptEn:
        "An online magazine asks whether language learners should rely mostly on mobile apps or on books and teachers. Write a structured opinion sharing your experience and advice.",
      minWords: 60,
      targetWords: "120–180 mots",
      keyChecklist: [
        "Comparer les deux approches avec des connecteurs (D'un côté... en revanche...)",
        "Illustrer par votre propre expérience d'apprentissage",
        "Conclure par une recommandation nuancée",
      ],
    },
    speaking: {
      promptId: "delf-b2-ai-culture",
      title: "Production orale — Exprimer un point de vue (DELF B1)",
      promptFr:
        "Pensez-vous que les plateformes de streaming remplacent l'envie d'aller au cinéma ou au théâtre ? Expliquez votre point de vue avec des exemples.",
      promptEn:
        "Do streaming platforms replace the desire to go to cinemas or theaters? Explain your viewpoint with examples.",
      targetExpressions: ["Personnellement", "En revanche", "Par exemple", "En conclusion"],
    },
  },

  // ======================== DELF B1 PAPER #3 ========================
  {
    id: "delf-b1-paper-3",
    title: "DELF B1 — Examen Complet #3",
    shortLabel: "DELF B1 · Sujet #3",
    theme: "Bénévolat, tourisme responsable & logement intergénérationnel",
    level: "B1",
    formatLabel: "Nouveau Format · 4 Sections · 100 pts",
    estimatedMinutes: 35,
    listening: [
      {
        id: "b1p3-l1",
        title: "Document 1 — Reportage : La colocation entre étudiants et seniors",
        context: "Écoutez ce témoignage sur une association de logement solidaire à Toulouse.",
        transcriptFr:
          "À Toulouse, l'association « Un Toit Deux Générations » met en relation des personnes âgées disposant d'une chambre libre avec des étudiants qui cherchent un loyer abordable. En échange d'une participation financière réduite, l'étudiant s'engage à partager deux dîners par semaine et à rendre quelques petits services, comme faire une course ou expliquer l'usage d'une tablette. Pour Madame Laurent, soixante-dix-huit ans, la présence de son colocataire étudiant a complètement chassé le sentiment de solitude.",
        questions: [
          {
            id: "b1p3-l1-q1",
            prompt: "Que fait l'étudiant en échange d'un loyer réduit ?",
            options: [
              "Il partage deux dîners par semaine et rend quelques petits services",
              "Il paie le double du loyer moyen de la ville",
              "Il travaille quarante heures par semaine pour l'association",
              "Il rénove entièrement l'appartement tout seul",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "L'étudiant partage deux dîners par semaine et rend quelques petits services comme une course ou de l'aide numérique.",
          },
          {
            id: "b1p3-l1-q2",
            prompt: "Quel bénéfice Madame Laurent ressent-elle grâce à cette colocation ?",
            options: [
              "Elle ne ressent plus la solitude",
              "Elle a déménagé à l'étranger",
              "Elle a repris ses études à l'université",
              "Elle n'a plus besoin de faire de courses ni de cuisiner",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Elle témoigne que la présence de son colocataire étudiant a chassé le sentiment de solitude.",
          },
        ],
      },
      {
        id: "b1p3-l2",
        title: "Document 2 — Chronique : Le tourisme hors saison séduit les voyageurs",
        context: "Écoutez cette chronique sur les nouvelles habitudes de vacances en France.",
        transcriptFr:
          "Face aux foules estivales et aux températures très élevées en juillet-août, de plus en plus de vacanciers choisissent de partir en mai, juin ou septembre. Ce choix permet non seulement de profiter de tarifs plus doux sur les hôtels et les trains, mais aussi de visiter les sites culturels dans le calme. Les offices de tourisme encouragent vivement cette évolution, car elle aide les commerces locaux à rester ouverts plus longtemps dans l'année.",
        questions: [
          {
            id: "b1p3-l2-q1",
            prompt: "Quelles sont les deux raisons qui poussent les voyageurs à partir hors saison ?",
            options: [
              "Éviter les foules et la forte chaleur, tout en profitant de tarifs plus doux",
              "Parce que tous les musées ferment en été",
              "Parce que les trains ne circulent pas en août",
              "Pour dépenser davantage dans les hôtels de luxe",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Les vacanciers évitent les foules et la chaleur de juillet-août, et bénéficient de tarifs plus doux et de calme.",
          },
          {
            id: "b1p3-l2-q2",
            prompt: "Pourquoi les offices de tourisme soutiennent-ils cette tendance ?",
            options: [
              "Elle permet aux commerces locaux de rester ouverts plus longtemps dans l'année",
              "Elle supprime totalement les visiteurs étrangers",
              "Elle réduit la durée des vacances scolaires",
              "Elle remplace les hôtels par du camping obligatoire",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "L'étalement des visites aide les commerces locaux à rester actifs plus longtemps dans l'année.",
          },
        ],
      },
    ],
    reading: [
      {
        id: "b1p3-r1",
        title: "Texte 1 — S'engager deux heures par semaine : le micro-bénévolat",
        sourceLabel: "Société · Engagement citoyen (DELF B1)",
        passageFr:
          "Beaucoup de citoyens aimeraient aider une association, mais renoncent par peur de manquer de temps. Pour répondre à ce frein, des plateformes numériques proposent désormais des missions de « micro-bénévolat » : accompagner un élève pour ses devoirs une heure le mardi, traduire une brochure associative ou participer à un nettoyage de plage un samedi matin. Cette souplesse a permis d'attirer une nouvelle génération de volontaires très actifs.",
        questions: [
          {
            id: "b1p3-r1-q1",
            prompt: "Pourquoi beaucoup de personnes hésitaient-elles autrefois à devenir bénévoles ?",
            options: [
              "Par peur de ne pas avoir assez de temps disponible",
              "Parce que le bénévolat était interdit aux jeunes",
              "Parce qu'il fallait payer une cotisation très élevée",
              "Parce qu'il n'existait aucune association culturelle",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Le texte explique que beaucoup renonçaient par peur de manquer de temps.",
          },
          {
            id: "b1p3-r1-q2",
            prompt: "Quel avantage concret offre le micro-bénévolat ?",
            options: [
              "Une grande souplesse avec des missions courtes et ponctuelles",
              "Un salaire mensuel garanti par la mairie",
              "Un engagement obligatoire de dix heures par semaine",
              "Uniquement des missions effectuées à l'étranger",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Les missions courtes et ponctuelles (1h d'aide aux devoirs, traduction, etc.) apportent une vraie souplesse.",
          },
        ],
      },
      {
        id: "b1p3-r2",
        title: "Texte 2 — Apprendre la musique à l'âge adulte",
        sourceLabel: "Culture · Loisirs (DELF B1)",
        passageFr:
          "On entend souvent dire qu'il faut commencer le piano ou le violon dès l'enfance pour progresser. Pourtant, les conservatoires accueillent un nombre record d'adultes débutants. Contrairement aux enfants parfois inscrits par leurs parents, les adultes choisissent leur instrument par véritable passion et font preuve d'une discipline remarquable. Même si leurs emplois du temps sont chargés, pratiquer quinze minutes par jour suffit à constater des progrès encourageants en quelques mois.",
        questions: [
          {
            id: "b1p3-r2-q1",
            prompt: "Quel atout les adultes débutants ont-ils souvent selon le texte ?",
            options: [
              "Une motivation personnelle forte et une discipline régulière",
              "Beaucoup plus de temps libre que les écoliers",
              "La possibilité d'apprendre sans jamais pratiquer",
              "Des cours gratuits réservés aux plus de quarante ans",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Les adultes choisissent l'instrument par passion et font preuve d'une discipline remarquable.",
          },
          {
            id: "b1p3-r2-q2",
            prompt: "Quel rythme de pratique le texte juge-t-il suffisant pour progresser ?",
            options: [
              "Quinze minutes de pratique quotidienne",
              "Quatre heures par nuit",
              "Une seule séance par trimestre",
              "Uniquement écouter des concerts sans jouer",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Pratiquer quinze minutes par jour suffit à observer des progrès encourageants en quelques mois.",
          },
        ],
      },
    ],
    writing: {
      title: "Production écrite — Article de blog (DELF B1)",
      promptFr:
        "Vous écrivez un article sur un blog francophone sur le thème : « Voyager lentement et hors saison : une meilleure façon de découvrir un pays ? » Donnez votre avis, comparez avec le tourisme classique et partagez un exemple concret. (120 à 180 mots recommandés)",
      promptEn:
        "Write a blog post on slow / off-season travel vs classic mass tourism with a concrete example.",
      minWords: 60,
      targetWords: "120–180 mots",
      keyChecklist: [
        "Introduire le sujet avec une accroche claire",
        "Développer au moins 2 arguments structurés avec connecteurs",
        "Partager un exemple concret de voyage ou de visite",
      ],
    },
    speaking: {
      promptId: "delf-b1-remote-work",
      title: "Production orale — Monologue suivi (DELF B1)",
      promptFr:
        "La colocation intergénérationnelle (étudiants et personnes âgées) vous semble-t-elle une bonne idée pour l'avenir ? Présentez les avantages et les précautions nécessaires.",
      promptEn:
        "Is intergenerational housing (students & seniors) a good idea for the future? Present benefits and precautions.",
      targetExpressions: ["Tout d'abord", "Cependant", "Il est essentiel que", "Finalement"],
    },
  },

  // ======================== DELF B1 PAPER #4 ========================
  {
    id: "delf-b1-paper-4",
    title: "DELF B1 — Examen Complet #4",
    shortLabel: "DELF B1 · Sujet #4",
    theme: "Sport en entreprise, podcasts culturels & consommation raisonnée",
    level: "B1",
    formatLabel: "Nouveau Format · 4 Sections · 100 pts",
    estimatedMinutes: 35,
    listening: [
      {
        id: "b1p4-l1",
        title: "Document 1 — Podcast : L'essor des podcasts documentaires en français",
        context: "Écoutez cette chronique médias consacrée aux habitudes d'écoute audio.",
        transcriptFr:
          "En cinq ans, le podcast est devenu un compagnon quotidien pour des millions d'auditeurs francophones. Qu'il s'agisse d'histoire, de sciences ou d'actualité internationale, ce format séduit parce qu'il s'écoute facilement en marchant, en cuisinant ou dans les transports, sans fatiguer les yeux devant un écran. Les producteurs constatent d'ailleurs que les épisodes longs, de trente à quarante-cinq minutes, sont souvent ceux qui fidélisent le plus le public.",
        questions: [
          {
            id: "b1p4-l1-q1",
            prompt: "Pourquoi le format podcast séduit-il autant les auditeurs ?",
            options: [
              "Il s'écoute pendant d'autres activités quotidiennes sans fatiguer les yeux",
              "Il dure toujours moins de trente secondes",
              "Il nécessite obligatoirement un écran de télévision",
              "Il remplace totalement les conversations entre amis",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "On peut l'écouter en marchant, cuisinant ou dans les transports sans solliciter les yeux devant un écran.",
          },
          {
            id: "b1p4-l1-q2",
            prompt: "Quel constat les producteurs font-ils sur la durée des épisodes ?",
            options: [
              "Les épisodes longs (30 à 45 minutes) fidélisent particulièrement le public",
              "Les auditeurs refusent d'écouter plus de deux minutes",
              "Seuls les épisodes musicaux fonctionnent",
              "Les podcasts sont écoutés uniquement le dimanche",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Les épisodes longs de 30 à 45 minutes sont ceux qui fidélisent le plus le public.",
          },
        ],
      },
      {
        id: "b1p4-l2",
        title: "Document 2 — Entretien : Le sport sur le lieu de travail",
        context: "Écoutez Julien, responsable ressources humaines dans une PME à Lille.",
        transcriptFr:
          "Depuis septembre, notre entreprise finance deux séances de yoga et de course à pied par semaine pendant la pause déjeuner. Bien sûr, la participation reste entièrement volontaire. Au bout de six mois, nous avons remarqué une meilleure ambiance entre des services qui se parlaient peu auparavant, ainsi qu'une baisse sensible du stress en fin de semaine. Le plus important, selon Julien, c'est d'adapter les activités à tous les niveaux physiques.",
        questions: [
          {
            id: "b1p4-l2-q1",
            prompt: "Quel effet inattendu l'entreprise a-t-elle constaté après six mois ?",
            options: [
              "De meilleurs échanges entre des services qui se parlaient peu auparavant",
              "Une augmentation des horaires de travail le soir",
              "La fermeture de la cantine d'entreprise",
              "Le départ des salariés qui n'aimaient pas la course",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Julien note une meilleure ambiance entre services qui se parlaient peu et moins de stress.",
          },
          {
            id: "b1p4-l2-q2",
            prompt: "Quelle condition Julien juge-t-il essentielle pour réussir ce programme ?",
            options: [
              "Adapter les séances à tous les niveaux physiques et les laisser volontaires",
              "Rendre la course obligatoire pour toute l'équipe",
              "Organiser des compétitions payantes chaque dimanche",
              "Réserver le sport aux directeurs uniquement",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "La participation est volontaire et les activités doivent s'adapter à tous les niveaux physiques.",
          },
        ],
      },
    ],
    reading: [
      {
        id: "b1p4-r1",
        title: "Texte 1 — Acheter moins mais mieux : la seconde main s'installe",
        sourceLabel: "Économie · Consommation (DELF B1)",
        passageFr:
          "Longtemps réservé aux brocantes du dimanche, le marché de la seconde main représente aujourd'hui un réflexe courant pour les vêtements, les livres et le mobilier. Motivés à la fois par la préservation de leur pouvoir d'achat et par le souci écologique, les consommateurs n'hésitent plus à offrir des objets reconditionnés ou d'occasion. Toutefois, des associations rappellent que l'achat d'occasion ne doit pas devenir un prétexte pour accumuler des objets superflus.",
        questions: [
          {
            id: "b1p4-r1-q1",
            prompt: "Quelles deux motivations expliquent le succès de la seconde main ?",
            options: [
              "Préserver son pouvoir d'achat et réduire son impact écologique",
              "L'impossibilité d'acheter des produits neufs en magasin",
              "La disparition totale des librairies",
              "Une loi obligeant chaque foyer à vendre ses meubles",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Le texte cite la préservation du pouvoir d'achat et le souci écologique.",
          },
          {
            id: "b1p4-r1-q2",
            prompt: "Quelle mise en garde les associations formulent-elles ?",
            options: [
              "Ne pas utiliser la seconde main comme excuse pour accumuler du superflu",
              "Éviter absolument d'acheter des livres d'occasion",
              "Payer toujours plus cher que le prix neuf",
              "Interdire les brocantes le dimanche",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Elles rappellent que l'occasion ne doit pas devenir un prétexte pour accumuler des objets inutiles.",
          },
        ],
      },
      {
        id: "b1p4-r2",
        title: "Texte 2 — Pourquoi écrire à la main aide à mémoriser",
        sourceLabel: "Sciences · Pédagogie (DELF B1)",
        passageFr:
          "Plusieurs études en neurosciences confirment que prendre des notes sur papier active davantage de zones cérébrales que la frappe rapide sur un clavier. Parce que l'écriture manuscrite est plus lente, elle oblige l'étudiant à reformuler les idées essentielles avec ses propres mots au lieu de recopier mécaniquement chaque phrase. Les chercheurs conseillent ainsi d'allier le meilleur des deux mondes : le carnet pour comprendre et mémoriser, le numérique pour organiser et réviser.",
        questions: [
          {
            id: "b1p4-r2-q1",
            prompt: "Pourquoi la lenteur de l'écriture manuscrite est-elle un avantage ?",
            options: [
              "Elle oblige à synthétiser et reformuler les idées clés avec ses propres mots",
              "Elle permet de copier deux fois plus de mots à la minute",
              "Elle évite d'avoir à relire ses cours avant un examen",
              "Elle supprime tout besoin d'écouter le professeur",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "La lenteur pousse à reformuler les idées essentielles plutôt que de transcrire mécaniquement.",
          },
          {
            id: "b1p4-r2-q2",
            prompt: "Quelle méthode combinée les chercheurs recommandent-ils ?",
            options: [
              "Utiliser le carnet pour mémoriser et le numérique pour organiser et réviser",
              "Jeter définitivement tous les ordinateurs",
              "Ne jamais prendre aucune note pendant un cours",
              "Écrire uniquement des listes de mots isolés",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Ils conseillent le carnet pour comprendre/mémoriser et le numérique pour organiser/réviser.",
          },
        ],
      },
    ],
    writing: {
      title: "Production écrite — Courrier au responsable d'entreprise (DELF B1)",
      promptFr:
        "Votre entreprise ou université demande des idées pour améliorer le bien-être quotidien des équipes. Écrivez un message structuré proposant deux initiatives concrètes (sport, pauses déconnectées, ateliers culturels...) et expliquez leurs bénéfices. (120 à 180 mots recommandés)",
      promptEn:
        "Your workplace/university asks for ideas to improve daily well-being. Write a structured message proposing two concrete initiatives and explaining their benefits.",
      minWords: 60,
      targetWords: "120–180 mots",
      keyChecklist: [
        "Formule de politesse adaptée au contexte professionnel",
        "Proposer deux initiatives claires (Premièrement... Par ailleurs...)",
        "Expliquer concrètement l'impact positif attendu",
      ],
    },
    speaking: {
      promptId: "delf-b2-ai-culture",
      title: "Production orale — Point de vue structuré (DELF B1)",
      promptFr:
        "Préférez-vous écouter des podcasts ou lire des articles longs pour vous informer ? Défendez votre choix en présentant les atouts et les limites des deux formats.",
      promptEn:
        "Do you prefer podcasts or long-form articles to stay informed? Defend your choice weighing both formats.",
      targetExpressions: ["À mon avis", "Bien que", "Par ailleurs", "En somme"],
    },
  },

  // ======================== DELF B2 PAPER #1 ========================
  {
    id: "delf-b2-paper-1",
    title: "DELF B2 — Examen Complet #1",
    shortLabel: "DELF B2 · Sujet #1",
    theme: "IA & création artistique, droit à la déconnexion & villes-éponges",
    level: "B2",
    formatLabel: "Nouveau Format · 4 Sections · 100 pts",
    estimatedMinutes: 40,
    listening: [
      {
        id: "b2p1-l1",
        title: "Document 1 — Débat radio : L'intelligence artificielle dans la création artistique",
        context: "Écoutez cet extrait d'une émission de débat culturel sur France Culture.",
        transcriptFr:
          "Lors du débat d'aujourd'hui, l'écrivaine Nadia Benali a nuancé les craintes entourant l'intelligence artificielle dans l'édition. Certes, reconnaît-elle, les outils génératifs bouleversent certains métiers techniques comme la mise en page ou la traduction rapide. Néanmoins, elle soutient que la littérature exige une expérience vécue, une subjectivité et une prise de risque stylistique qu'aucun algorithme statistique ne saurait véritablement incarner. Elle appelle toutefois les éditeurs à une transparence totale sur l'origine humaine des œuvres publiées.",
        questions: [
          {
            id: "b2p1-l1-q1",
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
            id: "b2p1-l1-q2",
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
        id: "b2p1-l2",
        title: "Document 2 — Chronique économique : Le droit à la déconnexion",
        context: "Écoutez cette chronique consacrée aux nouvelles pratiques managériales.",
        transcriptFr:
          "Bien que le droit à la déconnexion soit inscrit dans le code du travail français depuis 2017, une enquête récente révèle que près d'un cadre sur deux consulte encore ses courriels professionnels pendant ses congés. Les sociologues expliquent ce paradoxe moins par une pression explicite de la hiérarchie que par une culture implicite de l'urgence permanente. Pour y remédier, plusieurs groupes expérimentent désormais la mise en veille automatique des serveurs de messagerie après dix-neuf heures.",
        questions: [
          {
            id: "b2p1-l2-q1",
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
            id: "b2p1-l2-q2",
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
        id: "b2p1-r1",
        title: "Texte 1 — Villes-éponges : repenser l'urbanisme face au climat",
        sourceLabel: "Éditorial · Urbanisme & Climat (DELF B2)",
        passageFr:
          "Longtemps, l'urbanisme moderne a privilégié le bitume et l'évacuation rapide des eaux de pluie vers les égouts. Or, face à la multiplication des épisodes caniculaires et des orages violents, ce modèle montre ses limites. Inspirées par le concept de « ville-éponge », plusieurs métropoles désimperméabilisent leurs places publiques, multiplient les sols perméables et réintroduisent des zones humides capables d'absorber les excès d'eau tout en rafraîchissant l'air ambiant. Si l'investissement initial paraît élevé, les économistes rappellent que le coût de l'inaction face aux inondations urbaines serait incomparablement plus lourd à moyen terme.",
        questions: [
          {
            id: "b2p1-r1-q1",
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
            id: "b2p1-r1-q2",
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
        id: "b2p1-r2",
        title: "Texte 2 — L'attention, nouvelle ressource rare",
        sourceLabel: "Essai · Médias & Culture (DELF B2)",
        passageFr:
          "Jamais l'accès au savoir n'a été aussi immédiat, et pourtant jamais la concentration prolongée n'a semblé aussi fragile. Les notifications incessantes fragmentent notre temps de lecture en séquences de quelques secondes, favorisant le survol au détriment de l'analyse critique. Plutôt que de diaboliser la technologie, de nombreux pédagogues plaident pour une véritable « hygiène attentionnelle » : réserver des plages quotidiennes sans écran afin de redonner toute sa place à la lecture longue et à la réflexion lente.",
        questions: [
          {
            id: "b2p1-r2-q1",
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
            id: "b2p1-r2-q2",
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

  // ======================== DELF B2 PAPER #2 ========================
  {
    id: "delf-b2-paper-2",
    title: "DELF B2 — Examen Complet #2",
    shortLabel: "DELF B2 · Sujet #2",
    theme: "Gratuité des musées, patrimoine & diversité linguistique",
    level: "B2",
    formatLabel: "Nouveau Format · 4 Sections · 100 pts",
    estimatedMinutes: 40,
    listening: [
      {
        id: "b2p2-l1",
        title: "Document 1 — Table ronde : Faut-il rendre tous les musées nationaux gratuits ?",
        context: "Écoutez cette intervention d'un économiste de la culture.",
        transcriptFr:
          "La gratuité intégrale des musées revient régulièrement dans le débat public. En théorie, supprimer le billet d'entrée semble lever un frein financier majeur. Or, les études menées dans plusieurs capitales européennes montrent que cette mesure profite surtout à des visiteurs déjà habitués aux institutions culturelles, sans élargir automatiquement le public éloigné de la culture. Pour démocratiser réellement l'accès à l'art, l'économiste estime qu'il vaut mieux investir les recettes de billetterie dans la médiation scolaire et des expositions itinérantes en région.",
        questions: [
          {
            id: "b2p2-l1-q1",
            prompt: "Quelle limite les études européennes ont-elles observée sur la gratuité totale ?",
            options: [
              "Elle profite surtout aux habitués sans élargir automatiquement vers de nouveaux publics",
              "Elle fait chuter la fréquentation touristique de moitié",
              "Elle empêche les écoles d'organiser des sorties",
              "Elle provoque la fermeture définitive des musées nationaux",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "La gratuité bénéficie d'abord aux visiteurs déjà habitués sans attirer automatiquement les publics éloignés.",
          },
          {
            id: "b2p2-l1-q2",
            prompt: "Quelle utilisation des recettes de billetterie l'économiste préconise-t-il ?",
            options: [
              "Financer la médiation scolaire et des expositions itinérantes en région",
              "Réserver l'accès aux collectionneurs privés",
              "Augmenter uniquement la publicité sur les réseaux sociaux",
              "Remplacer les œuvres originales par des écrans",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Il privilégie l'investissement dans la médiation scolaire et les expositions itinérantes en région.",
          },
        ],
      },
      {
        id: "b2p2-l2",
        title: "Document 2 — Entretien : Préserver la diversité linguistique en science",
        context: "Écoutez une linguiste interrogée sur les publications scientifiques internationales.",
        transcriptFr:
          "Si l'anglais joue un rôle incontestable de langue véhiculaire pour accélérer les échanges scientifiques mondiaux, publier exclusivement dans une seule langue appauvrit la nuance conceptuelle, notamment en sciences humaines et en droit. Selon la chercheuse, traduire et diffuser les résultats en français, en arabe ou en espagnol ne freine pas la recherche : au contraire, cela garantit que les citoyens puissent s'approprier les débats scientifiques qui concernent leur avenir.",
        questions: [
          {
            id: "b2p2-l2-q1",
            prompt: "Quel risque la linguiste associe-t-elle au monolinguisme scientifique ?",
            options: [
              "Un appauvrissement de la nuance conceptuelle, surtout en sciences humaines et en droit",
              "La disparition immédiate des revues anglophones",
              "L'impossibilité de travailler dans un laboratoire",
              "Une baisse de l'intérêt des étudiants pour l'informatique",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Publier dans une seule langue appauvrit la nuance conceptuelle, particulièrement en sciences humaines et en droit.",
          },
          {
            id: "b2p2-l2-q2",
            prompt: "Pourquoi la diffusion multilingue profite-t-elle à la société selon elle ?",
            options: [
              "Elle permet aux citoyens de s'approprier les grands débats scientifiques",
              "Elle interdit toute collaboration internationale",
              "Elle supprime la nécessité d'apprendre des langues étrangères",
              "Elle double la longueur des articles sans raison",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Elle permet aux citoyens de comprendre et de s'approprier les enjeux scientifiques qui touchent leur avenir.",
          },
        ],
      },
    ],
    reading: [
      {
        id: "b2p2-r1",
        title: "Texte 1 — Réinventer les bâtiments industriels plutôt que les démolir",
        sourceLabel: "Architecture · Patrimoine (DELF B2)",
        passageFr:
          "Anciennes filatures transformées en médiathèques, entrepôts portuaires reconvertis en ateliers d'artistes : la réhabilitation du patrimoine industriel s'impose comme une réponse écologique et culturelle majeure. Démolir pour reconstruire à neuf engendre une empreinte carbone considérable, alors que conserver la structure existante valorise la mémoire ouvrière d'un territoire. Certes, ces chantiers exigent une ingéniosité technique supérieure pour isoler de vastes volumes, mais ils confèrent aux quartiers une identité singulière que le béton standardisé peine à reproduire.",
        questions: [
          {
            id: "b2p2-r1-q1",
            prompt: "Quels deux arguments majeurs plaident en faveur de la réhabilitation ?",
            options: [
              "Réduire l'empreinte carbone et préserver la mémoire culturelle d'un territoire",
              "Construire plus vite sans aucune contrainte technique",
              "Éviter d'installer l'électricité dans les nouveaux lieux culturels",
              "Standardiser l'apparence de toutes les villes européennes",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "La réhabilitation évite l'empreinte carbone de la démolition/reconstruction et valorise la mémoire ouvrière locale.",
          },
          {
            id: "b2p2-r1-q2",
            prompt: "Quelle difficulté l'auteur reconnaît-il avec nuance ?",
            options: [
              "La complexité technique pour isoler thermiquement de vastes volumes anciens",
              "Le refus systématique des artistes d'y exposer",
              "L'absence de visiteurs dans les quartiers réhabilités",
              "L'interdiction légale de transformer une ancienne usine",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "Ces chantiers demandent une ingéniosité technique supérieure pour isoler de grands volumes.",
          },
        ],
      },
      {
        id: "b2p2-r2",
        title: "Texte 2 — L'essor de la traduction littéraire : un art de l'équilibre",
        sourceLabel: "Lettres · Critique (DELF B2)",
        passageFr:
          "À l'heure des traducteurs automatiques instantanés, on pourrait croire le métier de traducteur littéraire menacé. Il n'en est rien pour les œuvres exigeantes : traduire un roman ne consiste pas à substituer un mot à un autre, mais à recréer un rythme, une musique et des sous-entendus culturels dans une autre langue. Ce travail d'orfèvre rappelle que chaque langue porte une vision irréductible du monde.",
        questions: [
          {
            id: "b2p2-r2-q1",
            prompt: "Pourquoi la traduction littéraire échappe-t-elle à la simple automatisation ?",
            options: [
              "Parce qu'elle exige de recréer un rythme, une musicalité et des nuances culturelles",
              "Parce que les romans ne contiennent jamais de vocabulaire courant",
              "Parce que les traducteurs automatiques ne fonctionnent pas en français",
              "Parce que les éditeurs refusent d'utiliser des ordinateurs",
            ],
            correctIndex: 0,
            points: 6,
            explanation:
              "Traduire un roman implique de recréer un rythme, une musique et des sous-entendus culturels.",
          },
          {
            id: "b2p2-r2-q2",
            prompt: "Que symbolise ce métier selon la phrase finale ?",
            options: [
              "Le fait que chaque langue incarne une manière singulière de voir le monde",
              "L'inutilité de lire des auteurs étrangers",
              "La supériorité absolue d'une langue unique",
              "La fin prochaine de l'édition imprimée",
            ],
            correctIndex: 0,
            points: 6.5,
            explanation:
              "La conclusion rappelle que chaque langue porte une vision irréductible du monde.",
          },
        ],
      },
    ],
    writing: {
      title: "Production écrite — Contribution à un débat culturel (DELF B2)",
      promptFr:
        "Votre municipalité débat de la gratuité permanente des musées locaux face à la nécessité de financer des ateliers artistiques dans les écoles. Rédigez une lettre argumentée au maire pour présenter les deux points de vue et défendre la politique qui vous paraît la plus équitable. (180 à 250 mots recommandés)",
      promptEn:
        "Your city debates free permanent museum entry vs funding arts workshops in schools. Write a formal argumentative letter to the mayor defending the most equitable policy.",
      minWords: 80,
      targetWords: "180–250 mots",
      keyChecklist: [
        "Registre soutenu et formule d'appel officielle",
        "Analyser les deux priorités avec nuance (Certes... toutefois...)",
        "Défendre une proposition claire et argumentée",
      ],
    },
    speaking: {
      promptId: "delf-b2-ai-culture",
      title: "Production orale — Exposé argumenté (DELF B2)",
      promptFr:
        "Dans un monde de plus en plus connecté et doté d'outils de traduction instantanée, pourquoi reste-t-il indispensable d'apprendre véritablement des langues étrangères ?",
      promptEn:
        "In an age of instant translation tools, why does genuinely learning foreign languages remain indispensable?",
      targetExpressions: [
        "Force est de constater que",
        "Bien que les outils...",
        "En revanche",
        "En définitive",
      ],
    },
  },

  // ======================== DELF A2 PAPER #1 ========================
  {
    id: "delf-a2-paper-1",
    title: "DELF A2 — Examen Complet #1",
    shortLabel: "DELF A2 · Consolidation",
    theme: "Sorties, club de lecture & routine d'apprentissage",
    level: "A2",
    formatLabel: "Format Officiel · 4 Sections · 100 pts",
    estimatedMinutes: 25,
    listening: [
      {
        id: "a2p1-l1",
        title: "Document 1 — Message téléphonique d'un ami",
        context: "Écoutez ce message laissé par Lucas sur votre répondeur.",
        transcriptFr:
          "Salut ! C'est Lucas. Je t'appelle pour samedi soir : finalement, le restaurant italien près de la gare est complet, mais j'ai réservé une table à la crêperie bretonne rue Victor Hugo pour vingt heures. Est-ce que tu peux apporter le livre de français dont tu m'as parlé ? Rappelle-moi si l'horaire te convient. À samedi !",
        questions: [
          {
            id: "a2p1-l1-q1",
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
            id: "a2p1-l1-q2",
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
        id: "a2p1-r1",
        title: "Texte 1 — Annonce : Club de lecture francophone",
        sourceLabel: "Affiche culturelle · A2",
        passageFr:
          "Vous apprenez le français et vous aimez lire ? Le club « Lire Ensemble » se réunit deux samedis par mois à 15 heures au Café des Arts. Chaque participant présente un roman court ou un article qu'il a aimé, autour d'un thé offert par l'association. L'entrée est libre et ouverte dès le niveau A2.",
        questions: [
          {
            id: "a2p1-r1-q1",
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
            id: "a2p1-r1-q2",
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
  if (wordCount >= params.task.minWords * 0.6) score += 2.5;
  if (wordCount >= params.task.minWords) score += 2.5;
  if (wordCount >= params.task.minWords * 1.4) score += 1;

  score += Math.min(5, connectorsFound.length * 1.5);
  score += Math.min(3, grammarFound.length * 1);
  if (accentsFound >= 4) score += 1;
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
