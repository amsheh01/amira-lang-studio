import type { PracticeQuestion, Skill } from "./types";

export const EDITO_B1_DRIVE_URL =
  "https://drive.google.com/file/d/1tNQOugEsQj27d3tbXy3YvjC-YqSnTQf_/view?usp=sharing";

export interface LessonBrief {
  bookTitle: string;
  unitNumber: number;
  pageRange: string;
  driveUrl?: string;
  communicationGoals: string[];
  grammarFocus: Array<{
    title: string;
    rule: string;
    exampleFr: string;
  }>;
  keyVocabulary: Array<{ fr: string; en: string }>;
  phoneticsTip: string;
  authenticSpotlight: {
    title: string;
    summary: string;
  };
}

export interface EditoB1Unit {
  stageId: string;
  unitNumber: number;
  title: string;
  subtitle: string;
  primarySkill: Skill;
  lesson: LessonBrief;
  questions: PracticeQuestion[];
}

export const EDITO_B1_UNITS: EditoB1Unit[] = [
  {
    stageId: "stage-edito-b1-u1",
    unitNumber: 1,
    title: "Unité 1 · Vivre ensemble",
    subtitle: "Subjonctif présent, conseiller, négation & préfixes (p. 11)",
    primarySkill: "Grammar",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 1,
      pageRange: "pp. 11–26",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Exprimer son intérêt ou son indifférence",
        "Exprimer une obligation, une permission ou une interdiction",
        "Conseiller avec le subjonctif ou l'infinitif & décrire un logement",
      ],
      grammarFocus: [
        {
          title: "Le subjonctif présent (obligation & conseil)",
          rule: "Après « il faut que », « il vaut mieux que », « je conseille que », on utilise le subjonctif présent (radical de ils au présent + -e, -es, -e, -ions, -iez, -ent ; irréguliers : être → soit, avoir → ait, faire → fasse).",
          exampleFr: "« Pour faire partie de La Louve, il faut que vous achetiez 10 parts. »",
        },
        {
          title: "La négation, la restriction (ne… que) & les préfixes privatifs",
          rule: "« Ne… que » signifie « seulement ». Les préfixes in-, im-, il-, ir- forment le contraire (légal → illégal, possible → impossible, responsable → irresponsable).",
          exampleFr: "« Ce supermarché ne vend que des produits équitables et bio. »",
        },
      ],
      keyVocabulary: [
        { fr: "un supermarché coopératif", en: "cooperative supermarket" },
        { fr: "l'habitat participatif", en: "co-housing / shared living" },
        { fr: "la convivialité", en: "warmth / friendliness" },
        { fr: "des produits équitables", en: "fair-trade products" },
        { fr: "un(e) colocataire", en: "flatmate" },
      ],
      phoneticsTip:
        "Le mot phonétique et la virgule phonétique : prononcez chaque groupe de sens d'un seul souffle sans couper entre l'article et le nom.",
      authenticSpotlight: {
        title: "À La Louve : une autre idée du supermarché (p. 12)",
        summary:
          "Premier supermarché coopératif et participatif à Paris inspiré de Park Slope Food Coop : les membres achètent 10 parts et travaillent 3h/mois pour réduire les prix de 20 à 40 %.",
      },
    },
    questions: [
      {
        id: "eb1-u1-q1",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Le subjonctif présent (Édito B1 · Unité 1)",
        sourceBook: "Édito B1 · Unité 1, p. 12",
        prompt: "Conjuguez « acheter » au subjonctif présent (extrait de La Louve) :",
        frenchContext:
          "« Pour devenir membre de La Louve, il faut que vous ________ (acheter) dix parts à 10 euros. »",
        acceptedAnswers: ["achetiez"],
        displayAnswer: "achetiez",
        explanation:
          "Au subjonctif présent avec « vous », on ajoute -iez au radical de « nous achetons » → que vous achetiez.",
      },
      {
        id: "eb1-u1-q2",
        type: "mcq",
        skill: "Reading",
        level: "B1",
        topic: "Compréhension : La Louve (Édito B1 · Unité 1)",
        sourceBook: "Édito B1 · Unité 1, p. 12",
        prompt: "À La Louve, comment les membres réduisent-ils le prix des produits de 20 à 40 % ?",
        options: [
          "En travaillant trois heures par mois à la caisse ou à la mise en rayon",
          "En supprimant totalement les fruits et légumes frais",
          "En réservant le magasin uniquement aux grandes entreprises",
          "En vendant uniquement sur Internet",
        ],
        acceptedAnswers: [
          "En travaillant trois heures par mois à la caisse ou à la mise en rayon",
        ],
        displayAnswer:
          "En travaillant trois heures par mois à la caisse ou à la mise en rayon",
        explanation:
          "Tom Boothe explique que les 3 heures mensuelles des membres permettent de réduire les frais et de baisser les prix.",
      },
      {
        id: "eb1-u1-q3",
        type: "typing",
        skill: "Vocabulary",
        level: "B1",
        topic: "Préfixe privatif in-, im-, il-, ir- (Édito B1 · Unité 1)",
        sourceBook: "Édito B1 · Unité 1",
        prompt: "Formez le contraire de « légal » avec le préfixe privatif correct :",
        frenchContext: "« Stationner sur cette voie réservée est totalement ________ (contraire de légal). »",
        acceptedAnswers: ["illégal", "illegal"],
        displayAnswer: "illégal",
        explanation:
          "Devant un mot commençant par « l », le préfixe privatif devient « il- » → illégal (de même : ir- devant r, im- devant m/b/p).",
      },
      {
        id: "eb1-u1-q4",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "La restriction ne… que (Édito B1 · Unité 1)",
        sourceBook: "Édito B1 · Unité 1",
        prompt: "Que signifie la phrase : « Elle ne mange que des produits de saison » ?",
        options: [
          "Elle mange uniquement des produits de saison",
          "Elle ne mange jamais de produits de saison",
          "Elle mange beaucoup de produits surgelés",
          "Elle n'aime pas cuisiner",
        ],
        acceptedAnswers: ["Elle mange uniquement des produits de saison"],
        displayAnswer: "Elle mange uniquement des produits de saison",
        explanation:
          "« Ne… que » exprime la restriction (= seulement / uniquement), ce n'est pas une négation totale.",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u2",
    unitNumber: 2,
    title: "Unité 2 · Le goût des nôtres",
    subtitle: "Passé composé, imparfait, indicateurs de temps & verbes pronominaux (p. 27)",
    primarySkill: "Grammar",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 2,
      pageRange: "pp. 27–42",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Parler de l'histoire de sa famille et décrire les liens avec ses proches",
        "Raconter au passé : situations, habitudes et événements précis",
        "Raconter un souvenir ou une anecdote & exprimer la joie",
      ],
      grammarFocus: [
        {
          title: "Passé composé vs Imparfait & indicateurs de durée",
          rule: "L'imparfait décrit le cadre ou une habitude ; le passé composé raconte une action achevée. Durée : « pendant » (durée délimitée), « depuis » (toujours vrai), « il y a » (moment passé).",
          exampleFr: "« Pendant mon enfance, nous nous réunissions tous les étés chez mes grands-parents. »",
        },
        {
          title: "L'accord des verbes pronominaux au passé composé",
          rule: "Les verbes pronominaux utilisent « être », mais s'accordent avec le COD s'il est placé avant (elle s'est levée), et ne s'accordent pas avec un COI (ils se sont téléphoné / parlé).",
          exampleFr: "« Mes cousines se sont retrouvées lors d'une grande cousinade, puis elles se sont parlé toute la nuit. »",
        },
      ],
      keyVocabulary: [
        { fr: "une cousinade", en: "large extended-family reunion" },
        { fr: "la généalogie / un ancêtre", en: "genealogy / an ancestor" },
        { fr: "les proches", en: "close family & loved ones" },
        { fr: "se souvenir de / oublier", en: "to remember / to forget" },
        { fr: "s'entendre bien avec", en: "to get along well with" },
      ],
      phoneticsTip:
        "L'égalité syllabique et l'allongement de la voyelle accentuée : en français, toutes les syllabes ont la même durée sauf la dernière du groupe, légèrement allongée.",
      authenticSpotlight: {
        title: "Les Français et la généalogie & Une gigantesque cousinade (p. 27–38)",
        summary:
          "Témoignages intergénérationnels et récits de famille (enfance camerounaise, recherches généalogiques et lettres d'amour).",
      },
    },
    questions: [
      {
        id: "eb1-u2-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Accord des verbes pronominaux (Édito B1 · Unité 2)",
        sourceBook: "Édito B1 · Unité 2",
        prompt: "Choisissez l'accord correct du participe passé pronominal (verbe « se téléphoner » = téléphoner à quelqu'un) :",
        frenchContext: "« Après la cousinade, Claire et Nadia se sont ________ chaque dimanche. »",
        options: ["téléphoné", "téléphonées", "téléphonés", "téléphoner"],
        acceptedAnswers: ["téléphoné"],
        displayAnswer: "téléphoné",
        explanation:
          "On dit « téléphoner À quelqu'un » : « se » est COI, donc pas d'accord → elles se sont téléphoné.",
      },
      {
        id: "eb1-u2-q2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Indicateurs de temps (Édito B1 · Unité 2)",
        sourceBook: "Édito B1 · Unité 2",
        prompt: "Complétez avec l'indicateur de temps qui exprime une durée terminée dans le passé (un seul mot) :",
        frenchContext: "« Mon grand-père a vécu à Marseille ________ quinze ans avant de s'installer à Lyon. »",
        acceptedAnswers: ["pendant"],
        displayAnswer: "pendant",
        explanation:
          "« Pendant » s'utilise pour une durée précise et achevée (15 ans dans le passé).",
      },
      {
        id: "eb1-u2-q3",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Verbe pronominal réfléchi au passé (Édito B1 · Unité 2)",
        sourceBook: "Édito B1 · Unité 2",
        prompt: "Complétez avec l'accord exact (verbe « se retrouver » = retrouver quelqu'un, COD) :",
        frenchContext: "« Les deux sœurs se sont ________ à la gare après trois ans d'absence. »",
        options: ["retrouvées", "retrouvé", "retrouvés", "retrouver"],
        acceptedAnswers: ["retrouvées"],
        displayAnswer: "retrouvées",
        explanation:
          "« Retrouver quelqu'un » prend un COD (« se » = les deux sœurs, féminin pluriel) placé avant → retrouvées.",
      },
      {
        id: "eb1-u2-q4",
        type: "mcq",
        skill: "Vocabulary",
        level: "B1",
        topic: "La famille et les liens (Édito B1 · Unité 2)",
        sourceBook: "Édito B1 · Unité 2",
        prompt: "Qu'est-ce qu'une « cousinade » en France ?",
        options: [
          "Une grande réunion qui rassemble les cousins et plusieurs générations d'une famille",
          "Un plat traditionnel préparé uniquement en hiver",
          "Un site Internet pour vendre des photos anciennes",
          "Un voyage scolaire au lycée",
        ],
        acceptedAnswers: [
          "Une grande réunion qui rassemble les cousins et plusieurs générations d'une famille",
        ],
        displayAnswer:
          "Une grande réunion qui rassemble les cousins et plusieurs générations d'une famille",
        explanation:
          "La cousinade est une fête familiale très populaire réunissant tous les membres éloignés d'une même famille.",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u3",
    unitNumber: 3,
    title: "Unité 3 · Travailler autrement",
    subtitle: "Pronoms relatifs (qui, que, dont, où), opinion (1) & le but (p. 43)",
    primarySkill: "Reading",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 3,
      pageRange: "pp. 43–58",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Relater une expérience professionnelle, son rôle et ses responsabilités",
        "Évoquer sa vision du monde du travail et exprimer sa motivation",
        "Exprimer son opinion (sans subjonctif) et formuler un objectif (le but)",
      ],
      grammarFocus: [
        {
          title: "Les pronoms relatifs simples : qui, que, dont, où",
          rule: "« qui » = sujet ; « que » = COD ; « dont » = complément introduit par « de » (parler de, avoir besoin de) ; « où » = lieu ou moment.",
          exampleFr: "« C'est le métier dont je rêvais, dans une entreprise où l'équipe est autonome. »",
        },
        {
          title: "L'expression du but (pour / afin de + infinitif ; pour que / afin que + subjonctif)",
          rule: "Même sujet → « pour / afin de + infinitif ». Deux sujets différents → « pour que / afin que + subjonctif ».",
          exampleFr: "« Elle travaille à distance afin de découvrir le monde, et elle s'organise pour que ses clients soient satisfaits. »",
        },
      ],
      keyVocabulary: [
        { fr: "un(e) nomade digital(e)", en: "digital nomad" },
        { fr: "un entretien d'embauche", en: "job interview" },
        { fr: "mettre en valeur ses qualités", en: "to highlight one's strengths" },
        { fr: "être épanoui(e) au travail", en: "to feel fulfilled at work" },
        { fr: "la féminisation des noms de métiers", en: "feminine forms of job titles" },
      ],
      phoneticsTip:
        "La prononciation de la consonne finale : généralement muette (un contrat, un projet), mais souvent prononcée dans les mots en -c, -r, -f, -l (un chef, le travail, un logiciel).",
      authenticSpotlight: {
        title: "Le wi-fi, c'est l'oxygène du nomade digital (p. 44)",
        summary:
          "Portrait de Sarah Zendrini, Fribourgeoise de 35 ans qui a quitté son poste classique d'assistante de direction pour travailler en ligne tout en voyageant : « Vibrer. Changer. Créer. »",
      },
    },
    questions: [
      {
        id: "eb1-u3-q1",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Pronom relatif « dont » (Édito B1 · Unité 3)",
        sourceBook: "Édito B1 · Unité 3",
        prompt: "Complétez avec le pronom relatif simple exact (un seul mot) :",
        frenchContext:
          "« Le wi-fi est l'outil indispensable ________ chaque nomade digital a besoin. »",
        acceptedAnswers: ["dont"],
        displayAnswer: "dont",
        explanation:
          "On dit « avoir besoin DE quelque chose » → le pronom relatif qui remplace « de + nom » est toujours « dont ».",
      },
      {
        id: "eb1-u3-q2",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "L'expression du but (Édito B1 · Unité 3)",
        sourceBook: "Édito B1 · Unité 3",
        prompt: "Choisissez la forme correcte (les deux verbes ont le même sujet : « Sarah ») :",
        frenchContext:
          "« Sarah a lancé son activité indépendante ________ pouvoir travailler de n'importe quel pays. »",
        options: ["afin de", "afin que", "pour qu'elle", "dont"],
        acceptedAnswers: ["afin de"],
        displayAnswer: "afin de",
        explanation:
          "Lorsque le sujet est identique dans les deux parties de la phrase, on utilise « afin de / pour + infinitif ».",
      },
      {
        id: "eb1-u3-q3",
        type: "mcq",
        skill: "Reading",
        level: "B1",
        topic: "Le nomade digital (Édito B1 · Unité 3, p. 44)",
        sourceBook: "Édito B1 · Unité 3, p. 44",
        prompt: "D'après le texte sur Sarah Zendrini, quels trois verbes résument son nouveau mode de vie ?",
        options: [
          "Vibrer, changer, créer",
          "Attendre, obéir, rester",
          "Acheter, vendre, économiser",
          "Dormir, lire, cuisiner",
        ],
        acceptedAnswers: ["Vibrer, changer, créer"],
        displayAnswer: "Vibrer, changer, créer",
        explanation:
          "Le texte débute par sa devise : « Vibrer. Changer. Créer. » qui chapeaute son blog.",
      },
      {
        id: "eb1-u3-q4",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Pronom relatif « où » (Édito B1 · Unité 3)",
        sourceBook: "Édito B1 · Unité 3",
        prompt: "Complétez avec le pronom relatif de lieu (un seul mot) :",
        frenchContext: "« C'est l'espace de coworking ________ je prépare mes entretiens d'embauche. »",
        acceptedAnswers: ["où", "ou"],
        displayAnswer: "où",
        explanation:
          "« Où » remplace un complément de lieu (dans cet espace de coworking).",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u4",
    unitNumber: 4,
    title: "Unité 4 · Date limite de consommation",
    subtitle: "Opinion (indicatif vs subjonctif), comparatif, superlatif & adjectifs (p. 59)",
    primarySkill: "Vocabulary",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 4,
      pageRange: "pp. 59–74",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Exprimer différents degrés de certitude et l'évidence",
        "Comparer différents modes de consommation (en vrac, collaboratif)",
        "Décrire un lieu et défendre son point de vue de « consom'acteur »",
      ],
      grammarFocus: [
        {
          title: "Opinion (2) : Indicatif vs Subjonctif",
          rule: "Verbe d'opinion affirmatif (« je pense que », « il est évident que ») → INDICATIF. Forme négative ou doute (« je ne pense pas que », « je doute que ») → SUBJONCTIF.",
          exampleFr: "« Je pense que la vente en vrac est utile, mais je ne crois pas qu'elle suffise à elle seule. »",
        },
        {
          title: "Comparatif, superlatif & place de l'adjectif",
          rule: "Attention aux irréguliers : bon → meilleur(e) ; bien → mieux. Certains adjectifs changent de sens avant/après le nom (un ancien magasin vs un magasin ancien).",
          exampleFr: "« La consommation collaborative est souvent meilleure pour la planète et moins chère. »",
        },
      ],
      keyVocabulary: [
        { fr: "la vente en vrac", en: "bulk / package-free shopping" },
        { fr: "le gaspillage alimentaire", en: "food waste" },
        { fr: "un(e) consom'acteur / consom'actrice", en: "conscious consumer" },
        { fr: "la consommation collaborative", en: "sharing economy" },
        { fr: "une date limite de consommation", en: "use-by / expiry date" },
      ],
      phoneticsTip:
        "L'enchaînement vocalique : liez deux voyelles prononcées sans coupure glottale (ex. « il a acheté », « où es-tu allée ? »).",
      authenticSpotlight: {
        title: "La vente en vrac & Un magasin gratuit en Suisse (p. 59–70)",
        summary:
          "Découverte des alternatives anti-gaspillage : acheter au poids sans emballage superflu et repenser nos habitudes de consommation.",
      },
    },
    questions: [
      {
        id: "eb1-u4-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Opinion négative + Subjonctif (Édito B1 · Unité 4)",
        sourceBook: "Édito B1 · Unité 4",
        prompt: "Complétez cette phrase d'opinion à la forme négative :",
        frenchContext:
          "« Je ne pense pas que le plastique jetable ________ indispensable dans les supermarchés. »",
        options: ["soit", "est", "sera", "était"],
        acceptedAnswers: ["soit"],
        displayAnswer: "soit",
        explanation:
          "À la forme négative (« je ne pense pas que »), l'opinion exprime un doute et exige le subjonctif : soit.",
      },
      {
        id: "eb1-u4-q2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Comparatif irrégulier (Édito B1 · Unité 4)",
        sourceBook: "Édito B1 · Unité 4",
        prompt: "Complétez avec le comparatif de supériorité de « bon » (féminin singulier) :",
        frenchContext:
          "« La qualité des légumes locaux est souvent ________ que celle des produits importés. »",
        acceptedAnswers: ["meilleure"],
        displayAnswer: "meilleure",
        explanation:
          "On ne dit jamais « plus bon » : le comparatif de « bon » est « meilleur » (féminin : meilleure, car « la qualité » est féminin).",
      },
      {
        id: "eb1-u4-q3",
        type: "mcq",
        skill: "Vocabulary",
        level: "B1",
        topic: "La consommation responsable (Édito B1 · Unité 4)",
        sourceBook: "Édito B1 · Unité 4",
        prompt: "Que signifie acheter « en vrac » ?",
        options: [
          "Acheter la quantité souhaitée sans emballage individuel jetable",
          "Acheter uniquement des vêtements de luxe en soldes",
          "Commander un colis livré par avion en 24 heures",
          "Jeter les produits avant leur date limite",
        ],
        acceptedAnswers: [
          "Acheter la quantité souhaitée sans emballage individuel jetable",
        ],
        displayAnswer:
          "Acheter la quantité souhaitée sans emballage individuel jetable",
        explanation:
          "La vente en vrac permet d'apporter ses propres bocaux/sacs et de réduire les déchets d'emballage.",
      },
      {
        id: "eb1-u4-q4",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Place de l'adjectif (Édito B1 · Unité 4)",
        sourceBook: "Édito B1 · Unité 4",
        prompt: "Quelle est la nuance entre « un ancien magasin » et « un magasin ancien » ?",
        options: [
          "« Ancien magasin » = ex-magasin (qui n'en est plus un) ; « magasin ancien » = vieux / historique",
          "Les deux expressions signifient exactement la même chose",
          "« Ancien magasin » signifie un magasin très cher",
          "« Magasin ancien » signifie un magasin qui ouvre demain",
        ],
        acceptedAnswers: [
          "« Ancien magasin » = ex-magasin (qui n'en est plus un) ; « magasin ancien » = vieux / historique",
        ],
        displayAnswer:
          "« Ancien magasin » = ex-magasin (qui n'en est plus un) ; « magasin ancien » = vieux / historique",
        explanation:
          "Placé avant le nom, « ancien » signifie « précédent / ex- » ; placé après le nom, il signifie « âgé / historique ».",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u5",
    unitNumber: 5,
    title: "Unité 5 · Le français dans le monde",
    subtitle: "Plus-que-parfait, pronoms en/y, doubles pronoms & chronologie (p. 75)",
    primarySkill: "Grammar",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 5,
      pageRange: "pp. 75–90",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Parler de la diversité des cultures francophones (Canada, Belgique, Vanuatu, Louisiane)",
        "Raconter deux événements passés antérieurs l'un à l'autre",
        "Hésiter à s'expatrier, exprimer la confiance et encourager",
      ],
      grammarFocus: [
        {
          title: "Le plus-que-parfait (antériorité dans le passé)",
          rule: "Imparfait d'avoir/être + participe passé. Exprime un fait qui s'est produit AVANT un autre moment passé.",
          exampleFr: "« Quand elle est arrivée au Canada, elle avait déjà appris quelques expressions québécoises. »",
        },
        {
          title: "Les pronoms « en » et « y »",
          rule: "« en » remplace « de + chose » ou une quantité. « y » remplace un lieu ou « à + chose » (penser à, s'intéresser à).",
          exampleFr: "« Le français au Québec ? J'y pense souvent et j'en parle avec mes amis ! »",
        },
      ],
      keyVocabulary: [
        { fr: "la francophonie", en: "French-speaking world" },
        { fr: "s'expatrier", en: "to move abroad / expatriate" },
        { fr: "le dépaysement", en: "change of scenery / culture shock" },
        { fr: "la diversité culturelle", en: "cultural diversity" },
        { fr: "auparavant / dès que / pendant que", en: "previously / as soon as / while" },
      ],
      phoneticsTip:
        "Les liaisons facultatives : elles sont courantes dans le registre soutenu (ex. « il est‿allé », « des langues‿étrangères ») et donnent du naturel à l'oral B1.",
      authenticSpotlight: {
        title: "Fellag : « Je dois beaucoup à la langue française » & Lingua Libre (p. 76)",
        summary:
          "Regard vivant sur la francophonie plurielle, de Montréal à la Louisiane et au Vanuatu, et comment la langue évolue avec ses locuteurs.",
      },
    },
    questions: [
      {
        id: "eb1-u5-q1",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Le plus-que-parfait (Édito B1 · Unité 5)",
        sourceBook: "Édito B1 · Unité 5",
        prompt: "Complétez au plus-que-parfait (auxiliaire + participe passé de « visiter ») :",
        frenchContext:
          "« Elle a adoré Montréal parce qu'elle ________ ________ (visiter) le Québec deux ans auparavant. »",
        acceptedAnswers: ["avait visité", "avait visite"],
        displayAnswer: "avait visité",
        explanation:
          "L'action antérieure (« deux ans auparavant ») se conjugue au plus-que-parfait : avait visité.",
      },
      {
        id: "eb1-u5-q2",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Pronom « y » (Édito B1 · Unité 5)",
        sourceBook: "Édito B1 · Unité 5",
        prompt: "Remplacez « à s'expatrier au Canada » par le pronom exact :",
        frenchContext: "« Tu penses encore à t'expatrier au Canada ? — Oui, j'________ pense presque tous les jours ! »",
        options: ["y", "en", "le", "lui"],
        acceptedAnswers: ["y"],
        displayAnswer: "y",
        explanation:
          "Le verbe « penser À quelque chose » appelle le pronom « y » → j'y pense.",
      },
      {
        id: "eb1-u5-q3",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Pronom « en » (Édito B1 · Unité 5)",
        sourceBook: "Édito B1 · Unité 5",
        prompt: "Remplacez « des cultures francophones » par le pronom correct :",
        frenchContext: "« Vous avez parlé des cultures francophones ? — Oui, nous ________ avons discuté en classe. »",
        options: ["en", "y", "les", "leur"],
        acceptedAnswers: ["en"],
        displayAnswer: "en",
        explanation:
          "« Discuter DE quelque chose » se remplace par « en » → nous en avons discuté.",
      },
      {
        id: "eb1-u5-q4",
        type: "mcq",
        skill: "Vocabulary",
        level: "B1",
        topic: "Chronologie (Édito B1 · Unité 5)",
        sourceBook: "Édito B1 · Unité 5",
        prompt: "Quel indicateur exprime la simultanéité entre deux actions ?",
        options: ["Pendant que", "Avant que", "Après avoir", "Auparavant"],
        acceptedAnswers: ["Pendant que"],
        displayAnswer: "Pendant que",
        explanation:
          "« Pendant que » indique deux actions qui se déroulent en même temps (simultanéité).",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u6",
    unitNumber: 6,
    title: "Unité 6 · À la une ! (Les médias)",
    subtitle: "Nominalisation, forme passive & adverbes en -ment (p. 91)",
    primarySkill: "Writing",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 6,
      pageRange: "pp. 91–106",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Parler de son rapport aux médias et à l'information numérique",
        "Raconter et réagir à un fait divers & rapporter un événement",
        "Débattre sur l'indépendance des journaux et la fiabilité des sources",
      ],
      grammarFocus: [
        {
          title: "La nominalisation (titres de presse)",
          rule: "Transformer un verbe en nom pour rendre un titre concis : fermer → la fermeture, augmenter → l'augmentation, découvrir → la découverte.",
          exampleFr: "« Le journal a lancé un site → Lancement d'un nouveau site d'information. »",
        },
        {
          title: "La forme passive & les adverbes en -ment",
          rule: "Passif = être (au temps voulu) + participe passé accordé + « par ». Adverbes en -ment : féminin de l'adjectif + -ment (rapide → rapidement ; vrai → vraiment ; évident → évidemment).",
          exampleFr: "« L'article a été publié rapidement par la rédaction. »",
        },
      ],
      keyVocabulary: [
        { fr: "la une (d'un journal)", en: "front page" },
        { fr: "un fait divers", en: "local news / human-interest story" },
        { fr: "la presse écrite / numérique", en: "print / digital press" },
        { fr: "un canular / une infox", en: "hoax / fake news" },
        { fr: "vérifier ses sources", en: "to fact-check one's sources" },
      ],
      phoneticsTip:
        "L'élision : supprimez la voyelle finale de « le, la, je, de, que » devant une voyelle ou un h muet (l'information, d'actualité, qu'elle).",
      authenticSpotlight: {
        title: "Une réorganisation totale à l'ère du numérique & Revue XXI (p. 92)",
        summary:
          "Comment la génération des « digital natives » transforme la presse traditionnelle et fait naître le journalisme de récit long (mooks comme XXI).",
      },
    },
    questions: [
      {
        id: "eb1-u6-q1",
        type: "typing",
        skill: "Writing",
        level: "B1",
        topic: "Nominalisation de titre de presse (Édito B1 · Unité 6)",
        sourceBook: "Édito B1 · Unité 6",
        prompt: "Transformez le verbe « augmenter » en nom pour ce titre de journal (un seul mot) :",
        frenchContext: "« Les lecteurs numériques augmentent → Forte ________ du nombre de lecteurs numériques. »",
        acceptedAnswers: ["augmentation"],
        displayAnswer: "augmentation",
        explanation:
          "La nominalisation du verbe « augmenter » est « augmentation » (nom féminin).",
      },
      {
        id: "eb1-u6-q2",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "La forme passive (Édito B1 · Unité 6)",
        sourceBook: "Édito B1 · Unité 6",
        prompt: "Mettez à la forme passive au passé composé : « La journaliste a vérifié les sources. »",
        options: [
          "Les sources ont été vérifiées par la journaliste.",
          "Les sources sont vérifié par la journaliste.",
          "Les sources ont vérifié la journaliste.",
          "Les sources étaient vérifiées demain.",
        ],
        acceptedAnswers: ["Les sources ont été vérifiées par la journaliste."],
        displayAnswer: "Les sources ont été vérifiées par la journaliste.",
        explanation:
          "Passif au passé composé = ont été + participe passé accordé avec « les sources » (féminin pluriel) → ont été vérifiées.",
      },
      {
        id: "eb1-u6-q3",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Adverbes en -ment (Édito B1 · Unité 6)",
        sourceBook: "Édito B1 · Unité 6",
        prompt: "Formez l'adverbe en -ment à partir de l'adjectif « rapide » :",
        frenchContext: "« Le monde des médias change beaucoup plus ________ qu'autrefois. »",
        acceptedAnswers: ["rapidement"],
        displayAnswer: "rapidement",
        explanation:
          "Adjectif « rapide » + -ment → rapidement.",
      },
      {
        id: "eb1-u6-q4",
        type: "mcq",
        skill: "Vocabulary",
        level: "B1",
        topic: "Vocabulaire de la presse (Édito B1 · Unité 6)",
        sourceBook: "Édito B1 · Unité 6",
        prompt: "Dans le monde de la presse, qu'est-ce qu'un « canular » ?",
        options: [
          "Une fausse nouvelle inventée pour piéger ou faire rire le public",
          "Un entretien officiel avec un ministre",
          "Le prix d'un abonnement annuel",
          "Une photo prise par satellite",
        ],
        acceptedAnswers: [
          "Une fausse nouvelle inventée pour piéger ou faire rire le public",
        ],
        displayAnswer:
          "Une fausse nouvelle inventée pour piéger ou faire rire le public",
        explanation:
          "Un canular (hoax) est une histoire inventée, travaillée dans l'Atelier 1 de l'Unité 6 (« Écrire un canular »).",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u7",
    unitNumber: 7,
    title: "Unité 7 · Et si on partait ?",
    subtitle: "Futur simple, hypothèse (conditionnel présent) & conditionnel passé (p. 107)",
    primarySkill: "Grammar",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 7,
      pageRange: "pp. 107–122",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Raconter et organiser un voyage, indiquer un itinéraire",
        "Faire des hypothèses sur le présent/futur",
        "Exprimer un regret et imaginer un passé différent",
      ],
      grammarFocus: [
        {
          title: "La condition et l'hypothèse (Si + imparfait → conditionnel présent)",
          rule: "Pour imaginer une situation présente ou future : Si + imparfait → conditionnel présent (jamais de conditionnel juste après « si » !).",
          exampleFr: "« Si nous avions deux semaines de vacances, nous partirions à vélo en Bretagne. »",
        },
        {
          title: "Le conditionnel passé (exprimer un regret)",
          rule: "Conditionnel présent d'avoir/être + participe passé : j'aurais aimé, nous serions partis.",
          exampleFr: "« J'aurais dû réserver le train plus tôt ! »",
        },
      ],
      keyVocabulary: [
        { fr: "un hébergement / une auberge", en: "accommodation / inn" },
        { fr: "un itinéraire", en: "itinerary / route" },
        { fr: "le voyage à vélo", en: "bicycle touring" },
        { fr: "un regret / j'aurais aimé", en: "a regret / I would have liked" },
        { fr: "un paysage typique", en: "typical landscape" },
      ],
      phoneticsTip:
        "Les liaisons interdites avec le « h » aspiré : pas de liaison ni d'élision devant le héros, la Hollande, le hasard (on dit « les | héros », pas « les‿héros »).",
      authenticSpotlight: {
        title: "L'art de bien voyager & Le voyage à vélo (p. 108)",
        summary:
          "Préparer un séjour authentique loin du tourisme de masse (Bretagne, Québec, voyage à vélo) et rêver d'itinéraires différents.",
      },
    },
    questions: [
      {
        id: "eb1-u7-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Hypothèse Si + imparfait (Édito B1 · Unité 7)",
        sourceBook: "Édito B1 · Unité 7",
        prompt: "Complétez cette hypothèse avec la concordance des temps exacte :",
        frenchContext:
          "« Si je ________ le temps cet été, je traverserais la Bretagne à vélo. »",
        options: ["avais", "aurais", "aurai", "ai eu"],
        acceptedAnswers: ["avais"],
        displayAnswer: "avais",
        explanation:
          "Règle d'or : Si + imparfait (« avais ») → conditionnel présent (« traverserais »).",
      },
      {
        id: "eb1-u7-q2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Le conditionnel passé / regret (Édito B1 · Unité 7)",
        sourceBook: "Édito B1 · Unité 7",
        prompt: "Exprimez un regret au conditionnel passé (verbe « aimer » avec « je » — deux mots) :",
        frenchContext: "« Dommage ! J'________ ________ (aimer) visiter le Québec en automne. »",
        acceptedAnswers: ["aurais aimé", "aurais aime"],
        displayAnswer: "aurais aimé",
        explanation:
          "Conditionnel passé = conditionnel d'avoir (« aurais ») + participe passé (« aimé »).",
      },
      {
        id: "eb1-u7-q3",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Le futur simple (Édito B1 · Unité 7)",
        sourceBook: "Édito B1 · Unité 7",
        prompt: "Conjuguez le verbe « partir » au futur simple avec « nous » :",
        frenchContext: "« L'été prochain, nous ________ (partir) en train de nuit vers les Alpes. »",
        acceptedAnswers: ["partirons"],
        displayAnswer: "partirons",
        explanation:
          "Futur simple de partir : je partirai, tu partiras, nous partirons.",
      },
      {
        id: "eb1-u7-q4",
        type: "mcq",
        skill: "Listening",
        level: "B1",
        topic: "Phonétique : le « h » aspiré (Édito B1 · Unité 7)",
        sourceBook: "Édito B1 · Unité 7",
        prompt: "Dans laquelle de ces expressions la liaison est-elle INTERDITE à cause du « h » aspiré ?",
        options: [
          "les héros (du voyage)",
          "les hôtels (du centre)",
          "les habitudes (locales)",
          "les heures (de départ)",
        ],
        acceptedAnswers: ["les héros (du voyage)"],
        displayAnswer: "les héros (du voyage)",
        explanation:
          "« Héros » commence par un « h » aspiré (pas de liaison : les | héros), contrairement à hôtel, habitude et heure (h muet).",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u8",
    unitNumber: 8,
    title: "Unité 8 · La planète en héritage",
    subtitle: "Le gérondif, verbes/adjectifs à prépositions & écologie (p. 123)",
    primarySkill: "Listening",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 8,
      pageRange: "pp. 123–138",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Informer sur la manière & exprimer deux actions simultanées",
        "Insister, convaincre quelqu'un & structurer son discours",
        "Présenter des solutions écologiques concrètes (recyclage, écotourisme)",
      ],
      grammarFocus: [
        {
          title: "Le gérondif (en + participe présent)",
          rule: "Radical de « nous » au présent + -ant précédé de « en » (irréguliers : en étant, en ayant, en sachant). Exprime la manière, la simultanéité ou la condition (même sujet).",
          exampleFr: "« On protège la planète en réduisant ses déchets et en choisissant les transports doux. »",
        },
        {
          title: "Verbes et adjectifs suivis de « à » ou « de »",
          rule: "« réussir à », « s'engager à », « prêt à » vs « décider de », « essayer de », « fier de », « responsable de ».",
          exampleFr: "« Ils sont fiers de participer à un projet écologique au Maroc. »",
        },
      ],
      keyVocabulary: [
        { fr: "le recyclage / trier ses déchets", en: "recycling / sorting waste" },
        { fr: "la végétalisation des toits", en: "green roofs" },
        { fr: "une déchetterie / un supermarché inversé", en: "recycling drop-off / reverse supermarket" },
        { fr: "l'écotourisme", en: "ecotourism" },
        { fr: "l'empreinte carbone", en: "carbon footprint" },
      ],
      phoneticsTip:
        "L'intonation montante ou descendante : la voix monte en fin de question fermée (« Tu tries tes déchets ? ↗ ») et descend sur les questions avec mot interrogatif (« Comment agir ? ↘ »).",
      authenticSpotlight: {
        title: "Demain, végétalisation des toits & écotourisme (p. 124–134)",
        summary:
          "Initiatives positives autour de l'environnement : documentaire « Demain », déchetteries réinventées et projets écologiques en Suisse, France et Maroc.",
      },
    },
    questions: [
      {
        id: "eb1-u8-q1",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Le gérondif (Édito B1 · Unité 8)",
        sourceBook: "Édito B1 · Unité 8",
        prompt: "Formez le gérondif du verbe « recycler » (deux mots : en + participe présent) :",
        frenchContext:
          "« Nous réduisons la pollution ________ ________ (recycler) le verre et le papier. »",
        acceptedAnswers: ["en recyclant"],
        displayAnswer: "en recyclant",
        explanation:
          "Gérondif = en + radical de « nous recyclons » + -ant → en recyclant.",
      },
      {
        id: "eb1-u8-q2",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Prépositions après adjectifs (Édito B1 · Unité 8)",
        sourceBook: "Édito B1 · Unité 8",
        prompt: "Choisissez la préposition exacte après l'adjectif « fier » :",
        frenchContext: "« Les bénévoles sont fiers ________ présenter leur projet d'écotourisme. »",
        options: ["de", "à", "en", "par"],
        acceptedAnswers: ["de"],
        displayAnswer: "de",
        explanation:
          "L'adjectif « fier / fière » est toujours suivi de la préposition « de » + infinitif ou nom.",
      },
      {
        id: "eb1-u8-q3",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Gérondif irrégulier (Édito B1 · Unité 8)",
        sourceBook: "Édito B1 · Unité 8",
        prompt: "Quelle est la forme correcte du gérondif du verbe « savoir » ?",
        options: ["en sachant", "en savant", "en sait", "en su"],
        acceptedAnswers: ["en sachant"],
        displayAnswer: "en sachant",
        explanation:
          "Les 3 participes présents irréguliers à retenir : étant (être), ayant (avoir), sachant (savoir).",
      },
      {
        id: "eb1-u8-q4",
        type: "mcq",
        skill: "Vocabulary",
        level: "B1",
        topic: "Solutions écologiques (Édito B1 · Unité 8)",
        sourceBook: "Édito B1 · Unité 8",
        prompt: "À quoi sert la « végétalisation des toits » en ville ?",
        options: [
          "Planter de la végétation sur les toits pour isoler les bâtiments et rafraîchir la ville",
          "Construire des parkings sur le toit des immeubles",
          "Supprimer tous les arbres des parcs publics",
          "Peindre les trottoirs en gris",
        ],
        acceptedAnswers: [
          "Planter de la végétation sur les toits pour isoler les bâtiments et rafraîchir la ville",
        ],
        displayAnswer:
          "Planter de la végétation sur les toits pour isoler les bâtiments et rafraîchir la ville",
        explanation:
          "Les toits végétalisés absorbent l'eau de pluie, améliorent l'isolation thermique et favorisent la biodiversité.",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u9",
    unitNumber: 9,
    title: "Unité 9 · Un tour en ville",
    subtitle: "Discours rapporté, interrogation soutenue & indéfinis (p. 139)",
    primarySkill: "Writing",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 9,
      pageRange: "pp. 139–154",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Rapporter des paroles au présent et au passé",
        "Proposer des améliorations urbaines & écrire un mail de réclamation",
        "Poser des questions de manière soutenue & indiquer une quantité",
      ],
      grammarFocus: [
        {
          title: "Le discours rapporté au passé (concordance des temps)",
          rule: "Quand le verbe introducteur est au passé (« Il a dit que… ») : présent → imparfait ; passé composé → plus-que-parfait ; futur → conditionnel présent ; impératif → de + infinitif.",
          exampleFr: "« Il a dit : 'Je nettoie le quartier.' → Il a dit qu'il nettoyait le quartier. »",
        },
        {
          title: "L'interrogation soutenue & les indéfinis",
          rule: "Inversion du sujet pour un mail formel (« Pourriez-vous… ? », « Quand comptez-vous… ? »). Indéfinis : quelques, plusieurs, la plupart, aucun(e).",
          exampleFr: "« Pourriez-vous installer plusieurs poubelles de tri dans notre rue ? »",
        },
      ],
      keyVocabulary: [
        { fr: "la propreté urbaine", en: "urban cleanliness" },
        { fr: "l'art urbain / le street art", en: "street art" },
        { fr: "un mail de réclamation", en: "complaint email" },
        { fr: "se retrousser les manches", en: "to roll up one's sleeves" },
        { fr: "le bien-être en ville", en: "urban well-being" },
      ],
      phoneticsTip:
        "Articulez nettement le « t » euphonique dans l'inversion soutenue (ex. « Va-t-elle », « Propose-t-on »).",
      authenticSpotlight: {
        title: "Paris : les Green Bird se retroussent les manches & Street art (p. 140)",
        summary:
          "Initié par des expatriés japonais en 2007, le collectif Green Bird nettoie bénévolement les quartiers de Paris sous la devise : « Ville propre, esprit léger ».",
      },
    },
    questions: [
      {
        id: "eb1-u9-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Discours rapporté au passé (Édito B1 · Unité 9)",
        sourceBook: "Édito B1 · Unité 9",
        prompt: "Transformez au discours rapporté au passé : « Le maire a annoncé : 'Nous allons créer une fresque.' »",
        options: [
          "Le maire a annoncé qu'ils allaient créer une fresque.",
          "Le maire a annoncé qu'ils vont créer une fresque.",
          "Le maire a annoncé qu'ils iront créer une fresque.",
          "Le maire a annoncé de créer une fresque.",
        ],
        acceptedAnswers: ["Le maire a annoncé qu'ils allaient créer une fresque."],
        displayAnswer: "Le maire a annoncé qu'ils allaient créer une fresque.",
        explanation:
          "Avec un verbe introducteur au passé (« a annoncé »), le présent (« allons ») passe à l'imparfait (« allaient »).",
      },
      {
        id: "eb1-u9-q2",
        type: "typing",
        skill: "Writing",
        level: "B1",
        topic: "Interrogation soutenue (Édito B1 · Unité 9)",
        sourceBook: "Édito B1 · Unité 9",
        prompt: "Complétez cette demande formelle de mail de réclamation par inversion (un mot composé avec trait d'union) :",
        frenchContext:
          "« Madame la Maire, ________-________ (pouvoir + vous au conditionnel) renforcer l'éclairage de la place ? »",
        acceptedAnswers: ["pourriez-vous"],
        displayAnswer: "pourriez-vous",
        explanation:
          "« Pourriez-vous + infinitif ? » est la formule soutenue par excellence dans un mail formel DELF B1/B2.",
      },
      {
        id: "eb1-u9-q3",
        type: "mcq",
        skill: "Reading",
        level: "B1",
        topic: "Les Green Bird à Paris (Édito B1 · Unité 9, p. 140)",
        sourceBook: "Édito B1 · Unité 9, p. 140",
        prompt: "Quelle est la devise du collectif Green Bird présenté dans l'Unité 9 ?",
        options: [
          "« Ville propre, esprit léger »",
          "« Plus de voitures, plus de vitesse »",
          "« Interdire le street art partout »",
          "« Travailler seul à la maison »",
        ],
        acceptedAnswers: ["« Ville propre, esprit léger »"],
        displayAnswer: "« Ville propre, esprit léger »",
        explanation:
          "Le texte p. 140 cite directement leur dicton : « Ville propre, esprit léger ».",
      },
      {
        id: "eb1-u9-q4",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Les indéfinis de quantité (Édito B1 · Unité 9)",
        sourceBook: "Édito B1 · Unité 9",
        prompt: "Complétez avec l'indéfini qui s'accorde toujours au singulier :",
        frenchContext: "« ________ habitant du quartier ne s'est plaint du parcours de street art. »",
        options: ["Aucun", "Plusieurs", "Quelques", "Tous"],
        acceptedAnswers: ["Aucun"],
        displayAnswer: "Aucun",
        explanation:
          "« Aucun(e) + nom singulier + ne » exprime la quantité nulle (contrairement à plusieurs/quelques qui prennent le pluriel).",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u10",
    unitNumber: 10,
    title: "Unité 10 · Soif d'apprendre",
    subtitle: "Cause & conséquence, participe présent & pronoms relatifs composés (p. 155)",
    primarySkill: "Reading",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 10,
      pageRange: "pp. 155–170",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Parler de ses études, de ses souhaits et de ses intentions",
        "Exprimer la cause et la conséquence avec précision",
        "Exprimer la confiance, la méfiance et échanger sur la connaissance",
      ],
      grammarFocus: [
        {
          title: "La cause et la conséquence",
          rule: "Cause positive : « grâce à + nom » ; cause négative : « à cause de + nom » ; cause connue : « puisque ». Conséquence : « c'est pourquoi », « par conséquent », « si bien que ».",
          exampleFr: "« Grâce au programme Erasmus, elle a perfectionné son français, si bien qu'elle maîtrise désormais les débats universitaires. »",
        },
        {
          title: "Les pronoms relatifs composés (lequel, auquel, duquel)",
          rule: "Après une préposition (avec, pour, dans, sur) pour remplacer une chose : lequel, laquelle, lesquels, lesquelles.",
          exampleFr: "« C'est l'université dans laquelle j'ai passé un semestre. »",
        },
      ],
      keyVocabulary: [
        { fr: "une licence / un master", en: "bachelor's / master's degree" },
        { fr: "les connaissances", en: "knowledge" },
        { fr: "la confiance / la méfiance", en: "trust / distrust" },
        { fr: "la philosophie au bac", en: "philosophy exam in the French baccalauréat" },
        { fr: "un cours en ligne", en: "online course" },
      ],
      phoneticsTip:
        "La prononciation de [y] (« tu, études, université ») : arrondissez bien les lèvres comme pour « ou » tout en gardant la langue en avant comme pour « i ».",
      authenticSpotlight: {
        title: "Mes études en France (Erasmus) & Utiliser Wikipédia (p. 156)",
        summary:
          "Retour d'expérience de Loredana, étudiante roumaine en philosophie à l'université de Bourgogne, et regard critique sur les sources collaboratives en ligne.",
      },
    },
    questions: [
      {
        id: "eb1-u10-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Cause positive vs négative (Édito B1 · Unité 10)",
        sourceBook: "Édito B1 · Unité 10",
        prompt: "Complétez pour exprimer une cause positive suivie d'un nom :",
        frenchContext: "« ________ une pratique régulière, elle a réussi son semestre en France. »",
        options: ["Grâce à", "À cause de", "Parce que", "C'est pourquoi"],
        acceptedAnswers: ["Grâce à"],
        displayAnswer: "Grâce à",
        explanation:
          "« Grâce à + nom » exprime une cause positive ; « à cause de » introduit une cause négative.",
      },
      {
        id: "eb1-u10-q2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Pronom relatif composé (Édito B1 · Unité 10)",
        sourceBook: "Édito B1 · Unité 10",
        prompt: "Complétez avec le pronom relatif composé exact (féminin singulier — un seul mot) :",
        frenchContext: "« Voici l'université dans ________ Loredana a étudié la philosophie. »",
        acceptedAnswers: ["laquelle"],
        displayAnswer: "laquelle",
        explanation:
          "« Université » est féminin singulier ; après la préposition « dans », on utilise « laquelle ».",
      },
      {
        id: "eb1-u10-q3",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "La conséquence (Édito B1 · Unité 10)",
        sourceBook: "Édito B1 · Unité 10",
        prompt: "Quel connecteur exprime clairement la conséquence dans un texte académique ?",
        frenchContext:
          "« Les articles Wikipédia sont rédigés par des bénévoles ; ________, il est recommandé de recouper les sources. »",
        options: ["par conséquent", "puisque", "malgré", "avant que"],
        acceptedAnswers: ["par conséquent"],
        displayAnswer: "par conséquent",
        explanation:
          "« Par conséquent » (ou « c'est pourquoi ») introduit la conséquence logique d'un fait.",
      },
      {
        id: "eb1-u10-q4",
        type: "mcq",
        skill: "Vocabulary",
        level: "B1",
        topic: "Confiance et méfiance (Édito B1 · Unité 10)",
        sourceBook: "Édito B1 · Unité 10",
        prompt: "Quel est le contraire de « la confiance » ?",
        options: ["la méfiance", "la licence", "la connaissance", "la patience"],
        acceptedAnswers: ["la méfiance"],
        displayAnswer: "la méfiance",
        explanation:
          "Unité 10 travaille le duo « la confiance / la méfiance » face aux sources d'information.",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u11",
    unitNumber: 11,
    title: "Unité 11 · Il va y avoir du sport !",
    subtitle: "Doubles pronoms, mise en relief & futur antérieur (p. 171)",
    primarySkill: "Grammar",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 11,
      pageRange: "pp. 171–186",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Présenter l'utilité et les qualités d'un objet connecté",
        "Mettre en valeur un élément dans son discours",
        "Parler de ses loisirs, confirmer/démentir et évoquer un futur accompli",
      ],
      grammarFocus: [
        {
          title: "La mise en relief (c'est… qui / ce qui… c'est / ce que… c'est)",
          rule: "Pour insister sur une idée à l'oral ou à l'écrit : « Ce qui me motive, c'est… » (sujet) / « Ce que j'adore, c'est… » (COD).",
          exampleFr: "« Ce qui compte dans la course à pied, c'est la régularité. »",
        },
        {
          title: "Le futur antérieur (antériorité dans le futur)",
          rule: "Futur simple d'avoir/être + participe passé. Souvent après « quand / dès que / une fois que ».",
          exampleFr: "« Dès que j'aurai terminé cet entraînement, je me sentirai en pleine forme ! »",
        },
      ],
      keyVocabulary: [
        { fr: "un objet connecté", en: "smart / wearable device" },
        { fr: "la course à pied", en: "running / jogging" },
        { fr: "les bienfaits du sport", en: "benefits of sport" },
        { fr: "être en pleine forme", en: "to be in great shape" },
        { fr: "mettre en garde contre", en: "to warn against" },
      ],
      phoneticsTip:
        "La prononciation de /E/ : distinguez bien le « é » fermé (j'ai parlé, la santé) du « è » ouvert (je parlais, le progrès).",
      authenticSpotlight: {
        title: "Tee-shirts connectés & Les Français aiment la course à pied (p. 172)",
        summary:
          "Comment les objets connectés accompagnent la santé et le sport quotidien, et les limites de l'auto-diagnostic médical.",
      },
    },
    questions: [
      {
        id: "eb1-u11-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "La mise en relief (Édito B1 · Unité 11)",
        sourceBook: "Édito B1 · Unité 11",
        prompt: "Complétez cette mise en relief (sujet du verbe « motiver ») :",
        frenchContext: "« ________ me motive à courir le matin, c'est le calme du parc. »",
        options: ["Ce qui", "Ce que", "Ce dont", "Celui qui"],
        acceptedAnswers: ["Ce qui"],
        displayAnswer: "Ce qui",
        explanation:
          "Devant un verbe sans autre sujet (« me motive »), on utilise « Ce qui… c'est… ».",
      },
      {
        id: "eb1-u11-q2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Le futur antérieur (Édito B1 · Unité 11)",
        sourceBook: "Édito B1 · Unité 11",
        prompt: "Conjuguez « finir » au futur antérieur avec « tu » (deux mots) :",
        frenchContext: "« Dès que tu ________ ________ (finir) ta séance de sport, bois beaucoup d'eau. »",
        acceptedAnswers: ["auras fini"],
        displayAnswer: "auras fini",
        explanation:
          "Futur antérieur = futur d'avoir (« auras ») + participe passé (« fini »).",
      },
      {
        id: "eb1-u11-q3",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Ordre des doubles pronoms (Édito B1 · Unité 11)",
        sourceBook: "Édito B1 · Unité 11",
        prompt: "Remplacez « ce tee-shirt connecté » et « à mon frère » :",
        frenchContext: "« Tu as prêté ce tee-shirt connecté à ton frère ? — Oui, je ________ ai prêté hier. »",
        options: ["le lui", "lui le", "me le", "y le"],
        acceptedAnswers: ["le lui"],
        displayAnswer: "le lui",
        explanation:
          "Avec la 3e personne (le/la/les + lui/leur), le pronom COD (« le ») passe TOUJOURS avant le COI (« lui ») → je le lui ai prêté.",
      },
      {
        id: "eb1-u11-q4",
        type: "mcq",
        skill: "Vocabulary",
        level: "B1",
        topic: "Sport et santé (Édito B1 · Unité 11)",
        sourceBook: "Édito B1 · Unité 11",
        prompt: "Que signifie « mettre en garde contre » un usage excessif ?",
        options: [
          "Avertir quelqu'un d'un danger ou d'un risque",
          "Encourager quelqu'un à acheter deux appareils",
          "Confirmer une date de compétition",
          "Ranger ses affaires de sport",
        ],
        acceptedAnswers: ["Avertir quelqu'un d'un danger ou d'un risque"],
        displayAnswer: "Avertir quelqu'un d'un danger ou d'un risque",
        explanation:
          "« Mettre en garde contre » signifie prévenir/avertir face à un risque.",
      },
    ],
  },

  {
    stageId: "stage-edito-b1-u12",
    unitNumber: 12,
    title: "Unité 12 · Cultiver les talents",
    subtitle: "Opposition & concession, passé simple & littérature francophone (p. 187)",
    primarySkill: "Reading",
    lesson: {
      bookTitle: "Édito B1 (Didier)",
      unitNumber: 12,
      pageRange: "pp. 187–202",
      driveUrl: EDITO_B1_DRIVE_URL,
      communicationGoals: [
        "Parler de ses pratiques de lecture et de ses goûts artistiques",
        "Exprimer l'opposition et la concession avec fluidité",
        "Décrire une œuvre, un événement artistique & écrire une biographie",
      ],
      grammarFocus: [
        {
          title: "L'opposition et la concession",
          rule: "« Bien que + subjonctif », « malgré + nom », « pourtant / cependant / toutefois » (concession) vs « alors que / tandis que + indicatif » (opposition).",
          exampleFr: "« Bien que le français ne soit pas sa langue maternelle, cet écrivain choisit d'écrire en français. »",
        },
        {
          title: "Le passé simple (reconnaissance littéraire)",
          rule: "Utilisé dans les romans et biographies écrites : il publia, elle écrivit, ils furent, il eut.",
          exampleFr: "« En 2006, Alain Mabanckou publia un roman salué dans toute la francophonie. »",
        },
      ],
      keyVocabulary: [
        { fr: "une œuvre / un chef-d'œuvre", en: "a work of art / masterpiece" },
        { fr: "la bande dessinée (BD)", en: "graphic novel / comic book" },
        { fr: "un(e) écrivain(e) francophone", en: "French-speaking writer" },
        { fr: "une exposition", en: "exhibition" },
        { fr: "la patrie d'un écrivain", en: "a writer's homeland" },
      ],
      phoneticsTip:
        "Les voyelles nasales : distinguez bien /ɑ̃/ (« talent, roman »), /ɔ̃/ (« exposition, raconter ») et /ɛ̃/ (« peindre, écrivain »).",
      authenticSpotlight: {
        title: "La patrie d'un écrivain, c'est sa langue & Alain Mabanckou (p. 188)",
        summary:
          "Portrait d'écrivains d'origine étrangère qui choisissent le français pour créer, entre littérature francophone, poésie et bande dessinée.",
      },
    },
    questions: [
      {
        id: "eb1-u12-q1",
        type: "mcq",
        skill: "Grammar",
        level: "B1",
        topic: "Concession : Malgré vs Bien que (Édito B1 · Unité 12)",
        sourceBook: "Édito B1 · Unité 12",
        prompt: "Complétez devant le nom « son jeune âge » :",
        frenchContext: "« ________ son jeune âge, cette illustratrice a déjà publié trois bandes dessinées. »",
        options: ["Malgré", "Bien que", "Alors que", "Tandis que"],
        acceptedAnswers: ["Malgré"],
        displayAnswer: "Malgré",
        explanation:
          "« Malgré » est toujours suivi d'un nom (« son jeune âge »), jamais d'un verbe conjugué.",
      },
      {
        id: "eb1-u12-q2",
        type: "typing",
        skill: "Grammar",
        level: "B1",
        topic: "Concession : Bien que + subjonctif (Édito B1 · Unité 12)",
        sourceBook: "Édito B1 · Unité 12",
        prompt: "Conjuguez « être » au subjonctif présent après « bien que » :",
        frenchContext:
          "« Bien que ce roman ________ (être) assez long, je l'ai dévoré en trois jours. »",
        acceptedAnswers: ["soit"],
        displayAnswer: "soit",
        explanation:
          "« Bien que » exige le subjonctif : que ce roman soit.",
      },
      {
        id: "eb1-u12-q3",
        type: "mcq",
        skill: "Reading",
        level: "B1",
        topic: "Reconnaître le passé simple (Édito B1 · Unité 12)",
        sourceBook: "Édito B1 · Unité 12",
        prompt: "Dans une biographie : « Il écrivit son premier recueil à vingt ans. » De quel temps s'agit-il ?",
        options: [
          "Le passé simple (temps littéraire du récit écrit)",
          "Le futur simple",
          "Le conditionnel présent",
          "Le subjonctif présent",
        ],
        acceptedAnswers: ["Le passé simple (temps littéraire du récit écrit)"],
        displayAnswer: "Le passé simple (temps littéraire du récit écrit)",
        explanation:
          "« Il écrivit » est le passé simple du verbe « écrire », utilisé dans la littérature et les biographies.",
      },
      {
        id: "eb1-u12-q4",
        type: "mcq",
        skill: "Reading",
        level: "B1",
        topic: "La patrie d'un écrivain (Édito B1 · Unité 12, p. 188)",
        sourceBook: "Édito B1 · Unité 12, p. 188",
        prompt: "Quelle idée défend l'article « La patrie d'un écrivain, c'est sa langue » ?",
        options: [
          "De nombreux auteurs d'origine étrangère enrichissent et renouvellent la littérature en français",
          "Seuls les auteurs nés à Paris peuvent écrire en français",
          "Les romans francophones ne sont plus lus aujourd'hui",
          "Il faut traduire tous les poèmes en une seule langue",
        ],
        acceptedAnswers: [
          "De nombreux auteurs d'origine étrangère enrichissent et renouvellent la littérature en français",
        ],
        displayAnswer:
          "De nombreux auteurs d'origine étrangère enrichissent et renouvellent la littérature en français",
        explanation:
          "Le texte p. 188 montre que le dynamisme de la littérature francophone vient aussi des nombreux écrivains venus du monde entier.",
      },
    ],
  },
];

export const EDITO_B1_QUESTIONS: PracticeQuestion[] = EDITO_B1_UNITS.flatMap(
  (unit) => unit.questions
);
