import { EDITO_B1_UNITS } from "./edito-b1-curriculum";
import {
  DRIVE_BOOKS,
  type GrammarMicroCheck,
  type InteractiveLessonContent,
  type InteractiveListeningLab,
  type InteractiveReadingTest,
  type InteractiveSpeakingMiniTask,
  type InteractiveWritingLab,
} from "./interactive-lessons";
import type { PracticeQuestion } from "./types";

export interface EditoB1InteractiveExtension {
  stageId: string;
  workbookRefs: Array<{ title: string; chapterHint: string; url: string }>;
  grammarMicroChecks: GrammarMicroCheck[];
  listeningLab: InteractiveListeningLab;
  readingTest: InteractiveReadingTest;
  writingLab: InteractiveWritingLab;
  speakingMiniTask: InteractiveSpeakingMiniTask;
  extraWorkbookQuestions: PracticeQuestion[];
}

export const EDITO_B1_EXTENSIONS_PART1: EditoB1InteractiveExtension[] = [
  // ==================== UNITÉ 1 · VIVRE ENSEMBLE ====================
  {
    stageId: "stage-edito-b1-u1",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "Le subjonctif présent & la négation / restriction",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.vocabulaireProgInter.title,
        chapterHint: "Le logement, la colocation & la vie de quartier",
        url: DRIVE_BOOKS.vocabulaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.modernFrenchGrammarWb.title,
        chapterHint: "Functions · Obligation, Permission & Advice",
        url: DRIVE_BOOKS.modernFrenchGrammarWb.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u1-mc1",
        prompt: "Conjuguez « participer » au subjonctif présent après « il faut que » :",
        sentence: "Pour adhérer à la coopérative La Louve, il faut que chaque membre ________ trois heures par mois.",
        options: ["participe", "participait", "participera"],
        correctIndex: 0,
        explanation: "Après « il faut que », on utilise le subjonctif présent : « que chaque membre participe ».",
      },
      {
        id: "u1-mc2",
        prompt: "Choisissez la restriction correcte signifiant « seulement » :",
        sentence: "Dans cette épicerie solidaire, on ________ achète ________ des produits locaux.",
        options: ["ne … plus", "n' … que", "ne … jamais"],
        correctIndex: 1,
        explanation: "« Ne… que » exprime la restriction (« seulement »).",
      },
    ],
    listeningLab: {
      title: "Bienvenue au supermarché coopératif La Louve",
      context: "Entretien radio sur la vie collective dans le 18e arrondissement de Paris",
      sourceBook: "Édito B1 · Unité 1 (p. 12–13) & DELF B1 CO",
      transcript: [
        {
          speaker: "Animatrice",
          textFr: "Bonjour Thomas ! Vous êtes membre de La Louve, le premier supermarché coopératif de Paris. Comment fonctionne ce lieu ?",
        },
        {
          speaker: "Thomas",
          textFr: "C'est très simple : ici, il n'y a pas de clients ordinaires, il n'y a que des coopérateurs. Pour faire ses courses, il faut que chacun travaille trois heures toutes les quatre semaines.",
        },
        {
          speaker: "Animatrice",
          textFr: "Et qu'est-ce que cela change concrètement pour les habitants du quartier ?",
        },
        {
          speaker: "Thomas",
          textFr: "D'abord, les prix sont 20 à 40 % moins élevés parce qu'il y a très peu de frais de personnel. Mais surtout, on connaît ses voisins et on choisit ensemble des produits biologiques et responsables !",
        },
      ],
      questions: [
        {
          id: "u1-l1",
          prompt: "Quelle condition obligatoire faut-il respecter pour faire ses courses à La Louve ?",
          options: [
            "Habiter uniquement dans le 18e arrondissement",
            "Travailler trois heures toutes les quatre semaines",
            "Acheter un panier minimum de 100 euros",
          ],
          correctIndex: 1,
          explanation: "Thomas explique : « il faut que chacun travaille trois heures toutes les quatre semaines. »",
        },
        {
          id: "u1-l2",
          prompt: "Pourquoi les prix sont-ils plus bas que dans un magasin classique ?",
          options: [
            "Grâce aux subventions de la mairie",
            "Parce que les produits viennent de l'étranger",
            "Parce qu'il y a très peu de frais de personnel",
          ],
          correctIndex: 2,
          explanation: "Les membres participent au fonctionnement, ce qui réduit fortement les frais de personnel.",
        },
        {
          id: "u1-l3",
          prompt: "Quel bénéfice social Thomas souligne-t-il en plus des prix ?",
          options: [
            "Connaître ses voisins et choisir ensemble les produits",
            "Se faire livrer gratuitement à domicile",
            "Avoir une salle de sport dans le quartier",
          ],
          correctIndex: 0,
          explanation: "Il insiste sur le lien social : « on connaît ses voisins et on choisit ensemble des produits biologiques et responsables. »",
        },
      ],
    },
    readingTest: {
      title: "La colocation intergénérationnelle : un remède contre l'isolement",
      genre: "Article de société (Édito B1 · Unité 1)",
      sourceBook: "Édito B1 · Unité 1 + Vocabulaire Progressif Intermédiaire",
      paragraphs: [
        "Face à la flambée des loyers dans les grandes villes françaises, de plus en plus d'étudiants choisissent la colocation intergénérationnelle. Le principe est simple : un senior disposant d'une chambre libre héberge un jeune gratuitement ou contre une participation modeste, à condition qu'il assure une présence bienveillante le soir.",
        "« Avant l'arrivée de Samira, je ne parlais presque à personne pendant la semaine », confie Henri, 79 ans, à Bordeaux. « Aujourd'hui, il vaut mieux que nous fixions quelques règles claires dès le départ — sur les horaires et le partage de la cuisine — mais ce quotidien partagé nous rassure tous les deux. »",
      ],
      glossary: [
        { term: "la flambée des loyers", meaningEn: "soaring / skyrocketing rents" },
        { term: "héberger", meaningEn: "to host / provide lodging to" },
        { term: "une présence bienveillante", meaningEn: "a caring, reassuring presence" },
        { term: "l'isolement", meaningEn: "loneliness / isolation" },
        { term: "fixer des règles", meaningEn: "to set ground rules" },
      ],
      trueFalseItems: [
        {
          id: "u1-tf1",
          statement: "Dans une colocation intergénérationnelle, l'étudiant paie toujours un loyer très élevé.",
          isTrue: false,
          justificationQuote: "« un senior disposant d'une chambre libre héberge un jeune gratuitement ou contre une participation modeste »",
          explanation: "Faux : le logement est gratuit ou à tarif très réduit en échange d'une présence le soir.",
        },
        {
          id: "u1-tf2",
          statement: "Henri pense qu'il est préférable de définir des règles communes dès le début.",
          isTrue: true,
          justificationQuote: "« il vaut mieux que nous fixions quelques règles claires dès le départ »",
          explanation: "Vrai : il recommande de clarifier les horaires et l'usage de la cuisine dès le départ.",
        },
      ],
      mcqItems: [
        {
          id: "u1-r1",
          prompt: "Quelle cause principale pousse les étudiants vers ce mode de logement ?",
          options: [
            "La hausse importante des loyers en ville",
            "L'interdiction des résidences universitaires",
            "L'envie de quitter Bordeaux",
          ],
          correctIndex: 0,
          explanation: "Première phrase : « Face à la flambée des loyers dans les grandes villes françaises… »",
        },
        {
          id: "u1-r2",
          prompt: "Que ressent Henri depuis l'arrivée de Samira ?",
          options: [
            "Il trouve la cohabitation trop bruyante",
            "Il se sent rassuré et moins seul au quotidien",
            "Il regrette de ne plus utiliser sa cuisine",
          ],
          correctIndex: 1,
          explanation: "Il explique qu'avant il ne parlait presque à personne, et que ce quotidien partagé les rassure tous les deux.",
        },
      ],
    },
    writingLab: {
      taskType: "Message sur un forum étudiant — DELF B1 (120–150 mots)",
      sourceBook: "Édito B1 Unité 1 + Modern French Grammar WB (Advice & Rules)",
      promptFr:
        "Un étudiant étranger arrive en France et hésite entre vivre seul en studio ou tenter une colocation. Répondez-lui sur le forum : donnez votre avis, présentez les avantages et les règles indispensables pour bien vivre ensemble en utilisant au moins deux verbes au subjonctif présent (il faut que / il vaut mieux que).",
      promptHint: "Objectif DELF B1 : ≥ 120 mots, subjonctif présent (soit, fasse, respecte, partage…), 3+ connecteurs.",
      minWords: 120,
      targetGrammarLabel: "Subjonctif présent (il faut que / il vaut mieux que + subjonctif) & ne… que",
      targetGrammarPatterns: [
        "(il faut que|il vaut mieux que|je conseille que|il est important que)\\s+[a-zà-ÿ'\\s]+",
        "(ne\\s+[a-zà-ÿ']+\\s+que|n'[a-zà-ÿ']+\\s+que|soit|fasse|puisse|ait|respecte|partage|discute)",
      ],
      connectorChips: [
        { label: "À mon avis,", insertText: "À mon avis, ", category: "Opinion" },
        { label: "Il faut que…", insertText: "Il faut que chacun ", category: "Structure" },
        { label: "Il vaut mieux que…", insertText: "Il vaut mieux que vous ", category: "Opinion" },
        { label: "Cependant,", insertText: "Cependant, ", category: "Contraste" },
        { label: "D'une part,", insertText: "D'une part, ", category: "Structure" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Bonjour !\n\nÀ mon avis, la colocation est une excellente expérience quand on arrive dans un nouveau pays. D'une part, cela permet de réduire considérablement le loyer et de ne pas se sentir isolé. On rencontre des personnes différentes et on pratique le français au quotidien.\n\nCependant, vivre ensemble demande un peu d'organisation. Il faut que tous les colocataires respectent le calme le soir et participent aux tâches ménagères. De plus, il vaut mieux que vous discutiez franchement dès le premier jour des courses et des invités afin d'éviter les malentendus.\n\nEn conclusion, si tu choisis des colocataires qui partagent ton rythme de vie, cette aventure ne t'apportera que de beaux souvenirs !",
    },
    speakingMiniTask: {
      title: "Fixer les règles d'une colocation",
      delfPart: "Exercice en interaction (DELF B1 Partie 2)",
      roleplayScenario:
        "Vous venez d'emménager avec un(e) colocataire francophone. Discutez calmement pour fixer les règles de vie commune (ménage, bruit, invités) avec « il faut que » / « il vaut mieux que ».",
      aiOpeningFr:
        "Salut ! Je suis ravi qu'on partage cet appartement. Comme on commence cette colocation ensemble, quelles règles aimerais-tu qu'on mette en place pour que tout se passe bien ?",
      aiFollowUpFr:
        "C'est très clair ! Et si l'un de nous veut inviter des amis le week-end, comment proposes-tu qu'on s'organise ?",
      targetExpressions: [
        "Il faut que nous respections…",
        "Il vaut mieux que chacun fasse…",
        "Je propose qu'on s'avertisse à l'avance",
        "L'essentiel, c'est le respect mutuel",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u1-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Subjonctif irrégulier (pouvoir)",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Complétez avec la forme correcte au subjonctif présent :",
        frenchContext: "« Il est essentiel que nous ________ dialoguer calmement avec nos voisins. »",
        options: ["pouvons", "puissions", "pourrons", "pouvions"],
        acceptedAnswers: ["puissions"],
        displayAnswer: "puissions",
        explanation: "« Il est essentiel que » appelle le subjonctif présent ; « pouvoir » a un radical irrégulier « puiss- » → « que nous puissions ».",
      },
      {
        id: "u1-wb-extra2",
        type: "typing",
        skill: "Vocabulary",
        level: "B1",
        topic: "Préfixes privatifs (in-/im-/il-/ir-)",
        sourceBook: "Vocabulaire Progressif Intermédiaire",
        prompt: "Tapez le contraire de « responsable » en ajoutant le préfixe privatif correct :",
        frenchContext: "« Laisser ses déchets dans l'escalier est un comportement ________. »",
        acceptedAnswers: ["irresponsable"],
        displayAnswer: "irresponsable",
        explanation: "Devant la lettre « r », le préfixe privatif devient « ir- » → « irresponsable ».",
      },
    ],
  },

  // ==================== UNITÉ 2 · LE GOÛT DES NÔTRES ====================
  {
    stageId: "stage-edito-b1-u2",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "Passé composé, Imparfait & Indicateurs de temps (il y a, depuis, pendant)",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.vocabulaireProgInter.title,
        chapterHint: "La cuisine, la gastronomie & les liens familiaux",
        url: DRIVE_BOOKS.vocabulaireProgInter.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u2-mc1",
        prompt: "Choisissez l'indicateur de temps exact pour une durée toujours en cours :",
        sentence: "Ma grand-mère prépare cette tarte aux pommes ________ quarante ans.",
        options: ["il y a", "depuis", "dans"],
        correctIndex: 1,
        explanation: "« Depuis » + présent exprime une action commencée dans le passé qui continue aujourd'hui.",
      },
      {
        id: "u2-mc2",
        prompt: "Accord du verbe pronominal au passé composé :",
        sentence: "Hier, mes parents se sont ________ de leur premier dîner en famille.",
        options: ["souvenu", "souvenus", "souvenues"],
        correctIndex: 1,
        explanation: "« Se souvenir » est essentiellement pronominal : il s'accorde avec le sujet masculin pluriel « mes parents » → « souvenus ».",
      },
    ],
    listeningLab: {
      title: "Le carnet de recettes de ma grand-mère",
      context: "Chronique culturelle sur la transmission culinaire en famille",
      sourceBook: "Édito B1 · Unité 2 (p. 27–32) & DELF B1 CO",
      transcript: [
        {
          speaker: "Journaliste",
          textFr: "Aujourd'hui dans « Mémoire de saveurs », nous recevons Yasmine, qui vient de publier un livre consacré aux recettes de sa famille.",
        },
        {
          speaker: "Yasmine",
          textFr: "En fait, l'idée est née il y a trois ans. Pendant toute mon enfance, ma grand-mère cuisinait des plats délicieux sans jamais peser les ingrédients ! Un dimanche, nous nous sommes assises ensemble dans sa cuisine et j'ai tout noté.",
        },
        {
          speaker: "Journaliste",
          textFr: "Qu'est-ce que ce travail de mémoire vous a appris ?",
        },
        {
          speaker: "Yasmine",
          textFr: "J'ai compris que chaque plat racontait un voyage ou une fête. Depuis la sortie du livre, des dizaines de lecteurs m'écrivent pour partager leurs propres souvenirs autour de la table.",
        },
      ],
      questions: [
        {
          id: "u2-l1",
          prompt: "Quand l'idée du livre de Yasmine est-elle née ?",
          options: ["Il y a dix ans", "Il y a trois ans", "L'année dernière"],
          correctIndex: 1,
          explanation: "Yasmine dit clairement : « l'idée est née il y a trois ans. »",
        },
        {
          id: "u2-l2",
          prompt: "Quelle était l'habitude particulière de sa grand-mère en cuisine ?",
          options: [
            "Elle cuisinait sans jamais peser les ingrédients",
            "Elle achetait toujours des plats préparés",
            "Elle écrivait toutes ses recettes sur ordinateur",
          ],
          correctIndex: 0,
          explanation: "« ma grand-mère cuisinait des plats délicieux sans jamais peser les ingrédients ! »",
        },
        {
          id: "u2-l3",
          prompt: "Comment les lecteurs réagissent-ils depuis la publication ?",
          options: [
            "Ils demandent des recettes plus rapides",
            "Ils partagent leurs propres souvenirs culinaires avec elle",
            "Ils critiquent la longueur du livre",
          ],
          correctIndex: 1,
          explanation: "« des dizaines de lecteurs m'écrivent pour partager leurs propres souvenirs autour de la table. »",
        },
      ],
    },
    readingTest: {
      title: "Le repas gastronomique des Français, patrimoine immatériel",
      genre: "Article culturel (Édito B1 · Unité 2)",
      sourceBook: "Édito B1 · Unité 2 + Vocabulaire Progressif Intermédiaire",
      paragraphs: [
        "En 2010, l'UNESCO a inscrit le repas gastronomique des Français au patrimoine culturel immatériel de l'humanité. Contrairement à ce que l'on imagine parfois, il ne s'agit pas uniquement de restaurants étoilés, mais surtout d'une pratique sociale festive destinée à célébrer les moments importants de la vie.",
        "Ce rituel commence par le plaisir de choisir de bons produits de saison au marché, puis se prolonge autour d'une table soigneusement dressée. On prend le temps de goûter, d'échanger des souvenirs et de transmettre un savoir-faire d'une génération à l'autre. Pendant plusieurs heures, la conversation compte presque autant que les saveurs.",
      ],
      glossary: [
        { term: "le patrimoine immatériel", meaningEn: "intangible cultural heritage" },
        { term: "un restaurant étoilé", meaningEn: "a Michelin-starred restaurant" },
        { term: "des produits de saison", meaningEn: "seasonal ingredients/produce" },
        { term: "un savoir-faire", meaningEn: "craftsmanship / know-how" },
        { term: "une table dressée", meaningEn: "a set dining table" },
      ],
      trueFalseItems: [
        {
          id: "u2-tf1",
          statement: "Le classement de l'UNESCO concerne exclusivement les grands restaurants de luxe.",
          isTrue: false,
          justificationQuote: "« il ne s'agit pas uniquement de restaurants étoilés, mais surtout d'une pratique sociale festive »",
          explanation: "Faux : il célèbre surtout le partage social et familial autour de la table.",
        },
        {
          id: "u2-tf2",
          statement: "La discussion et le partage jouent un rôle central durant ce repas.",
          isTrue: true,
          justificationQuote: "« Pendant plusieurs heures, la conversation compte presque autant que les saveurs. »",
          explanation: "Vrai : la convivialité et l'échange sont au cœur de cette tradition.",
        },
      ],
      mcqItems: [
        {
          id: "u2-r1",
          prompt: "Par quelle étape commence généralement ce rituel ?",
          options: [
            "Par le choix de produits de saison au marché",
            "Par une commande sur une application",
            "Par un discours officiel",
          ],
          correctIndex: 0,
          explanation: "« Ce rituel commence par le plaisir de choisir de bons produits de saison au marché. »",
        },
        {
          id: "u2-r2",
          prompt: "Que transmet-on d'une génération à l'autre selon l'article ?",
          options: [
            "Un savoir-faire et des souvenirs",
            "Uniquement des menus anciens",
            "Des règles strictes de silence",
          ],
          correctIndex: 0,
          explanation: "« d'échanger des souvenirs et de transmettre un savoir-faire d'une génération à l'autre. »",
        },
      ],
    },
    writingLab: {
      taskType: "Récit personnel & Souvenir — DELF B1 (130–160 mots)",
      sourceBook: "Édito B1 Unité 2 + Grammaire Progressive (Indicateurs de temps)",
      promptFr:
        "Le magazine « Saveurs du Monde » lance un concours : racontez un repas de famille ou une tradition culinaire de votre pays qui vous tient à cœur. Utilisez le passé composé, l'imparfait et au moins deux marqueurs de temps (depuis, pendant, il y a).",
      promptHint: "Objectif : ≥ 130 mots, passé composé + imparfait + 2 marqueurs temporels (depuis / pendant / il y a).",
      minWords: 130,
      targetGrammarLabel: "Passé composé / Imparfait + Indicateurs de temps (depuis, pendant, il y a)",
      targetGrammarPatterns: [
        "\\b(depuis|pendant|il y a)\\b",
        "(j'ai|nous avons|était|préparait|réunissions|avons partagé|s'est)",
      ],
      connectorChips: [
        { label: "Il y a quelques années,", insertText: "Il y a quelques années, ", category: "Structure" },
        { label: "Pendant toute mon enfance,", insertText: "Pendant toute mon enfance, ", category: "Structure" },
        { label: "Depuis ce jour,", insertText: "Depuis ce jour, ", category: "Structure" },
        { label: "De plus,", insertText: "De plus, ", category: "Structure" },
        { label: "Pourtant,", insertText: "Pourtant, ", category: "Contraste" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Pendant toute mon enfance, les vendredis chez ma grand-mère étaient mes moments préférés de la semaine. Dès le matin, toute la maison sentait les épices chaudes et le pain frais. Ma grand-mère cuisinait pendant des heures avec patience tandis que mes cousins jouaient dans le salon.\n\nIl y a deux ans, à l'occasion d'une grande fête familiale, elle m'a proposé de préparer le plat traditionnel avec elle. Je me suis concentrée sur chaque geste et nous avons beaucoup ri ensemble. Quand toute la famille s'est assise autour de la table, tout le monde a applaudi notre repas.\n\nDepuis ce jour, je prépare cette recette chaque mois pour mes proches. En conclusion, la cuisine n'est pas seulement une question de goût : c'est un pont vivant entre les générations.",
    },
    speakingMiniTask: {
      title: "Présenter une tradition culinaire de son pays",
      delfPart: "Entretien dirigé & Monologue (DELF B1 Partie 1–2)",
      roleplayScenario:
        "Un ami français s'intéresse aux traditions gastronomiques de votre pays. Racontez un plat ou un repas de fête qui vous rappelle votre enfance.",
      aiOpeningFr:
        "J'adore découvrir les traditions culinaires d'ailleurs ! Y a-t-il un plat ou un repas de famille qui compte beaucoup pour toi ?",
      aiFollowUpFr:
        "Ça donne vraiment envie ! Est-ce que tu sais le préparer toi-même aujourd'hui, et à quelle occasion le partagez-vous ?",
      targetExpressions: [
        "Pendant mon enfance, nous avions l'habitude de…",
        "Il y a quelques années, j'ai appris à…",
        "Depuis toujours, ce plat symbolise…",
        "C'est un moment de convivialité",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u2-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Durée achevée vs en cours",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Complétez avec l'indicateur temporel correct :",
        frenchContext: "« Ce chef a travaillé à Lyon ________ cinq ans, puis il a ouvert son propre bistrot. »",
        options: ["depuis", "pendant", "il y a", "dans"],
        acceptedAnswers: ["pendant"],
        displayAnswer: "pendant",
        explanation: "L'action est terminée et sa durée est précisée → « pendant cinq ans ».",
      },
      {
        id: "u2-wb-extra2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Accord pronominal sans COD",
        sourceBook: "Modern French Grammar Workbook · Verb Group",
        prompt: "Tapez le participe passé de « téléphoner » (attention : COI !) :",
        frenchContext: "« Les deux sœurs se sont ________ tous les soirs pendant les vacances. »",
        acceptedAnswers: ["téléphoné"],
        displayAnswer: "téléphoné",
        explanation: "On téléphone À quelqu'un (« se » = COI) : pas d'accord → « téléphoné ».",
      },
    ],
  },

  // ==================== UNITÉ 3 · TRAVAILLER AUTREMENT ====================
  {
    stageId: "stage-edito-b1-u3",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "Les pronoms relatifs (qui, que, dont, où) & le but",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.modernFrenchGrammarWb.title,
        chapterHint: "Functions · Expressing Purpose & Stating an Opinion",
        url: DRIVE_BOOKS.modernFrenchGrammarWb.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u3-mc1",
        prompt: "Choisissez le pronom relatif pour un verbe suivi de « de » (parler de / avoir besoin de) :",
        sentence: "Voici le projet innovant ________ toute notre équipe est fière.",
        options: ["que", "dont", "où"],
        correctIndex: 1,
        explanation: "On dit « être fier DE quelque chose » → pronom relatif « dont ».",
      },
      {
        id: "u3-mc2",
        prompt: "Exprimez le but avec deux sujets différents (l'entreprise ≠ les salariés) :",
        sentence: "L'entreprise propose le télétravail ________ les salariés gagnent du temps.",
        options: ["pour", "afin de", "pour que"],
        correctIndex: 2,
        explanation: "Deux sujets différents → « pour que / afin que + subjonctif » (alors que « pour / afin de » demande un infinitif avec le même sujet).",
      },
    ],
    listeningLab: {
      title: "Nomade digital : liberté ou nouveau stress ?",
      context: "Débat radio autour des nouvelles formes de travail à distance",
      sourceBook: "Édito B1 · Unité 3 (p. 43–52) & DELF B1 CO",
      transcript: [
        {
          speaker: "Présentateur",
          textFr: "Claire, vous êtes graphiste indépendante et vous travaillez depuis un espace de coworking à Lisbonne. Pourquoi avez-vous quitté votre bureau à Paris ?",
        },
        {
          speaker: "Claire",
          textFr: "Je perdais deux heures par jour dans les transports ! J'ai choisi ce mode de vie afin de mieux équilibrer mon travail et ma vie personnelle. Le lieu où je travaille aujourd'hui est très stimulant.",
        },
        {
          speaker: "Présentateur",
          textFr: "Est-ce que tout est parfait, ou y a-t-il aussi des difficultés ?",
        },
        {
          speaker: "Claire",
          textFr: "Le principal défi dont personne ne parle assez, c'est de savoir déconnecter le soir. Il faut une vraie discipline pour que le travail n'envahisse pas tout le week-end.",
        },
      ],
      questions: [
        {
          id: "u3-l1",
          prompt: "Quelle raison principale a poussé Claire à quitter son bureau parisien ?",
          options: [
            "Elle perdait deux heures par jour dans les transports",
            "Son entreprise a fermé ses locaux",
            "Elle voulait changer de métier",
          ],
          correctIndex: 0,
          explanation: "Claire explique qu'elle perdait deux heures par jour dans les transports et voulait un meilleur équilibre.",
        },
        {
          id: "u3-l2",
          prompt: "Où travaille-t-elle actuellement ?",
          options: [
            "Uniquement depuis sa chambre d'hôtel",
            "Dans un espace de coworking à Lisbonne",
            "Dans une agence de publicité à Lyon",
          ],
          correctIndex: 1,
          explanation: "Le présentateur précise : « depuis un espace de coworking à Lisbonne ».",
        },
        {
          id: "u3-l3",
          prompt: "Quelle difficulté majeure Claire mentionne-t-elle ?",
          options: [
            "Le manque de connexion Internet",
            "La difficulté à déconnecter le soir et le week-end",
            "L'absence totale de collègues",
          ],
          correctIndex: 1,
          explanation: "« Le principal défi dont personne ne parle assez, c'est de savoir déconnecter le soir. »",
        },
      ],
    },
    readingTest: {
      title: "La semaine de quatre jours séduit de nouvelles entreprises",
      genre: "Article économique (Édito B1 · Unité 3)",
      sourceBook: "Édito B1 · Unité 3 + Vocabulaire Progressif (Le travail)",
      paragraphs: [
        "Tester la semaine de quatre jours sans baisse de salaire : l'idée, qui semblait utopique il y a dix ans, gagne aujourd'hui du terrain en Europe. Plusieurs PME françaises ont réorganisé leurs réunions afin que leurs équipes puissent concentrer leur travail sur quatre journées efficaces.",
        "Les premiers bilans sont encourageants : les salariés dont la semaine est allégée déclarent être moins fatigués et plus créatifs. Néanmoins, certains secteurs comme la santé ou le commerce soulignent qu'un tel modèle est difficile à appliquer sans recruter davantage de personnel.",
      ],
      glossary: [
        { term: "gagner du terrain", meaningEn: "to gain ground / become more widespread" },
        { term: "une PME", meaningEn: "SME (small or medium-sized business)" },
        { term: "un bilan", meaningEn: "an assessment / outcome report" },
        { term: "allégé(e)", meaningEn: "lightened / reduced" },
        { term: "recruter", meaningEn: "to hire / recruit" },
      ],
      trueFalseItems: [
        {
          id: "u3-tf1",
          statement: "Dans ces expériences, la semaine de quatre jours s'accompagne d'une réduction de salaire.",
          isTrue: false,
          justificationQuote: "« Tester la semaine de quatre jours sans baisse de salaire »",
          explanation: "Faux : le texte précise dès le début « sans baisse de salaire ».",
        },
        {
          id: "u3-tf2",
          statement: "Ce modèle s'applique aussi facilement dans les hôpitaux que dans les bureaux.",
          isTrue: false,
          justificationQuote: "« certains secteurs comme la santé ou le commerce soulignent qu'un tel modèle est difficile à appliquer sans recruter davantage »",
          explanation: "Faux : la santé et le commerce nécessitent du personnel supplémentaire pour fonctionner.",
        },
      ],
      mcqItems: [
        {
          id: "u3-r1",
          prompt: "Comment les PME ont-elles réussi à libérer une journée ?",
          options: [
            "En supprimant les vacances d'été",
            "En réorganisant leurs réunions pour travailler plus efficacement",
            "En fermant leurs bureaux deux mois par an",
          ],
          correctIndex: 1,
          explanation: "« ont réorganisé leurs réunions afin que leurs équipes puissent concentrer leur travail sur quatre journées efficaces. »",
        },
        {
          id: "u3-r2",
          prompt: "Quel effet positif les salariés observent-ils ?",
          options: [
            "Moins de fatigue et plus de créativité",
            "Des trajets en train gratuits",
            "Une augmentation immédiate de 30 %",
          ],
          correctIndex: 0,
          explanation: "« déclarent être moins fatigués et plus créatifs. »",
        },
      ],
    },
    writingLab: {
      taskType: "Courriel professionnel à sa direction — DELF B1 (130–160 mots)",
      sourceBook: "Édito B1 Unité 3 + Modern French Grammar WB (Purpose & Workplace)",
      promptFr:
        "Vous travaillez dans une entreprise francophone. Écrivez un courriel poli à votre responsable pour proposer deux jours de télétravail par semaine. Expliquez vos objectifs avec « afin de / pour que » et utilisez au moins un pronom relatif (qui, que, dont, où).",
      promptHint: "Objectif : ≥ 130 mots, registre poli (« Madame / Monsieur »), expression du but + pronom relatif.",
      minWords: 130,
      targetGrammarLabel: "Expression du but (afin de / pour que + subjonctif) & Pronoms relatifs (dont / où)",
      targetGrammarPatterns: [
        "(afin de|afin que|pour que|dans le but de)",
        "\\b(dont|où|qui|que)\\b",
      ],
      connectorChips: [
        { label: "Tout d'abord,", insertText: "Tout d'abord, ", category: "Structure" },
        { label: "Afin de…", insertText: "afin de ", category: "Cause/But" },
        { label: "Pour que…", insertText: "pour que ", category: "Cause/But" },
        { label: "De plus,", insertText: "De plus, ", category: "Structure" },
        { label: "Cependant,", insertText: "Cependant, ", category: "Contraste" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Madame la Directrice,\n\nJe me permets de vous écrire afin de vous proposer une nouvelle organisation du travail pour notre équipe. Tout d'abord, la mise en place de deux jours de télétravail par semaine nous permettrait de réduire le temps de transport dont plusieurs collègues souffrent chaque matin.\n\nDe plus, ce rythme hybride offrirait un environnement calme où chacun pourrait avancer sur les dossiers complexes. Cependant, je suis consciente qu'il est essentiel de garder une bonne cohésion : nous pourrions maintenir nos réunions hebdomadaires en présentiel pour que la communication reste fluide.\n\nJe reste à votre disposition pour en discuter cette semaine.\n\nBien cordialement,\nAmira",
    },
    speakingMiniTask: {
      title: "Défendre le télétravail face à son manager",
      delfPart: "Exercice en interaction (DELF B1 Partie 2)",
      roleplayScenario:
        "Votre manager hésite à autoriser le télétravail deux jours par semaine. Présentez vos arguments avec calme et rassurez-le sur l'organisation de l'équipe.",
      aiOpeningFr:
        "Bonjour Amira. J'ai lu votre demande concernant le télétravail. Honnêtement, je crains que l'esprit d'équipe ne diminue si tout le monde reste chez soi. Qu'en pensez-vous ?",
      aiFollowUpFr:
        "C'est un bon point. Comment ferions-nous concrètement pour que les projets urgents avancent sans retard ?",
      targetExpressions: [
        "Je comprends votre inquiétude, cependant…",
        "Le télétravail permet afin de gagner en concentration",
        "Pour que l'équipe reste soudée, nous pourrions…",
        "C'est une organisation dont tout le monde bénéficie",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u3-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Pronom relatif « où » (lieu et temps)",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Complétez avec le pronom relatif approprié :",
        frenchContext: "« Je me souviens très bien du jour ________ j'ai signé mon premier contrat. »",
        options: ["que", "dont", "où", "qui"],
        acceptedAnswers: ["où"],
        displayAnswer: "où",
        explanation: "« Où » s'emploie aussi pour un complément de temps (le jour où, l'année où, le moment où).",
      },
      {
        id: "u3-wb-extra2",
        type: "typing",
        skill: "Vocabulary",
        level: "B1",
        topic: "Expression du but (infinitif)",
        sourceBook: "Modern French Grammar Workbook · Purpose",
        prompt: "Complétez avec la locution de but suivie d'un infinitif (2 mots) :",
        frenchContext: "« Elle a suivi une formation ________ maîtriser de nouveaux outils numériques. »",
        acceptedAnswers: ["afin de", "pour"],
        displayAnswer: "afin de",
        explanation: "Avec le même sujet dans les deux parties de la phrase, on utilise « afin de + infinitif » (ou « pour + infinitif »).",
      },
    ],
  },

  // ==================== UNITÉ 4 · DATE LIMITE DE CONSOMMATION ====================
  {
    stageId: "stage-edito-b1-u4",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "Indicatif vs Subjonctif (opinion) & Comparatif / Superlatif",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.vocabulaireProgInter.title,
        chapterHint: "Les courses, la consommation & l'anti-gaspillage",
        url: DRIVE_BOOKS.vocabulaireProgInter.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u4-mc1",
        prompt: "Opinion à la forme négative → indicatif ou subjonctif ?",
        sentence: "Je ne pense pas que le plastique à usage unique ________ indispensable.",
        options: ["est", "soit", "sera"],
        correctIndex: 1,
        explanation: "« Je pense que » affirmatif → indicatif (« est »), mais « Je ne pense pas que » (négatif = doute) → subjonctif (« soit »).",
      },
      {
        id: "u4-mc2",
        prompt: "Place de l'adjectif et changement de sens :",
        sentence: "Dans ce marché, on achète directement auprès d'un ________ producteur (un producteur de qualité).",
        options: ["grand", "ancien", "propre"],
        correctIndex: 0,
        explanation: "« Un grand producteur » (avant le nom) évoque l'importance/la qualité ; « un homme grand » (après) évoque la taille physique.",
      },
    ],
    listeningLab: {
      title: "Vente en vrac et anti-gaspillage au supermarché",
      context: "Reportage auprès de clients dans une épicerie zéro déchet",
      sourceBook: "Édito B1 · Unité 4 (p. 59–66) & DELF B1 CO",
      transcript: [
        {
          speaker: "Reporter",
          textFr: "Bonjour Madame ! Vous venez faire vos courses avec vos propres bocaux en verre. Pourquoi préférez-vous la vente en vrac ?",
        },
        {
          speaker: "Cliente",
          textFr: "Parce que je n'achète que la quantité exacte dont j'ai besoin ! Avant, je jetais souvent des pâtes ou des épices. Aujourd'hui, mes poubelles sont deux fois moins pleines qu'avant.",
        },
        {
          speaker: "Reporter",
          textFr: "Pensez-vous que ce mode de consommation coûte plus cher ?",
        },
        {
          speaker: "Cliente",
          textFr: "Je ne crois pas que ce soit plus cher sur le mois, car on évite les achats inutiles et on ne paie plus pour des emballages jetables.",
        },
      ],
      questions: [
        {
          id: "u4-l1",
          prompt: "Qu'apporte la cliente pour faire ses courses ?",
          options: [
            "Des sacs en plastique neufs",
            "Ses propres bocaux en verre",
            "Des boîtes en carton du magasin",
          ],
          correctIndex: 1,
          explanation: "Le reporter précise : « avec vos propres bocaux en verre ».",
        },
        {
          id: "u4-l2",
          prompt: "Quel résultat concret a-t-elle constaté chez elle ?",
          options: [
            "Ses poubelles sont deux fois moins pleines qu'avant",
            "Elle passe deux fois plus de temps à cuisiner",
            "Elle ne mange plus de pâtes",
          ],
          correctIndex: 0,
          explanation: "« Aujourd'hui, mes poubelles sont deux fois moins pleines qu'avant. »",
        },
        {
          id: "u4-l3",
          prompt: "Que pense-t-elle du budget mensuel avec le vrac ?",
          options: [
            "C'est réservé aux très hauts revenus",
            "Elle ne croit pas que ce soit plus cher car on évite les achats inutiles",
            "Elle dépense le double chaque semaine",
          ],
          correctIndex: 1,
          explanation: "« Je ne crois pas que ce soit plus cher sur le mois, car on évite les achats inutiles. »",
        },
      ],
    },
    readingTest: {
      title: "Comprendre les dates de péremption pour moins gaspiller",
      genre: "Guide pratique consommateur (Édito B1 · Unité 4)",
      sourceBook: "Édito B1 · Unité 4 + Vocabulaire Progressif",
      paragraphs: [
        "Chaque année, des millions de tonnes d'aliments encore comestibles finissent à la poubelle à cause d'une confusion entre deux mentions inscrites sur les emballages. La DLC (« À consommer jusqu'au ») concerne les produits frais et fragiles comme la viande ou les yaourts : la dépasser peut présenter un risque pour la santé.",
        "En revanche, la DDM (« À consommer de préférence avant le ») s'applique aux produits secs comme le riz, le chocolat ou le café. Passé cette date, l'aliment perd peut-être un peu de son arôme, mais il reste parfaitement sain. Observer, sentir et goûter constitue souvent le meilleur réflexe avant de jeter.",
      ],
      glossary: [
        { term: "comestible", meaningEn: "edible / safe to eat" },
        { term: "la date de péremption", meaningEn: "expiration date" },
        { term: "un emballage", meaningEn: "packaging" },
        { term: "en revanche", meaningEn: "on the other hand / by contrast" },
        { term: "le réflexe", meaningEn: "habit / instinct" },
      ],
      trueFalseItems: [
        {
          id: "u4-tf1",
          statement: "Un paquet de riz dont la DDM est dépassée devient immédiatement dangereux pour la santé.",
          isTrue: false,
          justificationQuote: "« Passé cette date, l'aliment perd peut-être un peu de son arôme, mais il reste parfaitement sain. »",
          explanation: "Faux : la DDM concerne la qualité gustative, l'aliment reste consommable sans danger.",
        },
        {
          id: "u4-tf2",
          statement: "Il faut respecter strictement la DLC sur les produits frais comme la viande.",
          isTrue: true,
          justificationQuote: "« La DLC concerne les produits frais et fragiles comme la viande… la dépasser peut présenter un risque pour la santé. »",
          explanation: "Vrai : la DLC indique une limite sanitaire importante.",
        },
      ],
      mcqItems: [
        {
          id: "u4-r1",
          prompt: "Quelle est la principale cause du gaspillage mentionnée dans le premier paragraphe ?",
          options: [
            "Le manque de réfrigérateurs",
            "La confusion entre deux mentions de date sur les emballages",
            "Le goût trop sucré des produits secs",
          ],
          correctIndex: 1,
          explanation: "« à cause d'une confusion entre deux mentions inscrites sur les emballages. »",
        },
        {
          id: "u4-r2",
          prompt: "Quel conseil pratique l'auteur donne-t-il avant de jeter un aliment sec ?",
          options: [
            "Le jeter automatiquement dès la veille",
            "L'observer, le sentir et le goûter",
            "Le congeler pendant six mois",
          ],
          correctIndex: 1,
          explanation: "« Observer, sentir et goûter constitue souvent le meilleur réflexe avant de jeter. »",
        },
      ],
    },
    writingLab: {
      taskType: "Article de blog engagé — DELF B1 (130–160 mots)",
      sourceBook: "Édito B1 Unité 4 + Modern French Grammar WB (Opinion & Contrast)",
      promptFr:
        "Rédigez un court article pour le blog de votre campus sur le thème : « Comment consommer de façon plus responsable quand on a un budget d'étudiant ? ». Utilisez une expression d'opinion à l'indicatif ET une à la forme négative (subjonctif), ainsi qu'un comparatif.",
      promptHint: "Objectif : ≥ 130 mots, « Je pense que + indicatif » + « Je ne pense pas que + subjonctif » + comparatif.",
      minWords: 130,
      targetGrammarLabel: "Opinion (Je pense que + ind. vs Je ne pense pas que + subj.) & Comparatif",
      targetGrammarPatterns: [
        "(je ne pense pas que|je ne crois pas que|je doute que)",
        "(je pense que|je crois que|selon moi|à mon avis)",
      ],
      connectorChips: [
        { label: "Je pense que…", insertText: "Je pense que ", category: "Opinion" },
        { label: "Je ne crois pas que…", insertText: "Je ne crois pas que ce soit ", category: "Opinion" },
        { label: "En revanche,", insertText: "En revanche, ", category: "Contraste" },
        { label: "De plus,", insertText: "De plus, ", category: "Structure" },
        { label: "C'est pourquoi", insertText: "C'est pourquoi ", category: "Cause/But" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Aujourd'hui, beaucoup d'étudiants pensent que consommer de manière responsable coûte trop cher. Je ne crois pas que ce soit vrai ! En réalité, quelques gestes simples permettent d'économiser tout en protégeant la planète.\n\nTout d'abord, je pense que planifier ses repas avant d'aller au marché est beaucoup plus efficace que d'acheter au hasard. En achetant en vrac ou en choisissant des fruits de saison, on dépense moins et on gaspille moins. En revanche, les plats préparés industriels sont souvent plus chers et génèrent énormément de déchets plastiques.\n\nC'est pourquoi les applications anti-gaspillage et les vêtements de seconde main connaissent un tel succès. En conclusion, consommer mieux ne demande pas un gros budget, mais simplement un peu plus d'attention au quotidien.",
    },
    speakingMiniTask: {
      title: "Convaincre un ami d'essayer le zéro déchet",
      delfPart: "Point de vue argumenté (DELF B1 Partie 3)",
      roleplayScenario:
        "Votre ami pense que la consommation responsable est trop compliquée. Nuancez son point de vue avec « Je ne pense pas que… soit… » et proposez deux gestes faciles.",
      aiOpeningFr:
        "Franchement, acheter en vrac et réparer ses objets, ça prend trop de temps ! Tu penses vraiment que ça change quelque chose à notre échelle ?",
      aiFollowUpFr:
        "D'accord, mais par quoi est-ce que quelqu'un de très occupé pourrait commencer sans bouleverser sa routine ?",
      targetExpressions: [
        "Je ne pense pas que ce soit si compliqué",
        "En revanche, cela permet d'économiser…",
        "C'est beaucoup plus simple qu'on ne le croit",
        "Le meilleur réflexe, c'est de…",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u4-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Opinion affirmative vs négative",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Complétez la phrase affirmative :",
        frenchContext: "« Je suis convaincue que la vente en vrac ________ l'avenir des commerces de proximité. »",
        options: ["soit", "est", "fût", "soyez"],
        acceptedAnswers: ["est"],
        displayAnswer: "est",
        explanation: "« Être convaincu que » à la forme affirmative exprime la certitude → indicatif (« est »).",
      },
      {
        id: "u4-wb-extra2",
        type: "typing",
        skill: "Vocabulary",
        level: "B1",
        topic: "Vocabulaire de la consommation",
        sourceBook: "Vocabulaire Progressif Intermédiaire",
        prompt: "Tapez le nom masculin qui désigne le fait de jeter de la nourriture encore bonne (« le ________ alimentaire ») :",
        frenchContext: "« Les cantines scolaires luttent contre le ________ alimentaire. »",
        acceptedAnswers: ["gaspillage"],
        displayAnswer: "gaspillage",
        explanation: "« Le gaspillage alimentaire » = food waste (un thème incontournable du DELF B1).",
      },
    ],
  },

  // ==================== UNITÉ 5 · LE FRANÇAIS DANS LE MONDE ====================
  {
    stageId: "stage-edito-b1-u5",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "Le plus-que-parfait & les pronoms EN et Y",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.completeFrenchAllInOne.title,
        chapterHint: "Ch. 16 Pluperfect & Ch. 26 Pronouns y / en",
        url: DRIVE_BOOKS.completeFrenchAllInOne.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u5-mc1",
        prompt: "Utilisez le plus-que-parfait pour l'action antérieure dans le passé :",
        sentence: "Avant de s'installer à Montréal, elle ________ déjà ________ le français pendant cinq ans.",
        options: ["a … étudié", "avait … étudié", "étudiait"],
        correctIndex: 1,
        explanation: "Action antérieure à un autre moment passé → plus-que-parfait : « avait étudié ».",
      },
      {
        id: "u5-mc2",
        prompt: "Choisissez le pronom qui remplace « de ce voyage » :",
        sentence: "Son séjour au Sénégal l'a marquée : elle ________ parle encore avec émotion.",
        options: ["y", "en", "le"],
        correctIndex: 1,
        explanation: "On dit « parler DE quelque chose » → le pronom « en » remplace « de + chose ».",
      },
    ],
    listeningLab: {
      title: "La Francophonie : une langue, mille accents",
      context: "Podcast culturel sur la diversité de la langue française dans le monde",
      sourceBook: "Édito B1 · Unité 5 (p. 75–82) & DELF B1 CO",
      transcript: [
        {
          speaker: "Animatrice",
          textFr: "Bienvenue dans « Planète Francophone » ! Karim, vous avez vécu au Maroc, en Belgique et au Québec. Qu'est-ce qui vous a le plus surpris en arrivant à Montréal ?",
        },
        {
          speaker: "Karim",
          textFr: "J'avais déjà lu plusieurs romans québécois avant mon départ, mais quand j'y suis arrivé en janvier, j'ai adoré la créativité des expressions locales ! Par exemple, on ne dit pas « faire du shopping », on dit « magasiner ».",
        },
        {
          speaker: "Animatrice",
          textFr: "Et avez-vous gardé des mots de chaque pays ?",
        },
        {
          speaker: "Karim",
          textFr: "Bien sûr ! J'en utilise tout le temps. La richesse du français, c'est justement qu'il n'appartient pas à un seul pays : plus de 320 millions de personnes le font vivre sur les cinq continents.",
        },
      ],
      questions: [
        {
          id: "u5-l1",
          prompt: "Qu'avait fait Karim avant de partir vivre à Montréal ?",
          options: [
            "Il avait déjà travaillé dix ans au Canada",
            "Il avait déjà lu plusieurs romans québécois",
            "Il avait appris uniquement l'anglais",
          ],
          correctIndex: 1,
          explanation: "« J'avais déjà lu plusieurs romans québécois avant mon départ. »",
        },
        {
          id: "u5-l2",
          prompt: "Que signifie le verbe québécois « magasiner » mentionné par Karim ?",
          options: ["Ranger un magasin", "Faire du shopping", "Lire un magazine"],
          correctIndex: 1,
          explanation: "Karim précise : « on ne dit pas faire du shopping, on dit magasiner. »",
        },
        {
          id: "u5-l3",
          prompt: "Selon Karim, quelle est la grande richesse de la langue française ?",
          options: [
            "Elle n'appartient pas à un seul pays et vit sur cinq continents",
            "Elle a exactement le même accent partout",
            "Elle n'emprunte aucun mot local",
          ],
          correctIndex: 0,
          explanation: "« il n'appartient pas à un seul pays : plus de 320 millions de personnes le font vivre sur les cinq continents. »",
        },
      ],
    },
    readingTest: {
      title: "Apprendre une langue étrangère ouvre une seconde mémoire",
      genre: "Portrait culturel (Édito B1 · Unité 5)",
      sourceBook: "Édito B1 · Unité 5 (Fellag & Francophonie)",
      paragraphs: [
        "Lorsqu'un écrivain choisit d'écrire dans une langue qui n'est pas sa langue maternelle, il y apporte le rythme, l'humour et les images de sa culture d'origine. C'est le cas de nombreux auteurs francophones venus d'Algérie, du Liban, d'Égypte ou du Canada, qui renouvellent sans cesse la littérature contemporaine.",
        "« Avant de monter sur scène en France, j'avais longtemps hésité à jouer mes spectacles en français », raconte un humoriste algérien. « Finalement, j'en ai fait ma force : jouer entre deux langues crée une complicité unique avec le public, car chacun y retrouve un peu de sa propre histoire. »",
      ],
      glossary: [
        { term: "la langue maternelle", meaningEn: "mother tongue / native language" },
        { term: "renouveler", meaningEn: "to renew / refresh" },
        { term: "monter sur scène", meaningEn: "to go on stage / perform" },
        { term: "une complicité", meaningEn: "a special bond / shared understanding" },
        { term: "contemporain(e)", meaningEn: "contemporary / modern" },
      ],
      trueFalseItems: [
        {
          id: "u5-tf1",
          statement: "Les auteurs francophones d'autres pays appauvrissent la langue française selon le texte.",
          isTrue: false,
          justificationQuote: "« ils renouvellent sans cesse la littérature contemporaine »",
          explanation: "Faux : ils l'enrichissent par leur rythme, leur humour et leurs images.",
        },
        {
          id: "u5-tf2",
          statement: "L'humoriste cité avait douté avant de se produire en français sur scène.",
          isTrue: true,
          justificationQuote: "« Avant de monter sur scène en France, j'avais longtemps hésité à jouer mes spectacles en français »",
          explanation: "Vrai : il avait longtemps hésité avant d'en faire une force.",
        },
      ],
      mcqItems: [
        {
          id: "u5-r1",
          prompt: "Qu'apportent les écrivains bilingues à la littérature francophone ?",
          options: [
            "Des règles de grammaire plus strictes",
            "Le rythme, l'humour et les images de leur culture d'origine",
            "Des traductions mot à mot uniquement",
          ],
          correctIndex: 1,
          explanation: "Première phrase : « il y apporte le rythme, l'humour et les images de sa culture d'origine. »",
        },
        {
          id: "u5-r2",
          prompt: "Dans « j'en ai fait ma force », que remplace le pronom « en » ?",
          options: [
            "La scène française",
            "Le fait de jouer entre deux langues / en français",
            "Le public",
          ],
          correctIndex: 1,
          explanation: "« En » reprend l'idée précédente (utiliser le français malgré ses hésitations).",
        },
      ],
    },
    writingLab: {
      taskType: "Témoignage pour un magazine francophone — DELF B1 (130–160 mots)",
      sourceBook: "Édito B1 Unité 5 + Grammaire Progressive (Plus-que-parfait, en/y)",
      promptFr:
        "Racontez votre propre parcours avec la langue française pour la rubrique « Pourquoi j'apprends le français ». Expliquez ce que vous aviez imaginé avant de commencer (plus-que-parfait), ce qui vous plaît aujourd'hui, et utilisez les pronoms « y » et « en ».",
      promptHint: "Objectif : ≥ 130 mots, au moins 1 plus-que-parfait + utilisation de « en » et/ou « y ».",
      minWords: 130,
      targetGrammarLabel: "Plus-que-parfait (avais/étais + participe passé) & Pronoms « en » / « y »",
      targetGrammarPatterns: [
        "(avais|avait|avions|avaient|étais|était)\\s+[a-zà-ÿ]+(é|i|u|is|it|ert)",
        "\\b(j'en|j'y|en\\s+[a-zà-ÿ]+|y\\s+[a-zà-ÿ]+)\\b",
      ],
      connectorChips: [
        { label: "Avant de commencer,", insertText: "Avant de commencer, j'avais ", category: "Structure" },
        { label: "Pourtant,", insertText: "Pourtant, ", category: "Contraste" },
        { label: "J'en suis fière car", insertText: "J'en suis fière car ", category: "Opinion" },
        { label: "J'y consacre", insertText: "J'y consacre ", category: "Structure" },
        { label: "Grâce à", insertText: "Grâce à ", category: "Cause/But" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Avant de me lancer sérieusement dans le français, j'avais longtemps pensé que sa grammaire était trop difficile pour moi. À l'école, j'avais appris quelques bases, mais je n'osais jamais parler à voix haute.\n\nPourtant, l'an dernier, j'ai décidé de relever le défi du DELF B1. Aujourd'hui, j'y consacre trente minutes chaque jour : j'écoute des podcasts, je lis des articles et j'en retiens de nouvelles expressions que je réutilise immédiatement. Cette langue m'a ouvert les portes d'une culture passionnante, du cinéma français aux auteurs francophones du monde entier.\n\nEn conclusion, apprendre le français m'a donné davantage confiance en moi, et j'espère bientôt visiter Paris ou Montréal pour y pratiquer ce que j'ai appris !",
    },
    speakingMiniTask: {
      title: "Parler de son rapport aux langues étrangères",
      delfPart: "Entretien dirigé (DELF B1 Partie 1)",
      roleplayScenario:
        "L'examinateur DELF B1 vous interroge sur votre parcours avec le français et sur l'importance d'apprendre plusieurs langues aujourd'hui.",
      aiOpeningFr:
        "Bonjour Amira ! Pourquoi avez-vous choisi d'apprendre le français, et qu'aviez-vous imaginé avant de commencer vos études de niveau B1 ?",
      aiFollowUpFr:
        "Très intéressant ! Y a-t-il un pays francophone où vous rêvez d'aller, et qu'aimeriez-vous y découvrir ?",
      targetExpressions: [
        "Avant de commencer, j'avais pensé que…",
        "J'y consacre du temps chaque semaine",
        "J'en suis vraiment fière parce que…",
        "Cela ouvre des horizons professionnels et culturels",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u5-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Pronom « y » (lieu / à + chose)",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Remplacez « à l'examen DELF B1 » par le pronom correct :",
        frenchContext: "« L'examen DELF B1 approche : je ________ pense tous les jours ! »",
        options: ["le", "en", "y", "lui"],
        acceptedAnswers: ["y"],
        displayAnswer: "y",
        explanation: "On dit « penser À quelque chose » → le pronom « y » remplace « à + chose ».",
      },
      {
        id: "u5-wb-extra2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Plus-que-parfait avec être",
        sourceBook: "Complete French All-in-One · Ch. 16",
        prompt: "Tapez le verbe « partir » au plus-que-parfait (sujet : il) :",
        frenchContext: "« Quand nous sommes arrivés à l'aéroport, son avion ________ déjà ________. » (2 mots)",
        acceptedAnswers: ["était parti"],
        displayAnswer: "était parti",
        explanation: "« Partir » utilise « être » à l'imparfait (« était ») + participe passé « parti ».",
      },
    ],
  },

  // ==================== UNITÉ 6 · À LA UNE ! (LES MÉDIAS) ====================
  {
    stageId: "stage-edito-b1-u6",
    workbookRefs: [
      {
        title: DRIVE_BOOKS.grammaireProgInter.title,
        chapterHint: "La forme passive & les adverbes en -ment",
        url: DRIVE_BOOKS.grammaireProgInter.url,
      },
      {
        title: DRIVE_BOOKS.modernFrenchGrammarWb.title,
        chapterHint: "Structures · Passive Voice & Nominalisation",
        url: DRIVE_BOOKS.modernFrenchGrammarWb.url,
      },
    ],
    grammarMicroChecks: [
      {
        id: "u6-mc1",
        prompt: "Transformez en titre de journal grâce à la nominalisation (verbe « fermer ») :",
        sentence: "« Le musée ferme ses portes en août » → « ________ du musée en août »",
        options: ["La fermation", "La fermeture", "Le fermage"],
        correctIndex: 1,
        explanation: "Le nom correspondant à « fermer » est « la fermeture » (comme ouvrir → l'ouverture).",
      },
      {
        id: "u6-mc2",
        prompt: "Formez l'adverbe en -ment à partir de l'adjectif « évident » :",
        sentence: "Il faut ________ vérifier les sources avant de partager une nouvelle.",
        options: ["évidentement", "évidemment", "évidaument"],
        correctIndex: 1,
        explanation: "Les adjectifs en « -ent » forment leur adverbe en « -emment » (prononcé [amɑ̃]) : évident → « évidemment ».",
      },
    ],
    listeningLab: {
      title: "Comment repérer une infox sur les réseaux sociaux ?",
      context: "Chronique d'éducation aux médias à la radio",
      sourceBook: "Édito B1 · Unité 6 (p. 91–98) & DELF B1 CO",
      transcript: [
        {
          speaker: "Journaliste",
          textFr: "Chaque jour, des milliers de fausses informations — ou infox — sont partagées en quelques secondes sur les réseaux sociaux. Comment éviter le piège, Julien ?",
        },
        {
          speaker: "Julien",
          textFr: "Premier réflexe : regarder qui a publié l'article ! Une information sérieuse est généralement confirmée par au moins deux médias reconnus.",
        },
        {
          speaker: "Journaliste",
          textFr: "Et que penser des titres très choquants qui promettent un scandale ?",
        },
        {
          speaker: "Julien",
          textFr: "Méfiez-vous-en ! Ils sont souvent rédigés uniquement pour provoquer une émotion forte et générer des clics. Prendre trente secondes pour vérifier la date et l'auteur change tout.",
        },
      ],
      questions: [
        {
          id: "u6-l1",
          prompt: "Comment reconnaît-on une information fiable selon Julien ?",
          options: [
            "Elle a reçu plus de dix mille « j'aime »",
            "Elle est confirmée par au moins deux médias reconnus",
            "Elle comporte beaucoup de points d'exclamation",
          ],
          correctIndex: 1,
          explanation: "« Une information sérieuse est généralement confirmée par au moins deux médias reconnus. »",
        },
        {
          id: "u6-l2",
          prompt: "Dans quel but les titres sensationnalistes sont-ils souvent écrits ?",
          options: [
            "Pour provoquer une émotion forte et générer des clics",
            "Pour résumer une étude scientifique",
            "Pour corriger une erreur de date",
          ],
          correctIndex: 0,
          explanation: "« uniquement pour provoquer une émotion forte et générer des clics. »",
        },
        {
          id: "u6-l3",
          prompt: "Combien de temps suffit souvent pour faire une première vérification ?",
          options: ["Trente secondes", "Trente minutes", "Deux jours"],
          correctIndex: 0,
          explanation: "« Prendre trente secondes pour vérifier la date et l'auteur change tout. »",
        },
      ],
    },
    readingTest: {
      title: "Le retour du journalisme lent : le pari des revues papier",
      genre: "Article de presse (Édito B1 · Unité 6 · Revue XXI)",
      sourceBook: "Édito B1 · Unité 6 (p. 92–95)",
      paragraphs: [
        "À l'heure des alertes permanentes sur smartphone, un phénomène surprenant s'installe en librairie : le succès des revues trimestrielles comme la Revue XXI. Sans aucune publicité, ces « mooks » (contraction de magazine et book) publient de longs reportages illustrés qui prennent le temps d'enquêter sur le terrain.",
        "Chaque numéro est préparé patiemment pendant plusieurs mois par des reporters et des dessinateurs. Pour leurs lecteurs, fatigués de la surinformation rapide, cette lecture calme offre un recul précieux afin de comprendre réellement les grands enjeux du monde contemporain.",
      ],
      glossary: [
        { term: "trimestriel(le)", meaningEn: "quarterly (every 3 months)" },
        { term: "enquêter sur le terrain", meaningEn: "to investigate on the ground / field reporting" },
        { term: "la surinformation", meaningEn: "information overload" },
        { term: "un recul précieux", meaningEn: "valuable perspective / stepping back" },
        { term: "un enjeu", meaningEn: "a key issue / stake" },
      ],
      trueFalseItems: [
        {
          id: "u6-tf1",
          statement: "La Revue XXI contient de nombreuses pages de publicité pour financer ses reportages.",
          isTrue: false,
          justificationQuote: "« Sans aucune publicité, ces mooks publient de longs reportages illustrés »",
          explanation: "Faux : le texte indique explicitement « Sans aucune publicité ».",
        },
        {
          id: "u6-tf2",
          statement: "Les reportages publiés dans ces revues demandent plusieurs mois de préparation.",
          isTrue: true,
          justificationQuote: "« Chaque numéro est préparé patiemment pendant plusieurs mois par des reporters et des dessinateurs. »",
          explanation: "Vrai : c'est le principe même du journalisme lent.",
        },
      ],
      mcqItems: [
        {
          id: "u6-r1",
          prompt: "Que signifie le mot « mook » dans l'article ?",
          options: [
            "Une application d'actualités rapides",
            "Un format hybride entre magazine et livre",
            "Un journal gratuit distribué dans le métro",
          ],
          correctIndex: 1,
          explanation: "« contraction de magazine et book ».",
        },
        {
          id: "u6-r2",
          prompt: "Pourquoi les lecteurs apprécient-ils ce type de revue ?",
          options: [
            "Parce qu'elles sont publiées toutes les heures",
            "Parce qu'elles offrent du recul face à la surinformation",
            "Parce qu'elles ne parlent pas d'actualité",
          ],
          correctIndex: 1,
          explanation: "« cette lecture calme offre un recul précieux afin de comprendre réellement les grands enjeux. »",
        },
      ],
    },
    writingLab: {
      taskType: "Essai d'opinion — DELF B1 (140–170 mots)",
      sourceBook: "Édito B1 Unité 6 + Modern French Grammar WB (Passive & Adverbs)",
      promptFr:
        "Aujourd'hui, la majorité des jeunes s'informent uniquement sur les réseaux sociaux. Pensez-vous que cela représente un progrès ou un danger pour la qualité de l'information ? Rédigez un texte structuré utilisant au moins une phrase au passif (« est vérifiée par… ») et deux adverbes en -ment.",
      promptHint: "Objectif DELF B1 : ≥ 140 mots, 1 tournure passive + 2 adverbes en -ment (rapidement, facilement, vraiment…).",
      minWords: 140,
      targetGrammarLabel: "Voix passive (est/sont + participe passé + par) & Adverbes en -ment",
      targetGrammarPatterns: [
        "(est|sont|a été|ont été)\\s+[a-zà-ÿ]+(é|ée|és|ées|i|ie|is|ies|u|ue|us|ues)\\s+par",
        "\\b[a-zà-ÿ]{4,}ment\\b",
      ],
      connectorChips: [
        { label: "D'une part,", insertText: "D'une part, ", category: "Structure" },
        { label: "D'autre part,", insertText: "D'autre part, ", category: "Structure" },
        { label: "Cependant,", insertText: "Cependant, ", category: "Contraste" },
        { label: "Évidemment,", insertText: "Évidemment, ", category: "Opinion" },
        { label: "Par conséquent,", insertText: "Par conséquent, ", category: "Cause/But" },
        { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
      ],
      sampleModelFr:
        "Aujourd'hui, l'actualité circule instantanément sur les réseaux sociaux, ce qui transforme profondément notre manière de nous informer. D'une part, ces plateformes permettent d'accéder gratuitement et rapidement aux événements du monde entier, y compris à des témoignages directs qui ne sont pas toujours couverts par la télévision traditionnelle.\n\nCependant, cette vitesse comporte un danger majeur : de nombreuses rumeurs sont partagées par des milliers d'internautes avant même d'être vérifiées par des journalistes professionnels. Évidemment, les algorithmes favorisent souvent les contenus émotionnels plutôt que l'analyse nuancée.\n\nPar conséquent, je pense que les réseaux sociaux ne devraient être qu'un point de départ. En conclusion, pour s'informer sérieusement, il est indispensable de croiser ses sources et de lire régulièrement la presse de référence.",
    },
    speakingMiniTask: {
      title: "Comment s'informer sans tomber dans les fake news ?",
      delfPart: "Expression d'un point de vue (DELF B1 Partie 3)",
      roleplayScenario:
        "Présentez à votre interlocuteur votre manière de suivre l'actualité (presse, podcasts, réseaux sociaux) et donnez votre avis sur la lutte contre la désinformation.",
      aiOpeningFr:
        "Bonjour ! Comment suivez-vous l'actualité au quotidien ? Faites-vous plutôt confiance aux réseaux sociaux ou aux médias traditionnels ?",
      aiFollowUpFr:
        "Selon vous, est-ce à l'école d'apprendre aux jeunes à vérifier les informations en ligne ?",
      targetExpressions: [
        "L'information est souvent diffusée par…",
        "Il faut évidemment vérifier la source",
        "D'une part… d'autre part…",
        "Prendre du recul face à la surinformation",
      ],
    },
    extraWorkbookQuestions: [
      {
        id: "u6-wb-extra1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Voix passive au passé composé",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Mettez cette phrase à la voix passive (accordez le participe passé !) :",
        frenchContext: "« Des journalistes ont publié cette enquête. » → « Cette enquête ________ par des journalistes. »",
        options: ["a été publié", "a été publiée", "est publiée", "était publiée"],
        acceptedAnswers: ["a été publiée"],
        displayAnswer: "a été publiée",
        explanation: "Passé composé passif = « a été » + participe passé accordé avec le sujet féminin « cette enquête » → « a été publiée ».",
      },
      {
        id: "u6-wb-extra2",
        type: "typing",
        skill: "Vocabulary",
        level: "B1",
        topic: "Adverbes en -ment (courant)",
        sourceBook: "Vocabulaire Progressif Intermédiaire",
        prompt: "Formez l'adverbe correspondant à l'adjectif « courant » :",
        frenchContext: "« Elle parle maintenant ________ français avec ses collègues. »",
        acceptedAnswers: ["couramment"],
        displayAnswer: "couramment",
        explanation: "Les adjectifs en « -ant » forment leur adverbe en « -amment » : courant → « couramment ».",
      },
    ],
  },
];

export function buildEditoB1InteractiveLesson(
  ext: EditoB1InteractiveExtension
): InteractiveLessonContent | undefined {
  const base = EDITO_B1_UNITS.find((u) => u.stageId === ext.stageId);
  if (!base) return undefined;

  return {
    stageId: base.stageId,
    level: "B1",
    unitLabel: `Édito B1 · Unité ${base.unitNumber}`,
    bookTitle: base.lesson.bookTitle,
    pageRange: base.lesson.pageRange,
    driveUrl: DRIVE_BOOKS.editoB1.url,
    workbookRefs: ext.workbookRefs,
    communicationGoals: base.lesson.communicationGoals,
    grammarPoints: base.lesson.grammarFocus.map((g) => ({
      ...g,
      bookSource: `Édito B1 · Unité ${base.unitNumber} (${base.lesson.pageRange})`,
    })),
    grammarMicroChecks: ext.grammarMicroChecks,
    keyVocabulary: base.lesson.keyVocabulary,
    phoneticsTip: base.lesson.phoneticsTip,
    listeningLab: ext.listeningLab,
    readingTest: ext.readingTest,
    writingLab: ext.writingLab,
    speakingMiniTask: ext.speakingMiniTask,
  };
}
