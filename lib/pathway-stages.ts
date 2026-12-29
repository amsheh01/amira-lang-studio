import type {
  CefrLevel,
  DailySessionDoc,
  MockTestDoc,
  PracticeQuestion,
  Skill,
} from "./types";

export interface PathwayStageDefinition {
  id: string;
  order: number;
  chapter: CefrLevel;
  chapterTitle: string;
  title: string;
  subtitle: string;
  skill: Skill;
  kind: "quiz" | "exam";
  passScore: number; // percentage (0-100) for quiz, or /100 for exam
  examPaperId?: string;
  questionIds?: string[];
  bookRef: string;
}

export interface PathwayStageStatus extends PathwayStageDefinition {
  status: "completed" | "current" | "unlocked" | "locked";
  bestScore: number | null;
  lockReason: string | null;
}

export interface PathwayState {
  currentLevel: CefrLevel;
  unlockedLevels: CefrLevel[];
  activeStageId: string;
  completedStageCount: number;
  totalStageCount: number;
  overallPercent: number;
  stages: PathwayStageStatus[];
}

export const STAGE_QUESTION_BANK: PracticeQuestion[] = [
  // ==================== A2 QUESTIONS ====================
  {
    id: "a2-g1",
    type: "mcq",
    skill: "Grammar",
    level: "A2",
    topic: "Passé composé vs Imparfait",
    sourceBook: "Grammaire Progressive · A2",
    prompt: "Choisissez le temps correct pour décrire une action soudaine dans le passé :",
    frenchContext: "« Hier soir, je regardais un film quand mon amie ________ à la porte. »",
    options: ["a frappé", "frappait", "frappera", "frappe"],
    acceptedAnswers: ["a frappé"],
    displayAnswer: "a frappé",
    explanation:
      "L'imparfait (« regardais ») pose le décor, tandis que le passé composé (« a frappé ») exprime l'événement soudain qui interrompt l'action.",
  },
  {
    id: "a2-g2",
    type: "typing",
    skill: "Grammar",
    level: "A2",
    topic: "Auxiliaire être au passé composé",
    sourceBook: "Grammaire Progressive · A2",
    prompt: "Complétez avec l'auxiliaire correct (un seul mot) :",
    frenchContext: "« Le week-end dernier, nous ________ allés au musée d'Orsay. »",
    acceptedAnswers: ["sommes"],
    displayAnswer: "sommes",
    explanation:
      "Le verbe « aller » se conjugue toujours avec l'auxiliaire « être » au passé composé : nous sommes allés.",
  },
  {
    id: "a2-g3",
    type: "mcq",
    skill: "Grammar",
    level: "A2",
    topic: "Imparfait d'habitude",
    sourceBook: "Grammaire Progressive · A2",
    prompt: "Complétez cette phrase qui évoque une habitude d'enfance :",
    frenchContext: "« Quand j'étais petite, je ________ toujours mes vacances chez mes grands-parents. »",
    options: ["passais", "ai passé", "passerai", "passe"],
    acceptedAnswers: ["passais"],
    displayAnswer: "passais",
    explanation:
      "Pour une habitude répétée dans le passé (« toujours »), on utilise l'imparfait : je passais.",
  },
  {
    id: "a2-g4",
    type: "typing",
    skill: "Grammar",
    level: "A2",
    topic: "Futur proche",
    sourceBook: "Grammaire Progressive · A2",
    prompt: "Complétez au futur proche (verbe « aller » conjugué avec « tu ») :",
    frenchContext: "« Demain matin, tu ________ commencer ta nouvelle leçon de français. »",
    acceptedAnswers: ["vas"],
    displayAnswer: "vas",
    explanation:
      "Le futur proche se forme avec aller au présent + infinitif : tu vas commencer.",
  },
  {
    id: "a2-r1",
    type: "mcq",
    skill: "Reading",
    level: "A2",
    topic: "Comprendre une annonce quotidienne",
    sourceBook: "1jour1actu · Lecture A2",
    prompt: "Lisez cette annonce et trouvez la bonne information :",
    frenchContext:
      "« La médiathèque du centre-ville ferme exceptionnellement jeudi matin pour travaux, mais reste ouverte de 14h à 19h. »",
    options: [
      "On peut visiter la médiathèque jeudi après-midi dès 14h",
      "La médiathèque est fermée toute la semaine",
      "La médiathèque ouvre seulement le jeudi matin",
      "Il faut payer un billet spécial jeudi après-midi",
    ],
    acceptedAnswers: ["On peut visiter la médiathèque jeudi après-midi dès 14h"],
    displayAnswer: "On peut visiter la médiathèque jeudi après-midi dès 14h",
    explanation:
      "Elle ferme uniquement jeudi matin et reste ouverte de 14h à 19h.",
  },
  {
    id: "a2-r2",
    type: "mcq",
    skill: "Reading",
    level: "A2",
    topic: "Comprendre un court article d'actualité",
    sourceBook: "1jour1actu · Dossier A2",
    prompt: "Quelle est l'idée principale de ce court extrait ?",
    frenchContext:
      "« Dans plusieurs écoles, les élèves cultivent un petit potager dans la cour. Cela leur apprend d'où viennent les légumes et comment éviter le gaspillage alimentaire. »",
    options: [
      "Le potager scolaire sensibilise les enfants à l'origine des aliments et au gaspillage",
      "Les écoles veulent vendre des légumes aux supermarchés",
      "Les élèves n'ont plus de cours de mathématiques",
      "Le potager est interdit dans les écoles publiques",
    ],
    acceptedAnswers: [
      "Le potager scolaire sensibilise les enfants à l'origine des aliments et au gaspillage",
    ],
    displayAnswer:
      "Le potager scolaire sensibilise les enfants à l'origine des aliments et au gaspillage",
    explanation:
      "Le texte précise que cela apprend d'où viennent les légumes et comment éviter le gaspillage.",
  },
  {
    id: "a2-l1",
    type: "mcq",
    skill: "Listening",
    level: "A2",
    topic: "Message vocal d'un ami",
    sourceBook: "1jour1actu · Audio A2",
    prompt:
      "Vous entendez : « Salut, le train de 9h15 est annulé, donc je prends celui de 9h45 et j'arrive à midi. » À quelle heure votre ami arrive-t-il ?",
    options: ["À midi (12h00)", "À 9h15", "À 9h45", "À 14h00"],
    acceptedAnswers: ["À midi (12h00)"],
    displayAnswer: "À midi (12h00)",
    explanation:
      "Il prend le train de 9h45 et précise clairement qu'il arrive à midi.",
  },
  {
    id: "a2-l2",
    type: "typing",
    skill: "Listening",
    level: "A2",
    topic: "Expression courante à l'oral",
    sourceBook: "Édito A2/B1 · Audio",
    prompt: "Complétez la formule polie entendue au café (un seul mot) :",
    frenchContext: "« Bonjour Madame, je ________ un café crème et un croissant, s'il vous plaît. »",
    acceptedAnswers: ["voudrais", "prends"],
    displayAnswer: "voudrais",
    explanation:
      "« Je voudrais » (conditionnel de politesse) est la formule standard pour commander poliment en français.",
  },
  {
    id: "a2-v1",
    type: "mcq",
    skill: "Vocabulary",
    level: "A2",
    topic: "Connecteurs simples (cause et conséquence)",
    sourceBook: "Vocabulaire Progressif · A2",
    prompt: "Complétez la phrase pour exprimer la conséquence :",
    frenchContext: "« Il pleut très fort aujourd'hui, ________ nous restons lire à la maison. »",
    options: ["donc", "parce que", "mais", "pendant"],
    acceptedAnswers: ["donc"],
    displayAnswer: "donc",
    explanation:
      "« Donc » introduit la conséquence (« nous restons à la maison »), alors que « parce que » introduit la cause.",
  },
  {
    id: "a2-v2",
    type: "typing",
    skill: "Vocabulary",
    level: "A2",
    topic: "Vocabulaire du quotidien",
    sourceBook: "Vocabulaire Progressif · A2",
    prompt: "Complétez l'expression signifiant « every day » (un seul mot) :",
    frenchContext: "« J'écoute un petit podcast en français tous les ________ . »",
    acceptedAnswers: ["jours"],
    displayAnswer: "jours",
    explanation:
      "« Tous les jours » signifie « every day » (attention au -s du pluriel).",
  },
  {
    id: "a2-w1",
    type: "mcq",
    skill: "Writing",
    level: "A2",
    topic: "Inviter et proposer (e-mail amical)",
    sourceBook: "ABC DELF A2 · Production écrite",
    prompt: "Quelle phrase convient le mieux pour inviter un ami francophone par e-mail ?",
    options: [
      "Ça te dirait de venir prendre un thé samedi après-midi ?",
      "Je vous prie d'agréer l'expression de mes salutations distinguées.",
      "Il est strictement obligatoire de venir samedi.",
      "Hier, j'ai mangé un gâteau au chocolat.",
    ],
    acceptedAnswers: ["Ça te dirait de venir prendre un thé samedi après-midi ?"],
    displayAnswer: "Ça te dirait de venir prendre un thé samedi après-midi ?",
    explanation:
      "« Ça te dirait de + infinitif ? » est une formule naturelle et chaleureuse pour proposer une sortie à un ami au niveau A2/B1.",
  },
  {
    id: "a2-w2",
    type: "typing",
    skill: "Writing",
    level: "A2",
    topic: "Exprimer la cause",
    sourceBook: "ABC DELF A2 · Production écrite",
    prompt: "Complétez avec l'expression qui signifie « because » (deux mots) :",
    frenchContext: "« J'apprends le français ________ j'adore cette langue et sa culture. »",
    acceptedAnswers: ["parce que", "parce qu'"],
    displayAnswer: "parce que",
    explanation:
      "« Parce que » introduit une explication ou une cause claire en français.",
  },

  // ==================== B1 QUESTIONS ====================
  {
    id: "b1-r1",
    type: "mcq",
    skill: "Reading",
    level: "B1",
    topic: "Comprendre un point de vue nuancé",
    sourceBook: "Édito B1 · Unité 4",
    prompt: "Lisez cet extrait d'article : quelle est la conclusion de l'auteur ?",
    frenchContext:
      "« Le télétravail permet d'éviter les embouteillages et de mieux s'organiser. Pourtant, travailler seul chez soi toute la semaine finit souvent par peser sur le moral. L'équilibre semble donc se trouver dans deux jours à distance par semaine. »",
    options: [
      "Un modèle hybride (deux jours par semaine) offre le meilleur équilibre",
      "Le télétravail devrait être interdit complètement",
      "Travailler seul toute la semaine rend tout le monde plus heureux",
      "Les embouteillages ont disparu grâce au télétravail",
    ],
    acceptedAnswers: [
      "Un modèle hybride (deux jours par semaine) offre le meilleur équilibre",
    ],
    displayAnswer:
      "Un modèle hybride (deux jours par semaine) offre le meilleur équilibre",
    explanation:
      "L'auteur pèse un avantage et une limite puis conclut que deux jours à distance représentent le meilleur équilibre.",
  },
  {
    id: "b1-r2",
    type: "mcq",
    skill: "Reading",
    level: "B1",
    topic: "Identifier l'objectif d'une initiative",
    sourceBook: "Édito B1 · Société",
    prompt: "Quel est le but principal des Repair Cafés décrits ici ?",
    frenchContext:
      "« Dans un Repair Café, les bénévoles ne réparent pas l'objet à votre place : ils vous guident étape par étape pour que vous sachiez le réparer vous-même la prochaine fois. »",
    options: [
      "Apprendre aux habitants à réparer leurs objets eux-mêmes",
      "Vendre des appareils électroménagers neufs",
      "Offrir un service de réparation payant sans la présence du client",
      "Former uniquement des ingénieurs certifiés",
    ],
    acceptedAnswers: ["Apprendre aux habitants à réparer leurs objets eux-mêmes"],
    displayAnswer: "Apprendre aux habitants à réparer leurs objets eux-mêmes",
    explanation:
      "Les bénévoles guident les participants pour qu'ils deviennent autonomes dans la réparation.",
  },
  {
    id: "b1-v1",
    type: "typing",
    skill: "Vocabulary",
    level: "B1",
    topic: "Locutions verbales essentielles",
    sourceBook: "Vocabulaire Progressif · B1",
    prompt: "Complétez l'expression signifiant « to take into account » (un seul mot) :",
    frenchContext:
      "« Il est essentiel de ________ en compte l'avis des citoyens avant de voter la loi. »",
    acceptedAnswers: ["prendre"],
    displayAnswer: "prendre",
    explanation:
      "« Prendre en compte » est une locution indispensable à l'oral et à l'écrit au niveau DELF B1.",
  },
  {
    id: "b1-v2",
    type: "mcq",
    skill: "Vocabulary",
    level: "B1",
    topic: "Exprimer son opinion avec variété",
    sourceBook: "Édito B1 · Débattre",
    prompt: "Quelle expression introduit une nuance ou une opposition au niveau B1 ?",
    frenchContext: "« Ce projet est très ambitieux ; ________, il demande un budget important. »",
    options: ["cependant", "grâce à", "afin de", "puisque"],
    acceptedAnswers: ["cependant"],
    displayAnswer: "cependant",
    explanation:
      "« Cependant » marque une opposition nuancée entre deux arguments.",
  },
  {
    id: "b1-g1",
    type: "typing",
    skill: "Grammar",
    level: "B1",
    topic: "Subjonctif présent après l'obligation",
    sourceBook: "Grammaire Progressive · Ch. 18",
    prompt: "Conjuguez le verbe « faire » au subjonctif présent :",
    frenchContext:
      "« Pour réussir le DELF B1, il faut absolument que tu ________ (faire) preuve de régularité. »",
    acceptedAnswers: ["fasses"],
    displayAnswer: "fasses",
    explanation:
      "« Il faut que » déclenche le subjonctif : que tu fasses.",
  },
  {
    id: "b1-g2",
    type: "mcq",
    skill: "Grammar",
    level: "B1",
    topic: "Pronoms compléments « y » et « en »",
    sourceBook: "Grammaire Progressive · Ch. 12",
    prompt: "Choisissez le pronom correct pour remplacer « de ce projet culturel » :",
    frenchContext:
      "« Tu as entendu parler de ce projet culturel ? — Oui, j'________ ai discuté avec mes collègues. »",
    options: ["en", "y", "lui", "le"],
    acceptedAnswers: ["en"],
    displayAnswer: "en",
    explanation:
      "On dit « discuter de quelque chose » → le complément introduit par « de » se remplace par « en ».",
  },
  {
    id: "b1-g3",
    type: "mcq",
    skill: "Grammar",
    level: "B1",
    topic: "Connecteurs suivis du subjonctif",
    sourceBook: "ABC DELF B1 · Grammaire",
    prompt: "Complétez avec le connecteur de concession suivi du subjonctif :",
    frenchContext:
      "« ________ le télétravail offre une grande flexibilité, il peut accentuer l'isolement. »",
    options: ["Bien que", "Parce que", "Malgré", "Tandis que"],
    acceptedAnswers: ["Bien que"],
    displayAnswer: "Bien que",
    explanation:
      "« Bien que » introduit une concession et est toujours suivi du subjonctif (« offre »).",
  },
  {
    id: "b1-g4",
    type: "typing",
    skill: "Grammar",
    level: "B1",
    topic: "Exprimer le but (afin que + subjonctif)",
    sourceBook: "ABC DELF B1 · Production écrite",
    prompt: "Conjuguez « pouvoir » au subjonctif présent :",
    frenchContext:
      "« Nous organisons des ateliers gratuits afin que chacun ________ (pouvoir) participer. »",
    acceptedAnswers: ["puisse"],
    displayAnswer: "puisse",
    explanation:
      "« Afin que » exige le subjonctif : qu'il / chacun puisse.",
  },
  {
    id: "b1-l1",
    type: "mcq",
    skill: "Listening",
    level: "B1",
    topic: "Compréhension d'une chronique radio",
    sourceBook: "TV5MONDE · 7 jours sur la planète",
    prompt:
      "Dans un reportage radio, un intervenant dit : « On est encore loin du compte en matière de transports doux. » Que signifie cette expression ?",
    options: [
      "Les résultats actuels restent largement insuffisants",
      "Le budget des transports a été dépassé",
      "Les trajets sont géographiquement trop longs",
      "Les usagers ont oublié de payer leur billet",
    ],
    acceptedAnswers: ["Les résultats actuels restent largement insuffisants"],
    displayAnswer: "Les résultats actuels restent largement insuffisants",
    explanation:
      "« Être loin du compte » signifie que l'objectif visé est loin d'être atteint.",
  },
  {
    id: "b1-l2",
    type: "typing",
    skill: "Listening",
    level: "B1",
    topic: "Accord du participe passé à l'écoute",
    sourceBook: "TV5MONDE · Dictée B1",
    prompt: "Complétez le participe passé entendu (accord avec le COD placé avant) :",
    frenchContext:
      "« Les propositions que la mairie a ________ (présenter) hier ont convaincu les habitants. »",
    acceptedAnswers: ["présentées", "presentees"],
    displayAnswer: "présentées",
    explanation:
      "Avec « avoir », le participe passé s'accorde avec le COD féminin pluriel « les propositions » placé avant → présentées.",
  },
  {
    id: "b1-l3",
    type: "mcq",
    skill: "Listening",
    level: "B1",
    topic: "Saisir une nuance dans un entretien",
    sourceBook: "TV5MONDE · Apprendre B1",
    prompt:
      "Une invitée explique : « Au début j'hésitais à prendre le train de nuit, mais j'ai vite changé d'avis. » Qu'a-t-elle ressenti ?",
    options: [
      "Elle avait des doutes au départ puis elle a adopté une opinion positive",
      "Elle refuse toujours de voyager en train",
      "Elle a manqué son train à la gare",
      "Elle préfère uniquement l'avion",
    ],
    acceptedAnswers: [
      "Elle avait des doutes au départ puis elle a adopté une opinion positive",
    ],
    displayAnswer:
      "Elle avait des doutes au départ puis elle a adopté une opinion positive",
    explanation:
      "« Hésiter au début » puis « changer d'avis » traduit une évolution vers un avis favorable.",
  },
  {
    id: "b1-l4",
    type: "mcq",
    skill: "Listening",
    level: "B1",
    topic: "Comprendre une consigne pratique",
    sourceBook: "ABC DELF B1 · Oral",
    prompt:
      "Annonce en gare : « En raison d'un incident technique, le TGV pour Marseille partira voie G au lieu de la voie C, avec dix minutes de retard. » Que doivent faire les voyageurs ?",
    options: [
      "Se rendre à la voie G et prévoir dix minutes d'attente",
      "Attendre à la voie C comme prévu",
      "Rembourser immédiatement leur billet car le train est annulé",
      "Monter dans le train pour Lyon",
    ],
    acceptedAnswers: ["Se rendre à la voie G et prévoir dix minutes d'attente"],
    displayAnswer: "Se rendre à la voie G et prévoir dix minutes d'attente",
    explanation:
      "Le train n'est pas annulé : il change simplement de voie (C → G) avec 10 minutes de retard.",
  },
  {
    id: "b1-w1",
    type: "mcq",
    skill: "Writing",
    level: "B1",
    topic: "Structurer un essai DELF B1",
    sourceBook: "ABC DELF B1 · Production écrite",
    prompt: "Quel couple de connecteurs organise le plus clairement deux paragraphes d'un essai B1 ?",
    options: [
      "D'une part... D'autre part...",
      "Bonjour... Au revoir...",
      "Hier... Demain...",
      "Peut-être... Jamais...",
    ],
    acceptedAnswers: ["D'une part... D'autre part..."],
    displayAnswer: "D'une part... D'autre part...",
    explanation:
      "« D'une part... D'autre part... » structure immédiatement deux axes d'argumentation clairs.",
  },
  {
    id: "b1-w2",
    type: "typing",
    skill: "Writing",
    level: "B1",
    topic: "Introduire un exemple",
    sourceBook: "ABC DELF B1 · Production écrite",
    prompt: "Complétez la formule standard pour donner un exemple (deux mots) :",
    frenchContext:
      "« Les transports doux améliorent la ville ; ________ ________, les pistes cyclables réduisent le bruit. »",
    acceptedAnswers: ["par exemple"],
    displayAnswer: "par exemple",
    explanation:
      "« Par exemple » permet d'illustrer concrètement chaque argument, critère clé du DELF B1.",
  },
  {
    id: "b1-s1",
    type: "mcq",
    skill: "Speaking",
    level: "B1",
    topic: "Exprimer son désaccord poliment",
    sourceBook: "Édito B1 · Interaction orale",
    prompt: "Face à un interlocuteur, quelle phrase exprime un désaccord poli au niveau B1 ?",
    options: [
      "Je comprends ton point de vue, mais je ne suis pas tout à fait d'accord.",
      "Tu as complètement tort, arrête de parler.",
      "Oui, exactement, c'est pareil.",
      "Je ne sais pas du tout ce que tu dis.",
    ],
    acceptedAnswers: [
      "Je comprends ton point de vue, mais je ne suis pas tout à fait d'accord.",
    ],
    displayAnswer:
      "Je comprends ton point de vue, mais je ne suis pas tout à fait d'accord.",
    explanation:
      "Reconnaître l'avis de l'autre (« Je comprends... ») avant de nuancer (« mais je ne suis pas tout à fait d'accord ») est idéal pour l'interaction DELF B1.",
  },
  {
    id: "b1-w3",
    type: "typing",
    skill: "Writing",
    level: "B1",
    topic: "Conclure un texte argumentatif",
    sourceBook: "ABC DELF B1 · Production écrite",
    prompt: "Tapez la formule classique de conclusion (deux mots) :",
    frenchContext: "« ________ ________, je pense qu'une solution hybride reste la meilleure. »",
    acceptedAnswers: ["en conclusion", "pour conclure"],
    displayAnswer: "En conclusion (ou Pour conclure)",
    explanation:
      "« En conclusion » ou « Pour conclure » signale nettement la synthèse finale au correcteur DELF.",
  },

  // ==================== B2 QUESTIONS (LOCKED UNTIL B2 UNLOCKED) ====================
  {
    id: "b2-r1",
    type: "mcq",
    skill: "Reading",
    level: "B2",
    topic: "Ton implicite d'un éditorial",
    sourceBook: "Édito B2 · Unité 2",
    prompt:
      "Un éditorialiste écrit : « Promettre la gratuité totale sans financer la maintenance relève d'une douce utopie. » Quelle est l'attitude de l'auteur ?",
    options: [
      "Sceptique et critique face à une promesse jugée irréaliste",
      "Enthousiaste devant une réforme ambitieuse",
      "Strictement neutre et factuelle",
      "Indifférente à la question financière",
    ],
    acceptedAnswers: [
      "Sceptique et critique face à une promesse jugée irréaliste",
    ],
    displayAnswer: "Sceptique et critique face à une promesse jugée irréaliste",
    explanation:
      "« Relever d'une douce utopie » traduit une ironie polie : l'auteur juge la proposition économiquement irréaliste.",
  },
  {
    id: "b2-r2",
    type: "mcq",
    skill: "Reading",
    level: "B2",
    topic: "Analyse de paradoxe",
    sourceBook: "Édito B2 · Médias",
    prompt:
      "« Jamais l'information n'a circulé aussi vite, et pourtant jamais le recul critique n'a semblé aussi rare. » Quel procédé structure cette phrase ?",
    options: [
      "Une opposition paradoxale mettant en tension vitesse et réflexion",
      "Une simple liste chronologique de faits",
      "Une publicité en faveur des notifications mobiles",
      "Une définition technique d'Internet",
    ],
    acceptedAnswers: [
      "Une opposition paradoxale mettant en tension vitesse et réflexion",
    ],
    displayAnswer:
      "Une opposition paradoxale mettant en tension vitesse et réflexion",
    explanation:
      "Le marqueur « et pourtant » souligne la contradiction entre rapidité d'accès et baisse du recul critique.",
  },
  {
    id: "b2-v1",
    type: "mcq",
    skill: "Vocabulary",
    level: "B2",
    topic: "Registre soutenu & précision lexicale",
    sourceBook: "Vocabulaire Progressif · B2",
    prompt:
      "Quel verbe de niveau B2 remplace le plus précisément « rendre plus grave » dans un article de presse ?",
    frenchContext:
      "« La sécheresse prolongée risque d'________ les tensions autour de l'accès à l'eau. »",
    options: ["exacerber", "épanouir", "atténuer", "dissiper"],
    acceptedAnswers: ["exacerber"],
    displayAnswer: "exacerber",
    explanation:
      "« Exacerber » signifie intensifier ou rendre plus aigu un problème ou une tension.",
  },
  {
    id: "b2-g1",
    type: "mcq",
    skill: "Grammar",
    level: "B2",
    topic: "L'hypothèse (Si + imparfait → conditionnel)",
    sourceBook: "Grammaire Progressive · Avancé",
    prompt: "Complétez cette hypothèse avec la concordance des temps exacte :",
    frenchContext:
      "« Si les villes ________ davantage d'espaces verts, la qualité de l'air s'améliorerait nettement. »",
    options: ["aménageaient", "aménageront", "aménageraient", "aient aménagé"],
    acceptedAnswers: ["aménageaient"],
    displayAnswer: "aménageaient",
    explanation:
      "Si + imparfait → conditionnel présent. On n'emploie jamais le conditionnel immédiatement après « si ».",
  },
  {
    id: "b2-w1",
    type: "typing",
    skill: "Writing",
    level: "B2",
    topic: "Connecteurs d'opposition soutenus",
    sourceBook: "ABC DELF B2 · Production écrite",
    prompt:
      "Tapez un connecteur d'opposition de registre soutenu (un seul mot) pour remplacer « mais » :",
    frenchContext:
      "« Cette mesure semble efficace à court terme ; ________, ses effets écologiques restent préoccupants. »",
    acceptedAnswers: ["cependant", "néanmoins", "neanmoins", "toutefois"],
    displayAnswer: "néanmoins (ou cependant / toutefois)",
    explanation:
      "« Néanmoins », « toutefois » ou « cependant » élèvent immédiatement la qualité argumentative en B2.",
  },
  {
    id: "b2-s1",
    type: "mcq",
    skill: "Speaking",
    level: "B2",
    topic: "Concession diplomatique devant le jury",
    sourceBook: "ABC DELF B2 · Production orale",
    prompt:
      "Pour concéder un point au jury avant votre contre-argument, quelle formule correspond au niveau B2 ?",
    options: [
      "Certes, cet argument est pertinent ; toutefois, il convient de nuancer...",
      "Oui c'est vrai mais non je ne suis pas d'accord...",
      "Peut-être vous avez raison mais moi je pense autre chose...",
      "C'est bon, mais en tout cas c'est faux...",
    ],
    acceptedAnswers: [
      "Certes, cet argument est pertinent ; toutefois, il convient de nuancer...",
    ],
    displayAnswer:
      "Certes, cet argument est pertinent ; toutefois, il convient de nuancer...",
    explanation:
      "Le duo « Certes... toutefois... » démontre une maîtrise B2 de la concession et de l'interaction nuancée.",
  },
  {
    id: "b2-r3",
    type: "typing",
    skill: "Reading",
    level: "B2",
    topic: "Nominalisation & synthèse",
    sourceBook: "Édito B2 · Synthèse",
    prompt: "Complétez la locution formelle signifiant « one must acknowledge that » (un seul mot) :",
    frenchContext: "« Force est de ________ que les habitudes de lecture évoluent rapidement. »",
    acceptedAnswers: ["constater"],
    displayAnswer: "constater",
    explanation:
      "« Force est de constater que » est une tournure élégante et très appréciée au DELF B2.",
  },
  {
    id: "b2-w2",
    type: "typing",
    skill: "Writing",
    level: "B2",
    topic: "Concession soutenue",
    sourceBook: "ABC DELF B2 · Production écrite",
    prompt: "Complétez cette tournure formelle de concession (un seul mot) :",
    frenchContext: "« ________, l'investissement initial est élevé ; néanmoins, les bénéfices sont durables. »",
    acceptedAnswers: ["certes"],
    displayAnswer: "Certes",
    explanation:
      "« Certes..., néanmoins... » structure une concession équilibrée de niveau B2.",
  },
];

export const PATHWAY_STAGES: PathwayStageDefinition[] = [
  // ---- CHAPTER 1: A2 FOUNDATION ----
  {
    id: "stage-a2-1",
    order: 1,
    chapter: "A2",
    chapterTitle: "Chapter 1 · A2 Foundation Bridge",
    title: "Past & Future Foundations",
    subtitle: "Passé composé, imparfait & futur proche",
    skill: "Grammar",
    kind: "quiz",
    passScore: 75,
    questionIds: ["a2-g1", "a2-g2", "a2-g3", "a2-g4"],
    bookRef: "Grammaire Progressive · A2",
  },
  {
    id: "stage-a2-2",
    order: 2,
    chapter: "A2",
    chapterTitle: "Chapter 1 · A2 Foundation Bridge",
    title: "Everyday News & Audio",
    subtitle: "1jour1actu articles & clear spoken messages",
    skill: "Reading",
    kind: "quiz",
    passScore: 75,
    questionIds: ["a2-r1", "a2-r2", "a2-l1", "a2-l2"],
    bookRef: "1jour1actu · Bridge Media",
  },
  {
    id: "stage-a2-3",
    order: 3,
    chapter: "A2",
    chapterTitle: "Chapter 1 · A2 Foundation Bridge",
    title: "A2 Checkpoint — Unlock B1",
    subtitle: "Core connectors, vocabulary & friendly writing",
    skill: "Vocabulary",
    kind: "quiz",
    passScore: 75,
    questionIds: ["a2-v1", "a2-v2", "a2-w1", "a2-w2"],
    bookRef: "ABC DELF A2 · Checkpoint",
  },

  // ---- CHAPTER 2: B1 INDEPENDENCE ----
  {
    id: "stage-b1-1",
    order: 4,
    chapter: "B1",
    chapterTitle: "Chapter 2 · DELF B1 Independence",
    title: "Édito B1: Reading & Opinions",
    subtitle: "Nuanced viewpoints, collocations & transitions",
    skill: "Reading",
    kind: "quiz",
    passScore: 75,
    questionIds: ["b1-r1", "b1-r2", "b1-v1", "b1-v2"],
    bookRef: "Édito B1 · Core Track",
  },
  {
    id: "stage-b1-2",
    order: 5,
    chapter: "B1",
    chapterTitle: "Chapter 2 · DELF B1 Independence",
    title: "Subjonctif & Pronouns (y / en)",
    subtitle: "Mastering core B1 grammar triggers",
    skill: "Grammar",
    kind: "quiz",
    passScore: 75,
    questionIds: ["b1-g1", "b1-g2", "b1-g3", "b1-g4"],
    bookRef: "Grammaire Progressive · B1",
  },
  {
    id: "stage-b1-3",
    order: 6,
    chapter: "B1",
    chapterTitle: "Chapter 2 · DELF B1 Independence",
    title: "TV5MONDE: Broadcast Listening",
    subtitle: "Idioms, radio nuance & natural-speed audio",
    skill: "Listening",
    kind: "quiz",
    passScore: 75,
    questionIds: ["b1-l1", "b1-l2", "b1-l3", "b1-l4"],
    bookRef: "TV5MONDE · Authentic Media",
  },
  {
    id: "stage-b1-4",
    order: 7,
    chapter: "B1",
    chapterTitle: "Chapter 2 · DELF B1 Independence",
    title: "ABC DELF B1: Argumentation",
    subtitle: "Structured essays & diplomatic spoken interaction",
    skill: "Writing",
    kind: "quiz",
    passScore: 75,
    questionIds: ["b1-w1", "b1-w2", "b1-s1", "b1-w3"],
    bookRef: "ABC DELF B1 · Exam Prep",
  },
  {
    id: "stage-b1-5",
    order: 8,
    chapter: "B1",
    chapterTitle: "Chapter 2 · DELF B1 Independence",
    title: "DELF B1 Graduation Exam — Unlock B2",
    subtitle: "Pass a full 4-section DELF B1 exam (≥ 50/100)",
    skill: "Writing",
    kind: "exam",
    passScore: 50,
    examPaperId: "delf-b1-paper-1",
    bookRef: "On-Site DELF B1 Exam Hall",
  },

  // ---- CHAPTER 3: B2 MASTERY ----
  {
    id: "stage-b2-1",
    order: 9,
    chapter: "B2",
    chapterTitle: "Chapter 3 · DELF B2 Mastery",
    title: "Édito B2: Editorial Critique",
    subtitle: "Implicit tone, irony & structured paradox",
    skill: "Reading",
    kind: "quiz",
    passScore: 80,
    questionIds: ["b2-r1", "b2-r2", "b2-r3", "b2-v1"],
    bookRef: "Édito B2 · Core Track",
  },
  {
    id: "stage-b2-2",
    order: 10,
    chapter: "B2",
    chapterTitle: "Chapter 3 · DELF B2 Mastery",
    title: "Formal Register & Complex Syntax",
    subtitle: "Hypotheses, precision verbs & elevated prose",
    skill: "Grammar",
    kind: "quiz",
    passScore: 80,
    questionIds: ["b2-g1", "b2-v1", "b2-w1", "b2-w2"],
    bookRef: "Grammaire & Vocabulaire · Avancé",
  },
  {
    id: "stage-b2-3",
    order: 11,
    chapter: "B2",
    chapterTitle: "Chapter 3 · DELF B2 Mastery",
    title: "ABC DELF B2: Debate & Concession",
    subtitle: "Certes... néanmoins & persuasive jury defense",
    skill: "Speaking",
    kind: "quiz",
    passScore: 80,
    questionIds: ["b2-s1", "b2-w1", "b2-w2", "b2-r3"],
    bookRef: "ABC DELF B2 · Exam Prep",
  },
  {
    id: "stage-b2-4",
    order: 12,
    chapter: "B2",
    chapterTitle: "Chapter 3 · DELF B2 Mastery",
    title: "DELF B2 Certification Boss Exam",
    subtitle: "Pass a full 4-section DELF B2 exam (≥ 60/100)",
    skill: "Speaking",
    kind: "exam",
    passScore: 60,
    examPaperId: "delf-b2-paper-1",
    bookRef: "On-Site DELF B2 Exam Hall",
  },
];

export function getQuestionsForStage(stageId: string): PracticeQuestion[] {
  const stage = PATHWAY_STAGES.find((s) => s.id === stageId);
  if (!stage?.questionIds) return [];
  return stage.questionIds
    .map((id) => STAGE_QUESTION_BANK.find((q) => q.id === id))
    .filter((q): q is PracticeQuestion => Boolean(q));
}

/**
 * Computes sequential Duolingo-style stage lock/unlock states from completed
 * stage sessions in Firestore (`resourceId === stage.id`) and on-site DELF exams.
 *
 * Strict rule:
 * - Stage 1 (A2) is always unlocked.
 * - Stage N unlocks ONLY when Stage N-1 is completed with >= passScore.
 * - Chapter B1 unlocks ONLY when A2 Checkpoint (stage-a2-3) is passed.
 * - Chapter B2 unlocks ONLY when B1 Graduation Exam (stage-b1-5) is passed.
 */
export function computePathwayState(params: {
  sessions: DailySessionDoc[];
  mockTests: MockTestDoc[];
}): PathwayState {
  const bestQuizByStage = new Map<string, number>();

  for (const sess of params.sessions) {
    if (!sess.resourceId.startsWith("stage-")) continue;
    if (typeof sess.quizScore !== "number") continue;
    const prev = bestQuizByStage.get(sess.resourceId) ?? -1;
    if (sess.quizScore > prev) {
      bestQuizByStage.set(sess.resourceId, sess.quizScore);
    }
  }

  // On-site DELF exams logged via the exam hall (not seeded historical rows)
  const onSiteB1Exams = params.mockTests.filter(
    (m) => m.level === "B1" && m.testName.startsWith("DELF B1 — Examen Complet")
  );
  const bestOnSiteB1 =
    onSiteB1Exams.length > 0
      ? Math.max(...onSiteB1Exams.map((m) => m.totalScore))
      : null;

  const onSiteB2Exams = params.mockTests.filter(
    (m) => m.level === "B2" && m.testName.startsWith("DELF B2 — Examen Complet")
  );
  const bestOnSiteB2 =
    onSiteB2Exams.length > 0
      ? Math.max(...onSiteB2Exams.map((m) => m.totalScore))
      : null;

  const computed: PathwayStageStatus[] = [];
  let previousCompleted: boolean = true;
  let activeStageId = PATHWAY_STAGES[0].id;
  let foundCurrent = false;

  for (let i = 0; i < PATHWAY_STAGES.length; i++) {
    const stage = PATHWAY_STAGES[i];
    const prevStage = i > 0 ? PATHWAY_STAGES[i - 1] : null;

    let bestScore: number | null = null;
    if (stage.kind === "quiz") {
      bestScore = bestQuizByStage.get(stage.id) ?? null;
    } else if (stage.id === "stage-b1-5") {
      bestScore = bestOnSiteB1;
    } else if (stage.id === "stage-b2-4") {
      bestScore = bestOnSiteB2;
    }

    const isUnlocked: boolean = i === 0 || previousCompleted;
    const isCompleted: boolean =
      isUnlocked && bestScore !== null && bestScore >= stage.passScore;

    let status: PathwayStageStatus["status"];
    let lockReason: string | null = null;

    if (isCompleted) {
      status = "completed";
    } else if (isUnlocked) {
      if (!foundCurrent) {
        status = "current";
        activeStageId = stage.id;
        foundCurrent = true;
      } else {
        status = "unlocked";
      }
    } else {
      status = "locked";
      lockReason = prevStage
        ? prevStage.kind === "exam"
          ? `Pass "${prevStage.title}" (≥ ${prevStage.passScore}/100) to unlock`
          : `Complete Stage ${prevStage.order} "${prevStage.title}" (≥ ${prevStage.passScore}%) to unlock`
        : "Complete the previous stage to unlock";
    }

    computed.push({
      ...stage,
      status,
      bestScore,
      lockReason,
    });

    previousCompleted = isCompleted;
  }

  if (!foundCurrent) {
    activeStageId = PATHWAY_STAGES[PATHWAY_STAGES.length - 1].id;
  }

  // Determine unlocked CEFR levels strictly from chapter completion
  const a2Done = computed.find((s) => s.id === "stage-a2-3")?.status === "completed";
  const b1Done = computed.find((s) => s.id === "stage-b1-5")?.status === "completed";

  const unlockedLevels: CefrLevel[] = ["A2"];
  if (a2Done) unlockedLevels.push("B1");
  if (b1Done) unlockedLevels.push("B2");

  const currentLevel: CefrLevel = b1Done ? "B2" : a2Done ? "B1" : "A2";
  const completedStageCount = computed.filter((s) => s.status === "completed").length;
  const overallPercent = Math.round((completedStageCount / computed.length) * 100);

  return {
    currentLevel,
    unlockedLevels,
    activeStageId,
    completedStageCount,
    totalStageCount: computed.length,
    overallPercent,
    stages: computed,
  };
}
