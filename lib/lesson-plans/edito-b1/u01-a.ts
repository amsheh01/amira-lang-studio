import type { MicroLesson } from "../types";

/**
 * Édito B1 · Unité 1 « Vivre ensemble » (livre p. 11–26) — micro-leçons 1 à 3.
 * Documents adapted (re-written) from the unit's themes: La Louve, la Fête des
 * voisins, le déménagement. French-only (immersion).
 */

const STAGE = "stage-edito-b1-u1";

export const EDITO_B1_U1_LESSONS_A: MicroLesson[] = [
  // ======================= LEÇON 1 · OUVERTURE & VOCABULAIRE =======================
  {
    id: "b1-u1-l1",
    stageId: STAGE,
    level: "B1",
    order: 1,
    title: "Faire ses courses autrement",
    subtitle: "Ouverture de l'unité · le vocabulaire de l'alimentation",
    focus: "vocabulaire",
    skill: "Reading",
    minutes: 20,
    objectives: [
      "Comprendre un article sur un supermarché coopératif",
      "Nommer les aliments et parler de ses courses",
      "Utiliser 3 expressions imagées avec des aliments",
    ],
    sources: [
      { bookKey: "editoB1", pages: "p. 11–13 et 15", note: "Ouverture « Vivre ensemble », document A « La Louve », Vocabulaire « L'alimentation »" },
      { bookKey: "vocabulaireProgInter", pages: "chap. L'alimentation", note: "Listes thématiques et exercices de réemploi" },
    ],
    steps: [
      {
        type: "warmup",
        title: "Mise en route",
        emoji: "🛒",
        intro: "Cette unité parle de la vie en groupe : les courses, les voisins, la colocation. On commence par le supermarché !",
        questions: [
          "Où faites-vous vos courses : au supermarché, au marché, en ligne ?",
          "Qu'est-ce qui est le plus important pour vous : le prix, la qualité ou l'origine des produits ?",
          "Pourriez-vous travailler gratuitement dans votre supermarché pour payer moins cher ?",
        ],
        keywords: ["les courses", "un supermarché", "un produit local", "le prix", "ensemble"],
      },
      {
        type: "document",
        title: "La Louve : le supermarché où les clients travaillent",
        kind: "lecture",
        source: "Article adapté · d'après Édito B1, Unité 1, document A (p. 12)",
        paragraphs: [
          "Dans le 18e arrondissement de Paris, un supermarché pas comme les autres attire chaque semaine de nouveaux curieux. À La Louve, il n'y a pas de clients ordinaires : tous les membres sont aussi propriétaires du magasin.",
          "Le principe est simple. Pour faire ses courses, chaque coopérateur achète des parts et donne trois heures de son temps toutes les quatre semaines : il remplit les étals, passe à la caisse ou range le stock. Grâce à ce travail bénévole, les prix sont 20 à 40 % moins chers que dans la grande distribution.",
          "Mais les membres ne viennent pas seulement pour les prix. Ils choisissent ensemble les produits : des fruits et légumes de saison, des laitages de petites fermes, de la viande issue d'éleveurs de la région, beaucoup de produits avec le label bio ou issus du commerce équitable.",
          "« Avant, je faisais mes provisions à l'hypermarché, je remplissais mon chariot sans lire les étiquettes, raconte Inès, 34 ans. Ici, je connais les producteurs et je parle avec mes voisins pendant que je fais la queue. C'est un vrai lieu de vie ! »",
        ],
        highlights: [
          "les étals",
          "passe à la caisse",
          "la grande distribution",
          "fruits et légumes de saison",
          "laitages",
          "éleveurs",
          "label bio",
          "commerce équitable",
          "faisais mes provisions",
          "chariot",
          "lire les étiquettes",
          "fais la queue",
        ],
        glossary: [
          { term: "coopérateur", definitionFr: "membre d'une coopérative : il participe au travail et aux décisions" },
          { term: "les étals", definitionFr: "les tables ou rayons où on expose les fruits, les légumes, le poisson…" },
          { term: "la grande distribution", definitionFr: "les grands supermarchés et hypermarchés (Carrefour, Leclerc…)" },
          { term: "bénévole", definitionFr: "qu'on fait sans être payé" },
          { term: "le commerce équitable", definitionFr: "un commerce qui paie un prix juste aux producteurs" },
        ],
      },
      {
        type: "comprehension",
        title: "Compréhension guidée",
        items: [
          {
            id: "b1u1l1-c1",
            prompt: "Qu'est-ce qui rend La Louve différente d'un supermarché classique ?",
            options: [
              "Les clients sont aussi les propriétaires et les travailleurs",
              "On y vend seulement des produits importés",
              "Le magasin est ouvert uniquement le week-end",
            ],
            correctIndex: 0,
            explanation: "« Il n'y a pas de clients ordinaires : tous les membres sont aussi propriétaires. » Ils travaillent aussi trois heures par mois.",
            hint: "Relisez la première phrase du deuxième paragraphe : qui travaille dans le magasin ?",
          },
          {
            id: "b1u1l1-c2",
            prompt: "Pourquoi les prix sont-ils plus bas ?",
            options: [
              "Parce que la mairie paie une partie des produits",
              "Parce que les membres travaillent sans être payés",
              "Parce que les produits sont de mauvaise qualité",
            ],
            correctIndex: 1,
            explanation: "« Grâce à ce travail bénévole, les prix sont 20 à 40 % moins chers. »",
            hint: "Cherchez le mot « grâce à » : il donne la cause.",
          },
          {
            id: "b1u1l1-c3",
            prompt: "Selon Inès, qu'est-ce qui a changé dans sa façon de faire les courses ?",
            options: [
              "Elle achète plus de plats préparés",
              "Elle va maintenant à l'hypermarché",
              "Elle connaît les producteurs et parle avec ses voisins",
            ],
            correctIndex: 2,
            explanation: "« Ici, je connais les producteurs et je parle avec mes voisins. » Avant, elle ne lisait même pas les étiquettes.",
          },
        ],
      },
      {
        type: "vocabulary",
        title: "Les mots de l'alimentation",
        groups: [
          {
            title: "Les aliments",
            items: [
              { fr: "les laitages / les produits laitiers", definitionFr: "le lait, le yaourt, le fromage", example: "Je prends des laitages d'une petite ferme." },
              { fr: "les légumes secs", definitionFr: "les lentilles, les pois chiches, les haricots", example: "Les légumes secs se conservent longtemps." },
              { fr: "les fruits de mer", definitionFr: "les crevettes, les moules, les huîtres", example: "En Bretagne, on mange beaucoup de fruits de mer." },
              { fr: "un plat préparé", definitionFr: "un plat déjà cuisiné, qu'on réchauffe", example: "Le soir, je mange souvent un plat préparé." },
              { fr: "la viande blanche / rouge", definitionFr: "le poulet / le bœuf", example: "Il préfère la viande blanche." },
            ],
          },
          {
            title: "Faire ses courses",
            items: [
              { fr: "faire des provisions", definitionFr: "acheter beaucoup de produits pour plusieurs jours", example: "Le samedi, nous faisons des provisions pour la semaine." },
              { fr: "remplir son chariot", definitionFr: "mettre ses achats dans le grand panier à roues", example: "Il a rempli son chariot en dix minutes." },
              { fr: "comparer les prix", definitionFr: "regarder quel produit est le moins cher", example: "Je compare toujours les prix avant d'acheter." },
              { fr: "lire les étiquettes", definitionFr: "regarder la composition et l'origine d'un produit", example: "Elle lit les étiquettes pour éviter le sucre." },
              { fr: "passer à la caisse / faire la queue", definitionFr: "payer / attendre son tour", example: "On a fait la queue vingt minutes avant de passer à la caisse." },
            ],
          },
          {
            title: "L'origine des produits",
            items: [
              { fr: "l'agriculteur, l'agricultrice", definitionFr: "la personne qui cultive la terre", example: "Cet agriculteur cultive des pommes de terre." },
              { fr: "l'éleveur, l'éleveuse", definitionFr: "la personne qui élève des animaux (vaches, moutons…)", example: "L'éleveuse produit du lait et du fromage." },
              { fr: "le label bio", definitionFr: "un logo qui garantit une production sans pesticides chimiques", example: "Ces carottes ont le label bio." },
              { fr: "le commerce équitable", definitionFr: "un commerce qui paie un prix juste aux producteurs", example: "Ce café vient du commerce équitable." },
            ],
          },
        ],
        expressions: [
          { fr: "avoir du pain sur la planche", meaningFr: "avoir beaucoup de travail" },
          { fr: "avoir la pêche / avoir la frite", meaningFr: "être très en forme" },
          { fr: "raconter des salades", meaningFr: "dire des mensonges" },
          { fr: "être un navet", meaningFr: "être un très mauvais film" },
          { fr: "se fendre la poire", meaningFr: "rire beaucoup" },
        ],
      },
      {
        type: "practice",
        title: "Pratique guidée",
        levels: [
          {
            label: "Niveau 1 · Reconnaître",
            sourceNote: "D'après Édito B1 p. 15 (ex. 1 et 4)",
            choice: [
              {
                id: "b1u1l1-p1",
                prompt: "Lequel de ces produits est impérissable (il se conserve très longtemps) ?",
                options: ["le poisson frais", "les légumes secs", "le yaourt"],
                correctIndex: 1,
                explanation: "Les lentilles ou les pois chiches se gardent des mois. Le poisson et le yaourt sont des produits frais.",
              },
              {
                id: "b1u1l1-p2",
                prompt: "« Ce film ? Franchement, c'est un navet ! » Cela veut dire que le film est…",
                options: ["excellent", "très mauvais", "très long"],
                correctIndex: 1,
                explanation: "« Être un navet » = être un mauvais film.",
              },
              {
                id: "b1u1l1-p3",
                prompt: "« Arrête de raconter des salades ! » Votre ami…",
                options: ["parle de cuisine", "dit des mensonges", "mange trop"],
                correctIndex: 1,
                explanation: "« Raconter des salades » = dire des choses fausses.",
              },
            ],
          },
          {
            label: "Niveau 2 · Compléter",
            sourceNote: "D'après Édito B1 p. 15 (ex. 7) et Vocabulaire Progressif",
            typed: [
              {
                id: "b1u1l1-t1",
                prompt: "Jean cultive des fruits et des légumes, il est…",
                sentence: "Jean travaille la terre : il est ____ .",
                acceptedAnswers: ["agriculteur", "paysan"],
                explanation: "La personne qui travaille la terre est un agriculteur (ou un paysan).",
                hint: "Le mot contient « agri- », comme dans « agriculture ».",
              },
              {
                id: "b1u1l1-t2",
                prompt: "Odile a un troupeau de vaches, elle est…",
                sentence: "Odile produit du lait et de la viande : elle est ____ .",
                acceptedAnswers: ["éleveuse", "eleveuse", "paysanne"],
                explanation: "Elle élève des animaux : c'est une éleveuse.",
                hint: "Le verbe est « élever » des animaux.",
              },
              {
                id: "b1u1l1-t3",
                prompt: "Avant de payer, il faut souvent attendre…",
                sentence: "Le samedi, on doit faire la ____ à la caisse.",
                acceptedAnswers: ["queue"],
                explanation: "« Faire la queue » = attendre son tour.",
              },
            ],
          },
          {
            label: "Niveau 3 · Réemployer",
            sourceNote: "Réemploi libre des expressions",
            typed: [
              {
                id: "b1u1l1-t4",
                prompt: "Remplacez « je suis très en forme » par une expression avec un aliment.",
                sentence: "Ce matin, je suis très en forme !",
                acceptedAnswers: ["ce matin, j'ai la pêche !", "ce matin, j'ai la frite !", "j'ai la pêche", "j'ai la frite"],
                acceptPattern: "(j'ai|j’ai) la (pêche|peche|frite)",
                explanation: "« Avoir la pêche » ou « avoir la frite » = être très en forme.",
                hint: "C'est un fruit rond et orange… ou une pomme de terre frite !",
              },
            ],
          },
        ],
      },
      {
        type: "production",
        title: "Production · Mes habitudes de courses",
        mode: "écrit",
        prompt: "Décrivez vos habitudes : où, quand et comment faites-vous vos courses ? Faites-vous attention à l'origine des produits ?",
        minWords: 50,
        targetPatterns: [
          { label: "Vocabulaire des courses", pattern: "(provisions|chariot|caisse|queue|étiquette|etiquette|comparer|compare)" },
          { label: "Origine des produits", pattern: "(bio|équitable|equitable|local|locaux|producteur|ferme|agricult|éleveu|eleveu)" },
          { label: "Aliments", pattern: "(laitage|légume|legume|fruit|viande|poisson|céréale|cereale|plat préparé|plat prepare)" },
        ],
        usefulPhrases: ["D'habitude, je…", "Je fais mes provisions…", "Je fais attention à…", "Je préfère acheter…", "Le plus important pour moi, c'est…"],
        model:
          "D'habitude, je fais mes provisions le samedi matin dans un petit supermarché près de chez moi. Je compare les prix, mais je lis aussi les étiquettes, parce que je fais attention au sucre. J'achète surtout des fruits et des légumes de saison et des laitages. Quand c'est possible, je choisis des produits locaux ou avec le label bio. Je n'aime pas faire la queue, alors j'évite les heures de pointe !",
      },
      {
        type: "recap",
        title: "Bilan du jour",
        learned: [
          "Le principe d'un supermarché coopératif (La Louve)",
          "Trois familles de mots : les aliments, faire ses courses, l'origine des produits",
          "Cinq expressions imagées : avoir la pêche, raconter des salades…",
        ],
        canDo: ["Je peux décrire mes habitudes de courses", "Je peux comprendre un article court sur la consommation"],
        vocabToReview: ["faire des provisions", "lire les étiquettes", "l'éleveur", "le commerce équitable", "avoir du pain sur la planche"],
        nextStep: "Leçon 2 : à La Louve, « il faut que chacun travaille »… Découvrez le subjonctif présent !",
      },
    ],
  },

  // ======================= LEÇON 2 · LE SUBJONCTIF PRÉSENT =======================
  {
    id: "b1-u1-l2",
    stageId: STAGE,
    level: "B1",
    order: 2,
    title: "« Il faut que… » : le subjonctif présent",
    subtitle: "Exprimer une obligation, une permission, une interdiction",
    focus: "grammaire",
    skill: "Grammar",
    minutes: 20,
    objectives: [
      "Former le subjonctif présent des verbes réguliers et irréguliers",
      "Exprimer une obligation, une permission, une interdiction",
      "Choisir entre infinitif et subjonctif",
    ],
    sources: [
      { bookKey: "editoB1", pages: "p. 13 et 14", note: "Compréhension orale « Ce sont les clients qui travaillent » + Grammaire « Le subjonctif présent »" },
      { bookKey: "grammaireProgInter", pages: "p. 228 et suiv.", note: "Le subjonctif : formation, verbes irréguliers, emplois" },
      { bookKey: "modernFrenchGrammarWb", pages: "Functions", note: "Obligation, permission, interdiction" },
    ],
    steps: [
      {
        type: "warmup",
        title: "Mise en route",
        emoji: "📜",
        intro: "Chaque groupe a ses règles : une famille, une colocation, un supermarché coopératif…",
        questions: [
          "Quand vous étiez enfant, qu'est-ce qui était interdit chez vous ?",
          "Qu'est-ce que vos parents vous permettaient de faire ?",
          "Dans votre travail, y a-t-il une règle que vous trouvez inutile ?",
        ],
        keywords: ["une règle", "obligatoire", "interdit", "permis", "avoir le droit de"],
      },
      {
        type: "document",
        title: "Ce sont les clients qui travaillent",
        kind: "écoute",
        source: "Dialogue adapté · d'après Édito B1, Unité 1, compréhension orale (p. 13)",
        dialogue: [
          { speaker: "Journaliste", text: "Nadja, vous êtes coopératrice à La Louve depuis l'ouverture. Qu'est-ce qu'il faut faire pour devenir membre ?" },
          { speaker: "Nadja", text: "D'abord, il faut que vous achetiez des parts : cent euros, ou dix euros pour les étudiants. Ensuite, il faut que chaque membre fasse un service de trois heures toutes les quatre semaines." },
          { speaker: "Journaliste", text: "Et si on n'a pas le temps ?" },
          { speaker: "Nadja", text: "On a le droit d'échanger son service avec quelqu'un, mais il est interdit de ne jamais venir ! Nous ne voulons pas que La Louve devienne un supermarché bio pour les gens aisés. Nous voulons que tout le monde puisse manger bien, même avec un petit budget." },
          { speaker: "Journaliste", text: "Et vous-même, qu'est-ce que vous faites pendant votre service ?" },
          { speaker: "Nadja", text: "Je suis souvent aux fruits et légumes. Il faut que les étals soient beaux et colorés ! Et puis il est permis de goûter avant d'acheter, c'est un vrai plaisir." },
        ],
        highlights: [
          "il faut que vous achetiez",
          "il faut que chaque membre fasse",
          "On a le droit d'échanger",
          "il est interdit de ne jamais venir",
          "Nous ne voulons pas que La Louve devienne",
          "Nous voulons que tout le monde puisse",
          "Il faut que les étals soient",
          "il est permis de goûter",
        ],
        glossary: [
          { term: "une part", definitionFr: "un petit morceau du capital : on devient un peu propriétaire" },
          { term: "aisé", definitionFr: "qui a beaucoup d'argent, riche" },
          { term: "un service", definitionFr: "ici : une période de travail dans le magasin" },
        ],
      },
      {
        type: "comprehension",
        title: "Compréhension guidée",
        items: [
          {
            id: "b1u1l2-c1",
            prompt: "Quelles sont les deux conditions pour devenir membre ?",
            options: [
              "Habiter le quartier et avoir une voiture",
              "Acheter des parts et faire trois heures de service par mois",
              "Être étudiant et parler anglais",
            ],
            correctIndex: 1,
            explanation: "« Il faut que vous achetiez des parts… il faut que chaque membre fasse un service de trois heures. »",
          },
          {
            id: "b1u1l2-c2",
            prompt: "Qu'est-ce qui est interdit ?",
            options: ["Échanger son service", "Goûter les fruits", "Ne jamais venir faire son service"],
            correctIndex: 2,
            explanation: "« On a le droit d'échanger son service… mais il est interdit de ne jamais venir. »",
            hint: "Cherchez l'expression « il est interdit de ».",
          },
          {
            id: "b1u1l2-c3",
            prompt: "Que ne veulent pas les coopérateurs ?",
            options: [
              "Que La Louve devienne un magasin pour les riches",
              "Que les prix baissent",
              "Que les étudiants deviennent membres",
            ],
            correctIndex: 0,
            explanation: "« Nous ne voulons pas que La Louve devienne un supermarché bio pour les gens aisés. »",
          },
        ],
      },
      {
        type: "concept",
        title: "Conceptualisation · Observez → Réfléchissez → La règle",
        observe: [
          { sentence: "Il faut que vous achetiez des parts.", highlight: "achetiez" },
          { sentence: "Il faut que chaque membre fasse un service.", highlight: "fasse" },
          { sentence: "Nous ne voulons pas que La Louve devienne un supermarché pour les gens aisés.", highlight: "devienne" },
          { sentence: "Il est permis de goûter avant d'acheter.", highlight: "goûter" },
        ],
        reflect: {
          id: "b1u1l2-r1",
          prompt: "Comparez : « il faut que vous achetiez » et « il est permis de goûter ». Quand utilise-t-on le subjonctif ?",
          options: [
            "Après « que », quand le deuxième verbe a un sujet précis (vous, chaque membre…)",
            "Toujours après une expression d'obligation, même sans « que »",
            "Seulement avec les verbes au passé",
          ],
          correctIndex: 0,
          explanation: "« Il faut que + sujet + subjonctif » (règle pour une personne précise). « Il faut / il est permis de + infinitif » (règle générale, sans sujet).",
          hint: "Regardez le petit mot entre l'expression et le verbe : « que » ou « de » ?",
        },
        card: {
          title: "Le subjonctif présent",
          summary:
            "On utilise le subjonctif après des expressions d'obligation, de volonté, de permission ou d'interdiction suivies de « que » + un sujet. Formation : radical de « ils » au présent + -e, -es, -e, -ions, -iez, -ent.",
          table: {
            headers: ["", "parler (ils parlent)", "finir (ils finissent)", "prendre (ils prennent)"],
            rows: [
              ["que je", "parle", "finisse", "prenne"],
              ["que tu", "parles", "finisses", "prennes"],
              ["qu'il/elle/on", "parle", "finisse", "prenne"],
              ["que nous", "parlions", "finissions", "prenions"],
              ["que vous", "parliez", "finissiez", "preniez"],
              ["qu'ils/elles", "parlent", "finissent", "prennent"],
            ],
          },
          uses: [
            { label: "Obligation", example: "Il faut que / il est obligatoire que tu viennes." },
            { label: "Volonté", example: "Je veux que / je souhaite que vous soyez à l'heure." },
            { label: "Permission", example: "Je permets / j'accepte que tu sortes ce soir." },
            { label: "Interdiction", example: "Je refuse / j'interdis qu'il fasse du bruit." },
            { label: "Irréguliers à connaître", example: "être → que je sois · avoir → que j'aie · aller → que j'aille · faire → que je fasse · pouvoir → que je puisse · savoir → que je sache · vouloir → que je veuille" },
          ],
          pitfalls: [
            "Même sujet = infinitif : « Je veux partir » (et non « je veux que je parte »).",
            "« Nous » et « vous » ressemblent à l'imparfait : que nous prenions, que vous alliez.",
            "« Il est permis de / on a le droit de / il est interdit de » + infinitif : pas de subjonctif sans « que ».",
          ],
        },
      },
      {
        type: "practice",
        title: "Pratique guidée",
        levels: [
          {
            label: "Niveau 1 · Reconnaître",
            sourceNote: "D'après Édito B1 p. 14 (ex. 1 et 5)",
            choice: [
              {
                id: "b1u1l2-p1",
                prompt: "« qu'elles aillent » : quel est l'infinitif ?",
                options: ["avoir", "aller", "ailler"],
                correctIndex: 1,
                explanation: "aller → que j'aille, qu'elles aillent (mais que nous allions).",
              },
              {
                id: "b1u1l2-p2",
                prompt: "« que nous sachions » : quel est l'infinitif ?",
                options: ["savoir", "sacher", "sortir"],
                correctIndex: 0,
                explanation: "savoir → que je sache, que nous sachions.",
              },
              {
                id: "b1u1l2-p3",
                prompt: "Quelle phrase est correcte ?",
                options: ["Je veux que je parte tôt.", "Je veux partir tôt.", "Je veux que partir tôt."],
                correctIndex: 1,
                explanation: "Même sujet (je… je) → infinitif : « Je veux partir ».",
                hint: "Qui veut ? Qui part ? Si c'est la même personne…",
              },
            ],
          },
          {
            label: "Niveau 2 · Conjuguer",
            sourceNote: "D'après Grammaire Progressive Intermédiaire (Le subjonctif)",
            typed: [
              {
                id: "b1u1l2-t1",
                prompt: "participer → subjonctif",
                sentence: "Il faut que chaque membre ____ (participer) à la vie du magasin.",
                acceptedAnswers: ["participe"],
                explanation: "ils participent → que chaque membre participe.",
                hint: "Partez de « ils participent » et enlevez -ent.",
              },
              {
                id: "b1u1l2-t2",
                prompt: "choisir → subjonctif",
                sentence: "Nous voulons que les membres ____ (choisir) les produits ensemble.",
                acceptedAnswers: ["choisissent"],
                explanation: "ils choisissent → qu'ils choisissent.",
              },
              {
                id: "b1u1l2-t3",
                prompt: "faire → subjonctif",
                sentence: "Il faut que vous ____ (faire) votre service ce samedi.",
                acceptedAnswers: ["fassiez"],
                explanation: "faire est irrégulier : que je fasse, que vous fassiez.",
                hint: "Le radical irrégulier de « faire » est « fass- ».",
              },
              {
                id: "b1u1l2-t4",
                prompt: "être → subjonctif",
                sentence: "Je ne veux pas que le magasin ____ (être) réservé aux riches.",
                acceptedAnswers: ["soit"],
                explanation: "être : que je sois, qu'il soit, que nous soyons.",
              },
              {
                id: "b1u1l2-t5",
                prompt: "pouvoir → subjonctif",
                sentence: "Nous souhaitons que tout le monde ____ (pouvoir) bien manger.",
                acceptedAnswers: ["puisse"],
                explanation: "pouvoir : que je puisse, qu'il puisse.",
              },
            ],
          },
          {
            label: "Niveau 3 · Reformuler",
            sourceNote: "D'après Édito B1 p. 14 (ex. 6) et Modern French Grammar Workbook",
            typed: [
              {
                id: "b1u1l2-t6",
                prompt: "Reformulez avec « il faut que ».",
                sentence: "Je suis obligé d'aller travailler.",
                acceptedAnswers: ["il faut que j'aille travailler", "il faut que j'aille travailler."],
                acceptPattern: "il faut que j['’]aille travailler",
                explanation: "aller → que j'aille.",
                hint: "Il faut que + je + subjonctif de « aller ».",
              },
              {
                id: "b1u1l2-t7",
                prompt: "Reformulez avec « je ne veux pas que ».",
                sentence: "Ne mettez pas vos pieds sur la table !",
                acceptedAnswers: ["je ne veux pas que vous mettiez vos pieds sur la table"],
                acceptPattern: "je ne veux pas que vous mettiez vos pieds sur la table",
                explanation: "ils mettent → que vous mettiez.",
              },
            ],
          },
        ],
      },
      {
        type: "production",
        title: "Production · Les règles de ma maison",
        mode: "oral",
        prompt: "Vous accueillez un(e) colocataire français(e). Expliquez-lui les règles de votre appartement : ce qui est obligatoire, permis et interdit. Parlez (ou écrivez) au moins 5 phrases.",
        minWords: 45,
        targetPatterns: [
          { label: "Obligation + subjonctif", pattern: "(il faut que|il est obligatoire que|il est nécessaire que|il est necessaire que)" },
          { label: "Volonté / interdiction + subjonctif", pattern: "(je (ne )?veux (pas )?que|je refuse que|je souhaite que|j'interdis que)" },
          { label: "Permission / interdiction + infinitif", pattern: "(il est permis de|on a le droit de|tu as le droit de|il est interdit de)" },
        ],
        usefulPhrases: ["Il faut que tu…", "Je ne veux pas que…", "Tu as le droit de…", "Il est interdit de…", "Je souhaite que nous…"],
        model:
          "Bienvenue ! Il y a quelques règles simples. D'abord, il faut que tu fasses la vaisselle après chaque repas. Tu as le droit d'inviter des amis, mais je ne veux pas que vous fassiez du bruit après 22 heures. Il est interdit de fumer dans l'appartement. Et le dimanche, je souhaite que nous fassions les courses ensemble au marché !",
      },
      {
        type: "recap",
        title: "Bilan du jour",
        learned: [
          "Formation du subjonctif : radical de « ils » + -e, -es, -e, -ions, -iez, -ent",
          "Sept irréguliers : être, avoir, aller, faire, pouvoir, savoir, vouloir",
          "« que » + sujet → subjonctif · même sujet ou règle générale → infinitif",
        ],
        canDo: ["Je peux exprimer une règle : obligation, permission, interdiction", "Je peux comprendre les règles d'un lieu collectif"],
        vocabToReview: ["que je fasse", "que j'aille", "que je puisse", "il est interdit de", "avoir le droit de"],
        nextStep: "Leçon 3 : « Il vaudrait mieux que tu… » — donner des conseils à un voisin.",
      },
    ],
  },

  // ======================= LEÇON 3 · CONSEILLER + PHONÉTIQUE =======================
  {
    id: "b1-u1-l3",
    stageId: STAGE,
    level: "B1",
    order: 3,
    title: "Bien vivre avec ses voisins : conseiller",
    subtitle: "Conseil général (infinitif) ou personnel (subjonctif) · le mot phonétique",
    focus: "grammaire",
    skill: "Writing",
    minutes: 20,
    objectives: [
      "Donner un conseil général ou personnel",
      "Choisir entre infinitif et subjonctif après une expression de conseil",
      "Prononcer par groupes rythmiques (mots phonétiques)",
    ],
    sources: [
      { bookKey: "editoB1", pages: "p. 16–18 et 15", note: "Document B « Faites-vous des amis dans votre voisinage », Grammaire « Conseiller », Phonétique « le mot phonétique »" },
      { bookKey: "grammaireProgInter", pages: "p. 136", note: "L'expression de la politesse, du conseil (conditionnel)" },
      { bookKey: "modernFrenchGrammarWb", pages: "Functions", note: "Giving advice" },
    ],
    steps: [
      {
        type: "warmup",
        title: "Mise en route",
        emoji: "🏢",
        intro: "La Fête des voisins existe en France depuis 1999 : un soir de mai, les habitants d'un immeuble partagent un repas.",
        questions: [
          "Connaissez-vous vos voisins ? Comment sont vos relations ?",
          "Êtes-vous plutôt un voisin amical, serviable… ou fantôme ?",
          "Qu'est-ce qui vous dérange le plus chez un voisin ?",
        ],
        keywords: ["le voisinage", "serviable", "rendre service", "le bruit", "la Fête des voisins"],
      },
      {
        type: "document",
        title: "Faites-vous des amis dans votre voisinage !",
        kind: "lecture",
        source: "Article adapté · d'après Édito B1, Unité 1, document B (p. 16)",
        paragraphs: [
          "Selon un sondage réalisé pour la Fête des voisins, 82 % des Français ont des relations cordiales avec leur voisinage. Ils sont plutôt bienveillants : 72 % se rendent service, par exemple pour réceptionner un colis, arroser les plantes pendant les vacances ou prêter une perceuse.",
          "Pourtant, presque un Français sur dix a déjà déménagé à cause de ses voisins ! Alors, voici quelques conseils pour rester en bons termes.",
          "Ce qui gêne le plus, ce sont les travaux : si vous utilisez un marteau, il vaudrait mieux respecter les horaires autorisés. Ce serait mieux de ne pas laisser votre chien aboyer pendant des heures. Et si vous organisez une fête, il est conseillé de mettre un petit mot dans le hall de l'immeuble.",
          "Enfin, un conseil personnel de notre rédaction : si vous venez d'emménager, il faudrait que vous alliez frapper chez vos voisins pour vous présenter. Un sourire, et la relation commence bien !",
        ],
        highlights: [
          "il vaudrait mieux respecter",
          "Ce serait mieux de ne pas laisser",
          "il est conseillé de mettre",
          "il faudrait que vous alliez",
        ],
        glossary: [
          { term: "cordial", definitionFr: "aimable, sympathique" },
          { term: "bienveillant", definitionFr: "qui veut du bien aux autres, gentil" },
          { term: "rendre service", definitionFr: "aider quelqu'un" },
          { term: "en bons termes", definitionFr: "avec de bonnes relations" },
          { term: "emménager", definitionFr: "s'installer dans un nouveau logement (≠ déménager : quitter son logement)" },
        ],
      },
      {
        type: "comprehension",
        title: "Compréhension guidée",
        items: [
          {
            id: "b1u1l3-c1",
            prompt: "Quel est le résultat principal du sondage ?",
            options: [
              "La majorité des Français a de bonnes relations avec ses voisins",
              "Les Français ne parlent jamais à leurs voisins",
              "La moitié des Français a déménagé à cause des voisins",
            ],
            correctIndex: 0,
            explanation: "82 % ont des relations cordiales. Seulement un sur dix a déménagé à cause de ses voisins.",
          },
          {
            id: "b1u1l3-c2",
            prompt: "Qu'est-ce qui dérange le plus les Français ?",
            options: ["Les fêtes", "Les travaux", "Les animaux"],
            correctIndex: 1,
            explanation: "« Ce qui gêne le plus, ce sont les travaux. »",
          },
          {
            id: "b1u1l3-c3",
            prompt: "Que conseille la rédaction à un nouvel habitant ?",
            options: [
              "Organiser une grande fête",
              "Mettre un mot dans le hall",
              "Aller se présenter chez ses voisins",
            ],
            correctIndex: 2,
            explanation: "« Il faudrait que vous alliez frapper chez vos voisins pour vous présenter. »",
          },
        ],
      },
      {
        type: "concept",
        title: "Conceptualisation · Observez → Réfléchissez → La règle",
        observe: [
          { sentence: "Il vaudrait mieux respecter les horaires autorisés.", highlight: "respecter" },
          { sentence: "Il est conseillé de mettre un petit mot dans le hall.", highlight: "mettre" },
          { sentence: "Il faudrait que vous alliez frapper chez vos voisins.", highlight: "alliez" },
          { sentence: "Il vaudrait mieux que tu fasses le point sur tes critères.", highlight: "fasses" },
        ],
        reflect: {
          id: "b1u1l3-r1",
          prompt: "Les deux premiers conseils s'adressent à tout le monde ; les deux derniers à une personne précise. Quelle est la différence de forme ?",
          options: [
            "Conseil général → infinitif ; conseil à une personne précise → que + sujet + subjonctif",
            "Conseil général → subjonctif ; conseil personnel → infinitif",
            "Il n'y a aucune différence",
          ],
          correctIndex: 0,
          explanation: "Général : « il vaudrait mieux respecter ». Personnel : « il faudrait que vous alliez ».",
          hint: "Cherchez « que » + un sujet (vous, tu) dans les phrases 3 et 4.",
        },
        card: {
          title: "Pour conseiller",
          summary:
            "Le conditionnel (vaudrait, faudrait, serait, devrais, pourrais) rend le conseil plus poli. Conseil général → infinitif. Conseil adressé à quelqu'un avec « que » → subjonctif.",
          table: {
            headers: ["+ infinitif", "+ que + subjonctif"],
            rows: [
              ["Il vaut mieux / il vaudrait mieux + infinitif", "Il vaut mieux / il vaudrait mieux que tu + subj."],
              ["Il faudrait + infinitif", "Il faudrait que vous + subj."],
              ["Il est préférable / conseillé / recommandé de…", "Il est préférable que tu + subj."],
              ["C'est mieux / ce serait mieux de…", "—"],
              ["Tu devrais / tu pourrais / tu ferais mieux de…", "—"],
              ["Je te conseille / recommande de…", "—"],
            ],
          },
          uses: [
            { label: "Conseil général", example: "Il vaut mieux louer qu'acheter quand on est étudiant." },
            { label: "Conseil personnel (infinitif)", example: "Tu devrais visiter l'appartement avant de signer." },
            { label: "Conseil personnel (subjonctif)", example: "Il vaudrait mieux que tu choisisses un quartier calme." },
          ],
          pitfalls: [
            "« Je te conseille de + infinitif » — jamais « je te conseille que ».",
            "« Tu ferais mieux de » (conditionnel de faire) — pas « tu fais mieux de ».",
            "Le conditionnel de « valoir » : il vaudrait (avec -d-).",
          ],
        },
      },
      {
        type: "phonetics",
        title: "Phonétique · Le mot phonétique",
        rule:
          "En français, on ne prononce pas mot par mot, mais par groupes rythmiques d'environ quatre syllabes (les « mots phonétiques »). Le verbe reste avec son pronom, le nom avec ses déterminants. Entre deux groupes : une micro-pause, avec une légère montée de la voix. L'accent tombe sur la dernière syllabe du groupe.",
        examples: [
          "Il vaudrait mieux | que tu déménages.",
          "Ce serait mieux | de ne pas laisser | votre chien aboyer.",
          "Si vous venez | d'emménager, | présentez-vous | à vos voisins.",
          "Je veux | et j'exige | des excuses !",
        ],
        tip: "Écoutez chaque phrase, puis répétez-la en respectant les pauses (|). Allongez légèrement la dernière syllabe de chaque groupe.",
      },
      {
        type: "practice",
        title: "Pratique guidée",
        levels: [
          {
            label: "Niveau 1 · Reconnaître",
            sourceNote: "D'après Édito B1 p. 18 (ex. 1–3)",
            choice: [
              {
                id: "b1u1l3-p1",
                prompt: "Quelle phrase donne un conseil général (pour tout le monde) ?",
                options: [
                  "Il vaut mieux comparer plusieurs annonces.",
                  "Il vaut mieux que tu compares ces deux annonces.",
                  "Je te conseille de comparer ces annonces.",
                ],
                correctIndex: 0,
                explanation: "Pas de sujet précis, pas de « te » : c'est un conseil général → infinitif.",
              },
              {
                id: "b1u1l3-p2",
                prompt: "Complétez : « Si tu veux un conseil, tu ____ parler à ton voisin. »",
                options: ["devrais", "doives", "dois que"],
                correctIndex: 0,
                explanation: "« Tu devrais » (conditionnel de devoir) + infinitif.",
              },
            ],
          },
          {
            label: "Niveau 2 · Infinitif ou subjonctif ?",
            sourceNote: "D'après Édito B1 p. 18 (ex. 4)",
            typed: [
              {
                id: "b1u1l3-t1",
                prompt: "déménager",
                sentence: "Ton appartement est trop bruyant : il vaudrait mieux que tu ____ .",
                acceptedAnswers: ["déménages", "demenages"],
                explanation: "« que tu » → subjonctif : que tu déménages.",
              },
              {
                id: "b1u1l3-t2",
                prompt: "construire",
                sentence: "Dans cette ville, il faudrait ____ plus de logements étudiants.",
                acceptedAnswers: ["construire"],
                explanation: "Pas de « que » : conseil général → infinitif.",
              },
              {
                id: "b1u1l3-t3",
                prompt: "laisser",
                sentence: "Avant les vacances, il faudrait que vous ____ une clé à la gardienne.",
                acceptedAnswers: ["laissiez"],
                explanation: "« que vous » → subjonctif : que vous laissiez.",
              },
              {
                id: "b1u1l3-t4",
                prompt: "choisir",
                sentence: "Tu cuisines beaucoup : il vaut mieux que tu ____ une cuisine équipée.",
                acceptedAnswers: ["choisisses"],
                explanation: "ils choisissent → que tu choisisses.",
                hint: "Partez de « ils choisissent ».",
              },
            ],
          },
          {
            label: "Niveau 3 · Conseiller librement",
            sourceNote: "D'après Édito B1 p. 18 (ex. 5)",
            typed: [
              {
                id: "b1u1l3-t5",
                prompt: "Donnez un conseil à votre ami avec « tu devrais » ou « tu ferais mieux de ».",
                sentence: "(ne pas faire de bruit le soir)",
                acceptedAnswers: ["tu devrais ne pas faire de bruit le soir", "tu ferais mieux de ne pas faire de bruit le soir"],
                acceptPattern: "(tu devrais|tu ferais mieux de) (ne pas faire|éviter de faire|eviter de faire) (de |du )?bruit",
                explanation: "Tu devrais / tu ferais mieux de + infinitif. La négation « ne pas » se place devant l'infinitif.",
                hint: "Avec un infinitif, « ne pas » reste ensemble : « ne pas faire ».",
              },
            ],
          },
        ],
      },
      {
        type: "production",
        title: "Production · Répondre au courriel de Perrine (type DELF)",
        mode: "écrit",
        context:
          "Chère amie,\nJe viens de trouver un emploi à Paris et je dois m'installer la semaine prochaine. Je n'ai pas eu le temps de chercher un logement et je ne sais pas par où commencer. Je sais que tu y as vécu plusieurs années : tu pourrais me donner quelques conseils ?\nÀ très bientôt,\nPerrine",
        prompt: "Répondez à Perrine. Donnez-lui au moins quatre conseils (logement, quartier, voisins), avec des structures variées : infinitif ET subjonctif.",
        minWords: 80,
        targetPatterns: [
          { label: "Conseil + infinitif", pattern: "(tu devrais|tu pourrais|tu ferais mieux de|je te conseille de|je te recommande de|il est conseillé de|il est preferable de|il est préférable de|ce serait mieux de)" },
          { label: "Conseil + subjonctif", pattern: "(il faudrait que|il vaudrait mieux que|il vaut mieux que|il est préférable que|il est preferable que)" },
          { label: "Formule de lettre", pattern: "(chère|chere|bises|à bientôt|a bientot|amitiés|amities|je t'embrasse)" },
        ],
        usefulPhrases: ["Je suis très contente pour toi !", "Si tu veux un conseil, tu devrais…", "Il vaudrait mieux que tu…", "Je te conseille de…", "Bon courage et à très vite !"],
        model:
          "Chère Perrine,\nFélicitations pour ton nouveau travail ! Paris, c'est génial, mais trouver un logement n'est pas facile. Si tu veux un conseil, tu devrais d'abord chercher une chambre temporaire, par exemple en colocation. Il vaudrait mieux que tu choisisses un quartier bien desservi par le métro, comme le 11e. Je te conseille aussi de préparer un dossier complet avant les visites. Et quand tu seras installée, il faudrait que tu ailles te présenter à tes voisins : c'est très utile !\nJe t'embrasse,\nAmira",
      },
      {
        type: "recap",
        title: "Bilan du jour",
        learned: [
          "Conseil général → infinitif ; conseil personnel avec « que » → subjonctif",
          "Les formes polies au conditionnel : il vaudrait mieux, tu devrais, il faudrait",
          "Le mot phonétique : on parle par groupes de 4 syllabes environ",
        ],
        canDo: ["Je peux conseiller un ami par écrit (courriel DELF)", "Je peux parler de mes relations de voisinage"],
        vocabToReview: ["rendre service", "être en bons termes", "emménager / déménager", "il vaudrait mieux que", "tu ferais mieux de"],
        nextStep: "Leçon 4 : direction la Belgique et ses « kots » — et la négation « ne… que ».",
      },
    ],
  },
];
