import {
  DRIVE_BOOKS,
  type InteractiveLessonContent,
  type InteractiveUnitBundle,
} from "./interactive-lessons";
import type { PracticeQuestion } from "./types";

export const A2_INTERACTIVE_UNITS: InteractiveUnitBundle[] = [
  {
    stageId: "stage-a2-1",
    level: "A2",
    title: "A2.1 · Raconter au passé",
    subtitle: "Passé composé vs Imparfait · Complete French All-in-One Ch. 15–16",
    primarySkill: "Grammar",
    interactive: {
      stageId: "stage-a2-1",
      level: "A2",
      unitLabel: "A2 Bridge · Unité 1",
      bookTitle: "Complete French All-in-One + Grammaire Progressive Intermédiaire",
      pageRange: "Ch. 15–16 (pp. 227–248)",
      driveUrl: DRIVE_BOOKS.completeFrenchAllInOne.url,
      workbookRefs: [
        {
          title: DRIVE_BOOKS.completeFrenchAllInOne.title,
          chapterHint: "Ch. 15 Le passé composé & Ch. 16 L'imparfait",
          url: DRIVE_BOOKS.completeFrenchAllInOne.url,
        },
        {
          title: DRIVE_BOOKS.grammaireProgInter.title,
          chapterHint: "Passé composé / Imparfait — Récit au passé",
          url: DRIVE_BOOKS.grammaireProgInter.url,
        },
      ],
      communicationGoals: [
        "Raconter un souvenir ou un événement précis au passé composé",
        "Décrire un décor, une habitude ou un état d'esprit à l'imparfait",
        "Articuler une chronologie simple avec « d'abord », « soudain », « puis »",
      ],
      grammarPoints: [
        {
          title: "Passé composé : l'action achevée et soudaine",
          rule: "On forme le passé composé avec avoir ou être au présent + participe passé. Il sert à exprimer un fait ponctuel qui fait avancer l'histoire (être avec les 16 verbes de mouvement/changement d'état + tous les verbes pronominaux).",
          exampleFr: "« Hier soir, je suis arrivée à la gare et j'ai retrouvé mon amie Claire. »",
          bookSource: "Complete French All-in-One · Ch. 15",
        },
        {
          title: "Imparfait : le décor, la description et l'habitude",
          rule: "Radical de « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient (seule exception : être → j'étais). On l'utilise pour le contexte, la météo, l'âge et les actions répétées.",
          exampleFr: "« Il pleuvait fort et les rues étaient calmes quand le téléphone a sonné. »",
          bookSource: "Grammaire Progressive Intermédiaire",
        },
      ],
      grammarMicroChecks: [
        {
          id: "a2-1-mc1",
          prompt: "Choisissez le bon temps pour l'action soudaine :",
          sentence: "Nous prenions un café sur la terrasse quand un orage ________.",
          options: ["a éclaté", "éclatait", "éclate"],
          correctIndex: 0,
          explanation: "L'orage est un événement soudain qui interrompt le décor (« prenions » à l'imparfait) → passé composé : « a éclaté ».",
        },
        {
          id: "a2-1-mc2",
          prompt: "Accord du participe passé avec l'auxiliaire « être » :",
          sentence: "Mes cousines ________ en train hier matin.",
          options: ["sont partis", "sont parties", "ont parti"],
          correctIndex: 1,
          explanation: "« Partir » se conjugue avec « être » et s'accorde avec le sujet féminin pluriel « mes cousines » → « sont parties ».",
        },
      ],
      keyVocabulary: [
        { fr: "tout à coup / soudain", en: "suddenly" },
        { fr: "autrefois / avant", en: "in the past / formerly" },
        { fr: "d'abord … ensuite … enfin", en: "first … then … finally" },
        { fr: "se souvenir de", en: "to remember" },
        { fr: "un imprévu", en: "an unexpected event" },
        { fr: "rater son train", en: "to miss one's train" },
      ],
      phoneticsTip: "Distinguez bien le son [e] de « j'ai parlé » (bouche tendue) du son [ɛ] de « je parlais » (bouche plus ouverte).",
      listeningLab: {
        title: "Un week-end plein de surprises à Lyon",
        context: "Conversation entre deux amies après un voyage en train",
        sourceBook: "Complete French All-in-One · Ch. 34 & DELF A2 CO",
        transcript: [
          {
            speaker: "Nadia",
            textFr: "Salut Amira ! Alors, comment s'est passé ton week-end à Lyon ?",
          },
          {
            speaker: "Amira",
            textFr: "Franchement, c'était génial, mais le départ a été un peu stressant ! Samedi matin, il pleuvait beaucoup et le métro était en panne.",
          },
          {
            speaker: "Nadia",
            textFr: "Oh non ! Tu as raté ton train ?",
          },
          {
            speaker: "Amira",
            textFr: "Presque ! J'ai couru jusqu'au quai et je suis montée dans le wagon deux minutes avant le départ. Heureusement, à Lyon, il faisait grand soleil et nous avons visité le Vieux-Lyon.",
          },
        ],
        questions: [
          {
            id: "a2-1-l1",
            prompt: "Pourquoi le départ d'Amira a-t-il été stressant ?",
            options: [
              "Parce qu'elle a oublié son billet",
              "Parce qu'il pleuvait et que le métro était en panne",
              "Parce que le train a été annulé",
            ],
            correctIndex: 1,
            explanation: "Amira précise : « Samedi matin, il pleuvait beaucoup et le métro était en panne. »",
          },
          {
            id: "a2-1-l2",
            prompt: "Est-ce qu'Amira a réussi à prendre son train ?",
            options: [
              "Oui, elle est montée deux minutes avant le départ",
              "Non, elle a pris le train suivant",
              "Non, elle a pris le bus",
            ],
            correctIndex: 0,
            explanation: "Elle explique : « je suis montée dans le wagon deux minutes avant le départ. »",
          },
          {
            id: "a2-1-l3",
            prompt: "Quel temps faisait-il à Lyon ?",
            options: [
              "Il pleuvait toute la journée",
              "Il faisait très froid",
              "Il faisait grand soleil",
            ],
            correctIndex: 2,
            explanation: "À Lyon, « il faisait grand soleil ».",
          },
        ],
      },
      readingTest: {
        title: "Ma première semaine dans un café-librairie",
        genre: "Journal de bord (DELF A2)",
        sourceBook: "Vocabulaire Progressif Intermédiaire + DELF A2 CE",
        paragraphs: [
          "L'été dernier, j'ai travaillé pendant un mois dans un petit café-librairie au centre-ville. Le matin, la rue était encore silencieuse et l'odeur du café frais remplissait la boutique. J'adorais ranger les nouveaux romans sur les étagères en bois avant l'ouverture.",
          "Un mardi après-midi, un orage violent a surpris les passants. En cinq minutes, la salle s'est remplie de clients trempés qui cherchaient un abri. J'ai préparé vingt chocolats chauds sans m'arrêter ! Même si j'étais fatiguée le soir, j'ai découvert que j'aimais beaucoup le contact avec le public.",
        ],
        glossary: [
          { term: "un café-librairie", meaningEn: "bookshop café", exampleFr: "Un lieu où l'on lit et boit un café." },
          { term: "les étagères", meaningEn: "shelves" },
          { term: "trempés", meaningEn: "soaked / drenched by rain" },
          { term: "un abri", meaningEn: "a shelter" },
          { term: "le contact avec le public", meaningEn: "interacting with customers/people" },
        ],
        trueFalseItems: [
          {
            id: "a2-1-tf1",
            statement: "La narratrice a travaillé dans ce café-librairie pendant toute une année.",
            isTrue: false,
            justificationQuote: "« L'été dernier, j'ai travaillé pendant un mois dans un petit café-librairie »",
            explanation: "Faux : elle y a travaillé pendant un mois seulement, l'été dernier.",
          },
          {
            id: "a2-1-tf2",
            statement: "Beaucoup de clients sont entrés mardi après-midi à cause de la pluie.",
            isTrue: true,
            justificationQuote: "« un orage violent a surpris les passants. En cinq minutes, la salle s'est remplie de clients trempés »",
            explanation: "Vrai : l'orage a poussé de nombreux passants à se réfugier dans la boutique.",
          },
        ],
        mcqItems: [
          {
            id: "a2-1-r1",
            prompt: "Qu'est-ce que la narratrice aimait faire avant l'ouverture ?",
            options: [
              "Préparer des chocolats chauds",
              "Ranger les nouveaux romans sur les étagères",
              "Discuter dans la rue",
            ],
            correctIndex: 1,
            explanation: "Le texte indique : « J'adorais ranger les nouveaux romans sur les étagères en bois avant l'ouverture. »",
          },
          {
            id: "a2-1-r2",
            prompt: "Quel bilan tire-t-elle de cette expérience ?",
            options: [
              "Elle ne veut plus jamais travailler dans un café",
              "Elle a découvert qu'elle aimait le contact avec le public",
              "Elle trouvait la boutique trop silencieuse",
            ],
            correctIndex: 1,
            explanation: "Dernière phrase : « j'ai découvert que j'aimais beaucoup le contact avec le public. »",
          },
        ],
      },
      writingLab: {
        taskType: "Courriel à un(e) ami(e) — DELF A2 (60–90 mots)",
        sourceBook: "Complete French All-in-One Ch. 30 · Written Transitions",
        promptFr:
          "Écrivez un courriel à votre ami(e) francophone pour lui raconter un week-end ou une sortie mémorable. Décrivez le lieu et la météo (imparfait), puis racontez deux événements précis (passé composé).",
        promptHint: "Objectif : 65+ mots, mélange naturel d'imparfait (décor) et de passé composé (actions).",
        minWords: 65,
        targetGrammarLabel: "Passé composé + Imparfait (ex. « il faisait… j'ai visité / je suis allée »)",
        targetGrammarPatterns: [
          "(j'ai|nous avons|je suis|il a|elle a|on a)\\s+[a-zà-ÿ]+(é|i|u|is|it|ert)",
          "(était|faisait|avais|étions|pleuvait|voulais|aimais)",
        ],
        connectorChips: [
          { label: "D'abord,", insertText: "D'abord, ", category: "Structure" },
          { label: "Ensuite,", insertText: "Ensuite, ", category: "Structure" },
          { label: "Soudain,", insertText: "Soudain, ", category: "Contraste" },
          { label: "Heureusement,", insertText: "Heureusement, ", category: "Opinion" },
          { label: "Parce que", insertText: "parce que ", category: "Cause/But" },
          { label: "Finalement,", insertText: "Finalement, ", category: "Structure" },
        ],
        sampleModelFr:
          "Salut Camille,\n\nJe t'écris pour te raconter mon week-end dernier à Alexandrie. Samedi matin, il faisait très beau et la mer était calme. D'abord, nous avons pris un petit-déjeuner près du port, puis nous avons visité la grande bibliothèque.\n\nSoudain, un vent fort s'est levé dans l'après-midi ! Heureusement, nous sommes entrés dans un petit café très chaleureux où nous avons discuté pendant deux heures. Finalement, j'ai adoré cette escapade. Et toi, qu'as-tu fait ?\n\nÀ bientôt,\nAmira",
      },
      speakingMiniTask: {
        title: "Raconter un souvenir marquant",
        delfPart: "Monologue suivi (DELF A2 Partie 2)",
        roleplayScenario:
          "Votre partenaire francophone vous demande de lui raconter une journée ou un voyage qui vous a marqué(e). Utilisez l'imparfait pour le décor et le passé composé pour les événements.",
        aiOpeningFr:
          "Bonjour Amira ! Raconte-moi un week-end ou une journée spéciale que tu as vécue récemment. Où étais-tu et que s'est-il passé ?",
        aiFollowUpFr:
          "C'est super intéressant ! Et qu'est-ce qui t'a le plus plu ou surpris pendant cette journée ?",
        targetExpressions: [
          "L'année dernière / le week-end dernier",
          "Il faisait beau / l'ambiance était…",
          "D'abord, j'ai… puis je suis allée…",
          "Soudain / heureusement",
        ],
      },
    },
    questions: [
      {
        id: "a2-1-wb1",
        type: "mcq",
        skill: "Grammar",
        level: "A2",
        topic: "Passé composé avec être",
        sourceBook: "Complete French All-in-One · Ch. 15",
        prompt: "Complétez avec l'auxiliaire et l'accord corrects :",
        frenchContext: "« Hier soir, Amira et sa sœur ________ au théâtre. »",
        options: ["ont allées", "sont allées", "sont allés", "allaient"],
        acceptedAnswers: ["sont allées"],
        displayAnswer: "sont allées",
        explanation: "« Aller » utilise « être » au passé composé et s'accorde au féminin pluriel (« Amira et sa sœur ») → « sont allées ».",
      },
      {
        id: "a2-1-wb2",
        type: "typing",
        skill: "Grammar",
        level: "A2",
        topic: "Imparfait d'habitude",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Tapez le verbe « faire » à l'imparfait (sujet : nous) :",
        frenchContext: "« Quand nous étions enfants, nous ________ souvent du vélo. »",
        acceptedAnswers: ["faisions"],
        displayAnswer: "faisions",
        explanation: "Radical de « nous faisons » → fais- + -ions = « faisions ».",
      },
    ],
  },
  {
    stageId: "stage-a2-2",
    level: "A2",
    title: "A2.2 · Projets, Futur & Pronoms COD/COI",
    subtitle: "Futur proche/simple & pronoms le/la/lui/leur · All-in-One Ch. 13, 17, 26",
    primarySkill: "Reading",
    interactive: {
      stageId: "stage-a2-2",
      level: "A2",
      unitLabel: "A2 Bridge · Unité 2",
      bookTitle: "Complete French All-in-One + Vocabulaire Progressif Intermédiaire",
      pageRange: "Ch. 13, 17 & 26",
      driveUrl: DRIVE_BOOKS.completeFrenchAllInOne.url,
      workbookRefs: [
        {
          title: DRIVE_BOOKS.completeFrenchAllInOne.title,
          chapterHint: "Ch. 17 The Simple Future & Ch. 26 Pronouns",
          url: DRIVE_BOOKS.completeFrenchAllInOne.url,
        },
        {
          title: DRIVE_BOOKS.vocabulaireProgInter.title,
          chapterHint: "Projets, études et vie quotidienne",
          url: DRIVE_BOOKS.vocabulaireProgInter.url,
        },
      ],
      communicationGoals: [
        "Parler de ses projets proches (futur proche) et lointains (futur simple)",
        "Éviter les répétitions avec les pronoms COD (le, la, les) et COI (lui, leur)",
        "Comprendre une annonce ou un programme d'événement",
      ],
      grammarPoints: [
        {
          title: "Futur proche vs Futur simple",
          rule: "Futur proche = aller au présent + infinitif (projet immédiat ou décidé). Futur simple = infinitif + -ai, -as, -a, -ons, -ez, -ont (prévisions, projets à moyen/long terme ; radicaux irréguliers : être → ser-, avoir → aur-, aller → ir-, faire → fer-, pouvoir → pourr-).",
          exampleFr: "« Ce soir je vais réviser, et l'année prochaine je passerai le DELF B1. »",
          bookSource: "Complete French All-in-One · Ch. 13 & 17",
        },
        {
          title: "Pronoms compléments COD (le/la/les) vs COI (lui/leur)",
          rule: "COD remplace une personne/chose directe (Je vois Paul → Je le vois). COI remplace « à + personne » (Je parle à Paul → Je lui parle ; Je téléphone à mes amis → Je leur téléphone).",
          exampleFr: "« Mon professeur m'a prêté un livre ; je le lui rendrai demain. »",
          bookSource: "Grammaire Progressive Intermédiaire",
        },
      ],
      grammarMicroChecks: [
        {
          id: "a2-2-mc1",
          prompt: "Remplacez « à mes parents » par le pronom COI correct :",
          sentence: "Dès mon arrivée à Paris, je ________ téléphonerai.",
          options: ["les", "leur", "lui"],
          correctIndex: 1,
          explanation: "On dit « téléphoner À quelqu'un » → COI pluriel = « leur ».",
        },
        {
          id: "a2-2-mc2",
          prompt: "Choisissez le futur simple correct du verbe « pouvoir » :",
          sentence: "Avec une heure d'étude par jour, tu ________ parler plus facilement.",
          options: ["pouvoiras", "pourras", "peux"],
          correctIndex: 1,
          explanation: "Le radical irrégulier de « pouvoir » au futur simple est « pourr- » → « tu pourras ».",
        },
      ],
      keyVocabulary: [
        { fr: "avoir l'intention de", en: "to intend to" },
        { fr: "s'inscrire à un cours", en: "to enroll in a course" },
        { fr: "passer un examen", en: "to take an exam" },
        { fr: "réussir un examen", en: "to pass an exam" },
        { fr: "prochainement", en: "soon / shortly" },
        { fr: "un atelier de conversation", en: "a conversation workshop" },
      ],
      phoneticsTip: "Au futur simple avec « je », prononcez bien le son [e] fermé final : « je parlerai » [paʁləʁe], sans le confondre avec le conditionnel « je parlerais » [paʁləʁɛ].",
      listeningLab: {
        title: "S'inscrire à un atelier de français",
        context: "Message vocal de l'Institut français",
        sourceBook: "Vocabulaire Progressif Intermédiaire · Éducation",
        transcript: [
          {
            speaker: "Secrétaire",
            textFr: "Bonjour ! Ici le secrétariat de l'Institut français. Je vous appelle au sujet de votre inscription à l'atelier de conversation B1.",
          },
          {
            speaker: "Secrétaire",
            textFr: "Les cours commenceront mardi prochain à 18 heures dans la salle 204. Nous vous enverrons le livret d'exercices par e-mail demain matin.",
          },
          {
            speaker: "Secrétaire",
            textFr: "Si vous avez une question, appelez-nous avant vendredi midi. Merci et à très vite !",
          },
        ],
        questions: [
          {
            id: "a2-2-l1",
            prompt: "Quand commencent les cours de l'atelier ?",
            options: [
              "Lundi à 18h",
              "Mardi prochain à 18h",
              "Vendredi à midi",
            ],
            correctIndex: 1,
            explanation: "Le message indique : « Les cours commenceront mardi prochain à 18 heures. »",
          },
          {
            id: "a2-2-l2",
            prompt: "Comment les étudiants recevront-ils le livret d'exercices ?",
            options: [
              "Par courrier postal",
              "En classe mardi",
              "Par e-mail demain matin",
            ],
            correctIndex: 2,
            explanation: "« Nous vous enverrons le livret d'exercices par e-mail demain matin. »",
          },
          {
            id: "a2-2-l3",
            prompt: "Dans quelle salle a lieu l'atelier ?",
            options: ["Salle 104", "Salle 204", "Salle 402"],
            correctIndex: 1,
            explanation: "L'atelier a lieu « dans la salle 204 ».",
          },
        ],
      },
      readingTest: {
        title: "Programme du Festival Francophone de Printemps",
        genre: "Affiche / Programme culturel (DELF A2)",
        sourceBook: "Vocabulaire Progressif Intermédiaire + DELF A2 CE",
        paragraphs: [
          "Du 14 au 17 avril, la médiathèque accueillera la dixième édition du Festival Francophone. Chaque soir à 19h, vous pourrez assister gratuitement à la projection d'un film québécois, belge ou sénégalais suivi d'un débat ouvert au public.",
          "Le samedi matin, un atelier d'écriture créative sera animé par l'autrice Nadia Mansour. Attention : les places étant limitées à vingt personnes, nous vous conseillons de réserver en ligne avant le 10 avril. Les participants recevront un recueil de nouvelles offert par la mairie.",
        ],
        glossary: [
          { term: "la médiathèque", meaningEn: "multimedia public library" },
          { term: "assister à", meaningEn: "to attend (an event)" },
          { term: "animé par", meaningEn: "hosted / led by" },
          { term: "un recueil de nouvelles", meaningEn: "a collection of short stories" },
          { term: "la mairie", meaningEn: "the town hall / city council" },
        ],
        trueFalseItems: [
          {
            id: "a2-2-tf1",
            statement: "Les projections de films du soir sont payantes.",
            isTrue: false,
            justificationQuote: "« vous pourrez assister gratuitement à la projection d'un film »",
            explanation: "Faux : les projections sont gratuites chaque soir à 19h.",
          },
          {
            id: "a2-2-tf2",
            statement: "Il faut réserver à l'avance pour l'atelier d'écriture du samedi.",
            isTrue: true,
            justificationQuote: "« les places étant limitées à vingt personnes, nous vous conseillons de réserver en ligne avant le 10 avril »",
            explanation: "Vrai : le nombre de places est limité à 20, la réservation en ligne est recommandée.",
          },
        ],
        mcqItems: [
          {
            id: "a2-2-r1",
            prompt: "Que se passe-t-il après chaque film ?",
            options: [
              "Un concert de musique",
              "Un débat ouvert au public",
              "Une séance de dédicaces",
            ],
            correctIndex: 1,
            explanation: "Le programme mentionne « la projection d'un film… suivi d'un débat ouvert au public ».",
          },
          {
            id: "a2-2-r2",
            prompt: "Quel cadeau les participants à l'atelier d'écriture recevront-ils ?",
            options: [
              "Des billets de cinéma",
              "Un abonnement à la médiathèque",
              "Un recueil de nouvelles",
            ],
            correctIndex: 2,
            explanation: "« Les participants recevront un recueil de nouvelles offert par la mairie. »",
          },
        ],
      },
      writingLab: {
        taskType: "Message d'invitation & Projets — DELF A2 (70–95 mots)",
        sourceBook: "Complete French All-in-One Ch. 17 & 30",
        promptFr:
          "Vous prévoyez d'assister au Festival Francophone ce week-end. Écrivez un message à votre ami(e) pour lui présenter vos projets (futur proche / futur simple), l'inviter et utiliser au moins un pronom COD ou COI (le, la, lui, leur).",
        promptHint: "Objectif : 70+ mots, verbes au futur simple/proche + pronom COD/COI.",
        minWords: 70,
        targetGrammarLabel: "Futur simple/proche + pronom COD/COI (le/la/les/lui/leur)",
        targetGrammarPatterns: [
          "(vais|allons|irai|verrai|pourrons|sera|ferai|assisterai|réserverai)",
          "\\b(le|la|les|lui|leur)\\s+[a-zà-ÿ]+",
        ],
        connectorChips: [
          { label: "D'abord,", insertText: "D'abord, ", category: "Structure" },
          { label: "Ensuite,", insertText: "Ensuite, ", category: "Structure" },
          { label: "De plus,", insertText: "De plus, ", category: "Structure" },
          { label: "Parce que", insertText: "parce que ", category: "Cause/But" },
          { label: "Si tu veux,", insertText: "Si tu veux, ", category: "Opinion" },
        ],
        sampleModelFr:
          "Salut Sara,\n\nCe week-end, je vais assister au Festival Francophone à la médiathèque et j'aimerais beaucoup y aller avec toi ! D'abord, samedi matin, je participerai à l'atelier d'écriture créative. Ensuite, le soir à 19 heures, nous pourrons voir un film québécois gratuitement.\n\nLes places sont limitées : si tu veux venir, dis-le-moi ce soir et je les réserverai en ligne pour nous deux. Je suis sûre que ce festival te plaira beaucoup !\n\nBises,\nAmira",
      },
      speakingMiniTask: {
        title: "Organiser une sortie culturelle",
        delfPart: "Exercice en interaction (DELF A2 Partie 3)",
        roleplayScenario:
          "Proposez à votre ami(e) francophone d'aller au Festival Francophone ce week-end, présentez le programme au futur et fixez un rendez-vous.",
        aiOpeningFr:
          "Coucou ! Tu as prévu quelque chose pour ce week-end ? J'aimerais bien faire une sortie culturelle.",
        aiFollowUpFr:
          "Ça a l'air génial ! À quelle heure on se retrouve et est-ce qu'il faut réserver avant ?",
        targetExpressions: [
          "Je vais aller à… / Nous pourrons…",
          "L'entrée sera gratuite",
          "Je vais les réserver en ligne",
          "On se retrouve devant…",
        ],
      },
    },
    questions: [
      {
        id: "a2-2-wb1",
        type: "mcq",
        skill: "Grammar",
        level: "A2",
        topic: "Pronom COI (lui / leur)",
        sourceBook: "Complete French All-in-One · Ch. 26",
        prompt: "Complétez la phrase sans répéter « à mon professeur » :",
        frenchContext: "« J'ai une question pour mon professeur, donc je vais ________ écrire un e-mail. »",
        options: ["le", "lui", "leur", "la"],
        acceptedAnswers: ["lui"],
        displayAnswer: "lui",
        explanation: "On écrit À quelqu'un (COI singulier) → « lui ».",
      },
      {
        id: "a2-2-wb2",
        type: "typing",
        skill: "Grammar",
        level: "A2",
        topic: "Futur simple irrégulier",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Tapez le verbe « aller » au futur simple (sujet : je) :",
        frenchContext: "« L'été prochain, j'________ en France pour pratiquer mon français. »",
        acceptedAnswers: ["irai"],
        displayAnswer: "irai",
        explanation: "Radical irrégulier d'aller au futur simple : ir- → « j'irai ».",
      },
    ],
  },
  {
    stageId: "stage-a2-3",
    level: "A2",
    title: "A2.3 · Exprimer son avis & Passerelle B1",
    subtitle: "Comparatif, conditionnel de politesse & connecteurs · Checkpoint A2 → B1",
    primarySkill: "Writing",
    interactive: {
      stageId: "stage-a2-3",
      level: "A2",
      unitLabel: "A2 Bridge · Unité 3 (Passerelle B1)",
      bookTitle: "Complete French All-in-One + Modern French Grammar Workbook",
      pageRange: "Ch. 18, 28 & 30",
      driveUrl: DRIVE_BOOKS.modernFrenchGrammarWb.url,
      workbookRefs: [
        {
          title: DRIVE_BOOKS.modernFrenchGrammarWb.title,
          chapterHint: "Section B Functions · Exposition & Attitude",
          url: DRIVE_BOOKS.modernFrenchGrammarWb.url,
        },
        {
          title: DRIVE_BOOKS.grammaireProgInter.title,
          chapterHint: "La comparaison & le conditionnel de conseil",
          url: DRIVE_BOOKS.grammaireProgInter.url,
        },
      ],
      communicationGoals: [
        "Comparer deux options avec plus/moins/aussi… que et meilleur / mieux",
        "Donner un conseil poli avec « tu devrais », « il faudrait »",
        "Relier cause et opposition (parce que, donc, mais, cependant) pour entrer en B1",
      ],
      grammarPoints: [
        {
          title: "Meilleur (adjectif) vs Mieux (adverbe)",
          rule: "« Meilleur(e)(s) » est le comparatif de l'adjectif « bon » (Ce film est meilleur). « Mieux » est le comparatif de l'adverbe « bien » (Elle parle mieux français qu'avant).",
          exampleFr: "« Ce manuel est meilleur et j'apprends beaucoup mieux grâce aux exercices audio. »",
          bookSource: "Grammaire Progressive Intermédiaire",
        },
        {
          title: "Donner un conseil avec le conditionnel présent",
          rule: "Pour conseiller poliment sans être trop direct, on utilise « tu devrais + infinitif », « vous pourriez + infinitif » ou « il faudrait + infinitif ».",
          exampleFr: "« Tu devrais écouter un podcast français dix minutes chaque matin. »",
          bookSource: "Complete French All-in-One · Ch. 18–19",
        },
      ],
      grammarMicroChecks: [
        {
          id: "a2-3-mc1",
          prompt: "Choisissez entre « meilleur » et « mieux » :",
          sentence: "Depuis qu'elle lit en français, elle comprend ________ les articles.",
          options: ["meilleur", "mieux", "plus bon"],
          correctIndex: 1,
          explanation: "« Mieux » modifie le verbe « comprend » (adverbe = mieux, jamais « plus bien »).",
        },
        {
          id: "a2-3-mc2",
          prompt: "Formulez un conseil poli au conditionnel :",
          sentence: "Si tu veux réussir le DELF, tu ________ pratiquer l'oral chaque semaine.",
          options: ["devrais", "devis", "dois-tu"],
          correctIndex: 0,
          explanation: "« Tu devrais + infinitif » (conditionnel présent de devoir) est la formule idéale pour conseiller.",
        },
      ],
      keyVocabulary: [
        { fr: "à mon avis / selon moi", en: "in my opinion" },
        { fr: "cependant / pourtant", en: "however / yet" },
        { fr: "un avantage / un inconvénient", en: "an advantage / a drawback" },
        { fr: "prendre l'habitude de", en: "to get into the habit of" },
        { fr: "progresser régulièrement", en: "to make steady progress" },
        { fr: "se sentir à l'aise", en: "to feel comfortable" },
      ],
      phoneticsTip: "Ne prononcez pas le « s » final de « mieux » ni de « devrais », mais faites la liaison dans « plus intéressant » [plyzɛ̃teʁɛsɑ̃].",
      listeningLab: {
        title: "Apprendre une langue seul ou en groupe ?",
        context: "Micro-trottoir devant une université francophone",
        sourceBook: "Modern French Grammar WB · Attitude & Opinion",
        transcript: [
          {
            speaker: "Journaliste",
            textFr: "Bonjour Lucas ! Pour apprendre une langue étrangère, préférez-vous étudier seul avec des applications ou suivre un cours en groupe ?",
          },
          {
            speaker: "Lucas",
            textFr: "À mon avis, les deux sont utiles, mais les cours en groupe sont meilleurs pour oser parler. Quand on étudie seul, on progresse bien en vocabulaire, cependant on hésite souvent à l'oral.",
          },
          {
            speaker: "Journaliste",
            textFr: "Et quel conseil donneriez-vous à un étudiant de niveau A2 ?",
          },
          {
            speaker: "Lucas",
            textFr: "Je lui dirais qu'il devrait écouter de vrais dialogues tous les jours, même dix minutes !",
          },
        ],
        questions: [
          {
            id: "a2-3-l1",
            prompt: "Selon Lucas, quel est l'avantage principal des cours en groupe ?",
            options: [
              "Ils coûtent moins cher",
              "Ils aident davantage à oser parler",
              "Ils donnent plus de devoirs écrits",
            ],
            correctIndex: 1,
            explanation: "Lucas dit : « les cours en groupe sont meilleurs pour oser parler. »",
          },
          {
            id: "a2-3-l2",
            prompt: "Quelle limite voit-il dans l'étude en autonomie ?",
            options: [
              "On n'apprend pas de vocabulaire",
              "On hésite souvent à l'oral",
              "Les applications sont trop difficiles",
            ],
            correctIndex: 1,
            explanation: "« cependant on hésite souvent à l'oral. »",
          },
          {
            id: "a2-3-l3",
            prompt: "Quel conseil quotidien donne-t-il ?",
            options: [
              "Lire un roman de 300 pages",
              "Apprendre 50 verbes par soir",
              "Écouter de vrais dialogues dix minutes par jour",
            ],
            correctIndex: 2,
            explanation: "« il devrait écouter de vrais dialogues tous les jours, même dix minutes ! »",
          },
        ],
      },
      readingTest: {
        title: "Habiter en centre-ville ou en banlieue ?",
        genre: "Forum de lecteurs (Passerelle A2 → B1)",
        sourceBook: "Modern French Grammar Workbook · Section B Functions",
        paragraphs: [
          "Clara, 24 ans : « J'ai longtemps habité en centre-ville parce que mon université était à dix minutes à pied. C'était très pratique pour sortir le soir et aller au cinéma. Cependant, les loyers sont devenus beaucoup plus chers et mon appartement était très bruyant. »",
          "« L'an dernier, j'ai déménagé dans une petite ville calme à trente minutes en train. Le trajet est plus long, c'est vrai, mais j'ai un logement plus grand avec un balcon et je dors beaucoup mieux ! À mon avis, chacun devrait choisir selon son rythme de vie. »",
        ],
        glossary: [
          { term: "le loyer", meaningEn: "the rent" },
          { term: "bruyant(e)", meaningEn: "noisy" },
          { term: "déménager", meaningEn: "to move house" },
          { term: "le trajet", meaningEn: "the commute / journey" },
          { term: "le rythme de vie", meaningEn: "lifestyle / pace of life" },
        ],
        trueFalseItems: [
          {
            id: "a2-3-tf1",
            statement: "Clara a quitté le centre-ville uniquement à cause de son université.",
            isTrue: false,
            justificationQuote: "« les loyers sont devenus beaucoup plus chers et mon appartement était très bruyant »",
            explanation: "Faux : elle a déménagé à cause des loyers élevés et du bruit.",
          },
          {
            id: "a2-3-tf2",
            statement: "Dans son nouveau logement, Clara apprécie le calme et l'espace.",
            isTrue: true,
            justificationQuote: "« j'ai un logement plus grand avec un balcon et je dors beaucoup mieux ! »",
            explanation: "Vrai : elle a plus d'espace et dort mieux dans une ville calme.",
          },
        ],
        mcqItems: [
          {
            id: "a2-3-r1",
            prompt: "Combien de temps dure le trajet en train depuis sa nouvelle ville ?",
            options: ["Dix minutes", "Trente minutes", "Une heure"],
            correctIndex: 1,
            explanation: "Elle précise : « à trente minutes en train ».",
          },
          {
            id: "a2-3-r2",
            prompt: "Quelle est la conclusion de Clara ?",
            options: [
              "Personne ne devrait vivre en centre-ville",
              "Chacun devrait choisir selon son rythme de vie",
              "Le train est toujours meilleur que la marche",
            ],
            correctIndex: 1,
            explanation: "« À mon avis, chacun devrait choisir selon son rythme de vie. »",
          },
        ],
      },
      writingLab: {
        taskType: "Réponse argumentée sur un forum — Passerelle A2 → B1 (80–110 mots)",
        sourceBook: "Modern French Grammar Workbook · Attitude & Comparison",
        promptFr:
          "Sur un forum francophone, un étudiant hésite entre étudier le français seul en ligne ou dans une école de langue. Donnez votre avis en comparant les avantages/inconvénients (meilleur/mieux, plus… que) et proposez deux conseils au conditionnel (tu devrais / tu pourrais).",
        promptHint: "Objectif : 80+ mots, au moins 1 comparatif + 1 conseil au conditionnel + 2 connecteurs.",
        minWords: 80,
        targetGrammarLabel: "Comparatif (meilleur/mieux/plus… que) + Conseil (devrais/pourrais/faudrait)",
        targetGrammarPatterns: [
          "(meilleur|mieux|plus\\s+[a-zà-ÿ]+\\s+que|moins\\s+[a-zà-ÿ]+\\s+que)",
          "(devrais|devriez|pourrais|pourriez|faudrait)",
        ],
        connectorChips: [
          { label: "À mon avis,", insertText: "À mon avis, ", category: "Opinion" },
          { label: "D'une part,", insertText: "D'une part, ", category: "Structure" },
          { label: "Cependant,", insertText: "Cependant, ", category: "Contraste" },
          { label: "Donc,", insertText: "Donc, ", category: "Cause/But" },
          { label: "En conclusion,", insertText: "En conclusion, ", category: "Structure" },
        ],
        sampleModelFr:
          "Bonjour !\n\nÀ mon avis, étudier en ligne est plus flexible qu'une école traditionnelle, parce qu'on peut apprendre à son propre rythme. Cependant, une école de langue est souvent meilleure pour pratiquer l'oral et corriger sa prononciation immédiatement.\n\nPour progresser plus vite, tu devrais combiner les deux méthodes : par exemple, tu pourrais faire des exercices de grammaire en ligne chaque matin et rejoindre un groupe de conversation le week-end. En conclusion, la régularité est ce qui marche le mieux !\n\nBon courage !",
      },
      speakingMiniTask: {
        title: "Conseiller un ami qui prépare le B1",
        delfPart: "Interaction & Conseil (Passerelle A2 → B1)",
        roleplayScenario:
          "Votre ami(e) veut passer du niveau A2 au niveau B1 en français. Comparez deux façons d'étudier et donnez-lui deux conseils concrets avec « tu devrais » / « tu pourrais ».",
        aiOpeningFr:
          "Salut ! Je suis au niveau A2 et j'aimerais vraiment atteindre le B1 cette année, mais je ne sais pas quelle méthode choisir. Qu'est-ce que tu me conseilles ?",
        aiFollowUpFr:
          "Merci pour l'idée ! Et comment est-ce que je peux améliorer ma compréhension orale sans me décourager ?",
        targetExpressions: [
          "À mon avis, … est meilleur / mieux que…",
          "Tu devrais… / Tu pourrais…",
          "Cependant, il faudrait aussi…",
          "Grâce à ça, tu progresseras vite",
        ],
      },
    },
    questions: [
      {
        id: "a2-3-wb1",
        type: "mcq",
        skill: "Vocabulary",
        level: "A2",
        topic: "Meilleur vs Mieux",
        sourceBook: "Grammaire Progressive Intermédiaire",
        prompt: "Complétez avec le comparatif correct :",
        frenchContext: "« Cette méthode interactive est ________ que mon ancien cahier. »",
        options: ["mieux", "meilleure", "plus bonne", "meilleur"],
        acceptedAnswers: ["meilleure"],
        displayAnswer: "meilleure",
        explanation: "« Méthode » est féminin singulier et le comparatif de « bonne » est « meilleure ».",
      },
      {
        id: "a2-3-wb2",
        type: "typing",
        skill: "Writing",
        level: "A2",
        topic: "Conditionnel de conseil",
        sourceBook: "Complete French All-in-One · Ch. 18",
        prompt: "Tapez le verbe « devoir » au conditionnel présent (sujet : tu) :",
        frenchContext: "« Pour mémoriser le vocabulaire, tu ________ réviser quinze minutes par jour. »",
        acceptedAnswers: ["devrais"],
        displayAnswer: "devrais",
        explanation: "Conditionnel présent de « devoir » : tu devrais (conseil poli).",
      },
    ],
  },
];

export const A2_EXTRA_WORKBOOK_QUESTIONS: PracticeQuestion[] =
  A2_INTERACTIVE_UNITS.flatMap((u) => u.questions);

export function getA2InteractiveLesson(
  stageId: string
): InteractiveLessonContent | undefined {
  return A2_INTERACTIVE_UNITS.find((u) => u.stageId === stageId)?.interactive;
}
