import type {
  PracticeGradeResult,
  PracticeQuestion,
  Skill,
} from "./types";

export const PRACTICE_QUESTION_BANK: PracticeQuestion[] = [
  {
    id: "q-write-concession-mcq",
    type: "mcq",
    skill: "Writing",
    level: "B1",
    topic: "Connecteurs de concession (DELF B1/B2)",
    sourceBook: "ABC DELF B1 · Production écrite",
    prompt:
      "Complétez cette phrase argumentative avec le connecteur adapté suivi du subjonctif :",
    frenchContext:
      "« ________ le télétravail offre une grande flexibilité, il peut aussi accentuer l'isolement professionnel. »",
    options: ["Bien que", "Parce que", "Malgré", "Tandis que"],
    acceptedAnswers: ["Bien que"],
    displayAnswer: "Bien que",
    explanation:
      "« Bien que » introduit une concession et exige toujours le subjonctif (« offre »). « Malgré » s'utilise devant un nom, et « tandis que » appelle l'indicatif.",
  },
  {
    id: "q-write-connector-typing",
    type: "typing",
    skill: "Writing",
    level: "B2",
    topic: "Articulation du discours formel",
    sourceBook: "Édito B2 · Argumenter avec nuance",
    prompt:
      "Tapez un connecteur d'opposition de registre soutenu (un seul mot) pour remplacer « mais » dans un essai DELF B2 :",
    frenchContext:
      "« Cette mesure semble efficace à court terme ; ________, ses effets écologiques restent préoccupants. » (ex. cependant / néanmoins / toutefois)",
    acceptedAnswers: ["cependant", "néanmoins", "neanmoins", "toutefois", "pourtant"],
    displayAnswer: "cependant (ou néanmoins / toutefois)",
    explanation:
      "Dans une production écrite DELF B1/B2, « cependant », « néanmoins » ou « toutefois » élèvent immédiatement le registre par rapport à un simple « mais ».",
  },
  {
    id: "q-listen-register-mcq",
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
      "« Être loin du compte » est une expression idiomatique fréquente dans les médias francophones (TV5MONDE, France Inter) signifiant que l'objectif visé est loin d'être atteint.",
  },
  {
    id: "q-listen-dictation-typing",
    type: "typing",
    skill: "Listening",
    level: "B1",
    topic: "Accord & orthographe à l'écoute",
    sourceBook: "1jour1actu · Compréhension orale",
    prompt:
      "Complétez le participe passé entendu dans la phrase (accord avec le COD placé avant) :",
    frenchContext:
      "« Les propositions que la mairie a ________ (présenter) hier ont convaincu les habitants. »",
    acceptedAnswers: ["présentées", "presentees"],
    displayAnswer: "présentées",
    explanation:
      "Avec l'auxiliaire « avoir », le participe passé s'accorde avec le COD « les propositions » (féminin pluriel) placé avant le verbe → « présentées ».",
  },
  {
    id: "q-grammar-subjonctif-typing",
    type: "typing",
    skill: "Grammar",
    level: "B1",
    topic: "Subjonctif présent après l'obligation",
    sourceBook: "Grammaire Progressive du Français · Ch. 18",
    prompt:
      "Conjuguez le verbe « faire » au subjonctif présent pour compléter la phrase :",
    frenchContext:
      "« Pour réussir le DELF B2, il faut absolument que tu ________ (faire) preuve de rigueur. »",
    acceptedAnswers: ["fasses"],
    displayAnswer: "fasses",
    explanation:
      "« Il faut que » déclenche le subjonctif. Le verbe « faire » est irrégulier au subjonctif présent : que je fasse, que tu fasses, qu'il fasse.",
  },
  {
    id: "q-grammar-pronoun-mcq",
    type: "mcq",
    skill: "Grammar",
    level: "B1",
    topic: "Pronoms compléments « y » et « en »",
    sourceBook: "Grammaire Progressive du Français · Ch. 12",
    prompt:
      "Choisissez le pronom correct pour éviter la répétition de « de ce projet culturel » :",
    frenchContext:
      "« Tu as entendu parler de ce projet culturel ? — Oui, j'________ ai discuté avec mes collègues. »",
    options: ["en", "y", "lui", "le"],
    acceptedAnswers: ["en"],
    displayAnswer: "en",
    explanation:
      "Le verbe « discuter de quelque chose » introduit son complément par « de », on le remplace donc par le pronom « en » (« j'en ai discuté »).",
  },
  {
    id: "q-grammar-hypothese-mcq",
    type: "mcq",
    skill: "Grammar",
    level: "B2",
    topic: "L'hypothèse sur le présent / futur (Si + imparfait)",
    sourceBook: "Édito B1 · Unité 4",
    prompt: "Complétez cette hypothèse avec la concordance des temps exacte :",
    frenchContext:
      "« Si les villes ________ davantage d'espaces verts, la qualité de l'air s'améliorerait nettement. »",
    options: ["aménageaient", "aménageront", "aménageraient", "aient aménagé"],
    acceptedAnswers: ["aménageaient"],
    displayAnswer: "aménageaient",
    explanation:
      "Dans une hypothèse irréelle ou potentielle, la structure est toujours : Si + imparfait → conditionnel présent (« s'améliorerait »). On n'emploie jamais le conditionnel juste après « si ».",
  },
  {
    id: "q-vocab-nuance-mcq",
    type: "mcq",
    skill: "Vocabulary",
    level: "B2",
    topic: "Registre soutenu & précision lexicale",
    sourceBook: "Vocabulaire Progressif du Français · Ch. 11",
    prompt:
      "Quel verbe de niveau B2 remplace le plus précisément « rendre plus grave » dans un article de presse ?",
    frenchContext:
      "« La sécheresse prolongée risque d'________ les tensions autour de l'accès à l'eau. »",
    options: ["exacerber", "épanouir", "atténuer", "dissiper"],
    acceptedAnswers: ["exacerber"],
    displayAnswer: "exacerber",
    explanation:
      "« Exacerber » signifie intensifier ou rendre plus aigu un problème ou une tension. « Atténuer » et « dissiper » expriment l'idée inverse.",
  },
  {
    id: "q-vocab-collocation-typing",
    type: "typing",
    skill: "Vocabulary",
    level: "B1",
    topic: "Locutions verbales essentielles",
    sourceBook: "Vocabulaire Progressif du Français · Intermédiaire",
    prompt:
      "Complétez l'expression idiomatique signifiant « to take into account » (tapez un seul mot) :",
    frenchContext:
      "« Il est essentiel de ________ en compte l'avis des citoyens avant de voter la loi. »",
    acceptedAnswers: ["prendre"],
    displayAnswer: "prendre",
    explanation:
      "« Prendre en compte » (to take into account) est une collocation incontournable à l'oral comme à l'écrit pour le DELF B1/B2.",
  },
  {
    id: "q-speaking-opinion-mcq",
    type: "mcq",
    skill: "Speaking",
    level: "B2",
    topic: "Nuancer sa prise de position face au jury",
    sourceBook: "ABC DELF B2 · Production orale",
    prompt:
      "Pour concéder un point au jury avant de présenter votre contre-argument, quelle formule est la plus naturelle au niveau B2 ?",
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
      "Le duo « Certes... toutefois / néanmoins... » démontre immédiatement une maîtrise B2 de la concession et de l'interaction diplomatique.",
  },
  {
    id: "q-reading-inference-mcq",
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
      "L'expression « relever d'une douce utopie » traduit une ironie polie : l'auteur estime la proposition idéaliste et économiquement irréaliste.",
  },
  {
    id: "q-writing-subjonctif-typing",
    type: "typing",
    skill: "Writing",
    level: "B1",
    topic: "Exprimer le but (pour que + subjonctif)",
    sourceBook: "ABC DELF B1 · Grammaire en contexte",
    prompt:
      "Conjuguez le verbe « pouvoir » au subjonctif présent dans cette phrase de lettre formelle :",
    frenchContext:
      "« Nous organisons des ateliers gratuits afin que chacun ________ (pouvoir) participer. »",
    acceptedAnswers: ["puisse"],
    displayAnswer: "puisse",
    explanation:
      "« Afin que » (comme « pour que ») demande le subjonctif. « Pouvoir » donne : que je puisse, que tu puisses, qu'il/elle/chacun puisse.",
  },
];

function stripDiacritics(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function normalizeAnswer(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[«»"'.,!?;:]/g, "")
    .replace(/\s+/g, " ");
}

export function selectAdaptivePracticeSet(params: {
  weakAreas: Skill[];
  focusSkill?: Skill | "all";
  limit?: number;
}): PracticeQuestion[] {
  const limit = params.limit ?? 6;
  const weakSet = new Set(params.weakAreas);

  let pool = [...PRACTICE_QUESTION_BANK];
  if (params.focusSkill && params.focusSkill !== "all") {
    const filtered = pool.filter((q) => q.skill === params.focusSkill);
    if (filtered.length > 0) {
      pool = filtered;
    }
  }

  // Sort weak-area questions first, alternating MCQ and Typing for varied cognitive load
  const weakQuestions = pool.filter((q) => weakSet.has(q.skill));
  const otherQuestions = pool.filter((q) => !weakSet.has(q.skill));
  const prioritized = [...weakQuestions, ...otherQuestions];

  const mcqs = prioritized.filter((q) => q.type === "mcq");
  const typings = prioritized.filter((q) => q.type === "typing");

  const interleaved: PracticeQuestion[] = [];
  let mIdx = 0;
  let tIdx = 0;
  while (interleaved.length < Math.min(limit, prioritized.length)) {
    if (mIdx < mcqs.length) {
      interleaved.push(mcqs[mIdx++]);
    }
    if (interleaved.length < limit && tIdx < typings.length) {
      interleaved.push(typings[tIdx++]);
    }
    if (mIdx >= mcqs.length && tIdx >= typings.length) break;
  }

  return interleaved;
}

export function gradePracticeAnswer(
  question: PracticeQuestion,
  rawAnswer: string
): Omit<PracticeGradeResult, "unlockedMilestones"> {
  const cleanedUser = normalizeAnswer(rawAnswer);
  const strippedUser = stripDiacritics(cleanedUser);

  let exactMatch = false;
  let accentForgivenMatch = false;

  for (const accepted of question.acceptedAnswers) {
    const cleanedAccepted = normalizeAnswer(accepted);
    if (cleanedUser === cleanedAccepted) {
      exactMatch = true;
      break;
    }
    if (
      question.type === "typing" &&
      strippedUser.length > 0 &&
      strippedUser === stripDiacritics(cleanedAccepted)
    ) {
      accentForgivenMatch = true;
    }
  }

  const correct = exactMatch || accentForgivenMatch;

  return {
    questionId: question.id,
    correct,
    accentNote:
      !exactMatch && accentForgivenMatch
        ? `Accepted! Mind the French accent mark: "${question.displayAnswer}".`
        : undefined,
    userAnswer: rawAnswer.trim(),
    expectedAnswer: question.displayAnswer,
    explanation: question.explanation,
    scorePercent: exactMatch ? 100 : accentForgivenMatch ? 90 : 0,
  };
}
