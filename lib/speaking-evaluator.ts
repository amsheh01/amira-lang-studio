import type {
  CefrLevel,
  PhrasingUpgrade,
  SpeakingCriterionScore,
  SpeakingEvaluation,
  SpeakingPrompt,
} from "./types";

export const SPEAKING_PROMPTS: SpeakingPrompt[] = [
  {
    id: "delf-a2-daily-routine",
    level: "A2",
    category: "DELF A2 · Monologue suivi",
    title: "Votre journée idéale pour apprendre le français",
    promptFr:
      "Décrivez votre routine quotidienne et expliquez comment vous organisez votre temps pour pratiquer le français. Parlez des activités que vous préférez.",
    promptEn:
      "Describe your daily routine and explain how you organize your time to practice French, highlighting your favorite activities.",
    targetExpressions: ["D'abord", "Ensuite", "Parce que", "J'aime beaucoup"],
  },
  {
    id: "delf-b1-remote-work",
    level: "B1",
    category: "DELF B1 · Expression d'un point de vue",
    title: "Le télétravail change-t-il notre rapport au temps ?",
    promptFr:
      "Selon vous, le travail à distance améliore-t-il vraiment l'équilibre entre vie professionnelle et vie personnelle ? Donnez votre avis en l'illustrant d'exemples précis.",
    promptEn:
      "Does remote work genuinely improve work-life balance? Present your viewpoint with concrete examples.",
    targetExpressions: ["À mon avis", "D'une part... d'autre part", "Cependant", "Il faut que"],
  },
  {
    id: "delf-b2-urban-ecology",
    level: "B2",
    category: "DELF B2 · Monologue suivi & Défense d'opinion",
    title: "Faut-il rendre les centres-villes entièrement piétons ?",
    promptFr:
      "De nombreuses métropoles envisagent d'interdire les voitures dans les centres historiques. Présentez les enjeux économiques et écologiques, puis défendez une position nuancée.",
    promptEn:
      "Many cities plan to ban cars in historic centers. Weigh economic and ecological stakes and defend a nuanced stance.",
    targetExpressions: [
      "Certes... néanmoins",
      "Il convient de souligner que",
      "Bien que + subjonctif",
      "En définitive",
    ],
  },
  {
    id: "delf-b2-ai-culture",
    level: "B2",
    category: "DELF B2 · Société & Culture",
    title: "Les réseaux sociaux appauvrissent-ils la lecture longue ?",
    promptFr:
      "Face aux formats vidéo ultra-courts, pensez-vous que la lecture de livres et de presse de fond soit menacée ? Argumentez et proposez des pistes concrètes.",
    promptEn:
      "With ultra-short video feeds, is deep reading of books and journalism threatened? Argue your case and propose solutions.",
    targetExpressions: [
      "Force est de constater que",
      "Toutefois",
      "Quoique / Bien que",
      "À long terme",
    ],
  },
];

const DISCOURSE_CONNECTORS = [
  "cependant",
  "néanmoins",
  "neanmoins",
  "toutefois",
  "pourtant",
  "d'une part",
  "d'autre part",
  "en revanche",
  "par ailleurs",
  "en effet",
  "certes",
  "enfin",
  "en conclusion",
  "en définitive",
  "ainsi",
  "donc",
  "par conséquent",
  "de plus",
  "premièrement",
  "deuxièmement",
  "à mon avis",
  "selon moi",
];

const ADVANCED_GRAMMAR_MARKERS = [
  "bien que",
  "quoique",
  "pour que",
  "afin que",
  "il faut que",
  "il faudrait",
  "je pense que",
  "je ne pense pas que",
  "soit",
  "fasse",
  "puisse",
  "devrait",
  "pourrait",
  "serait",
  "aurait",
  "dont",
  "lequel",
  "laquelle",
  "lesquels",
  "auquel",
  "en +",
];

const B2_VOCAB_MARKERS = [
  "enjeu",
  "enjeux",
  "nuancer",
  "équilibre",
  "equilibre",
  "pertinent",
  "conséquence",
  "consequence",
  "durable",
  "quotidien",
  "isolement",
  "flexibilité",
  "flexibilite",
  "citoyen",
  "mobilité",
  "mobilite",
  "accessibilité",
  "accessibilite",
  "menacé",
  "menace",
  "concentration",
  "approfondir",
  "davantage",
  "notamment",
  "essentiel",
  "convient",
];

const FILLER_WORDS = ["euh", "ben", "bah", "genre", "truc", "machin", "voilà voilà"];

function bandForScore(score: number): string {
  if (score >= 21) return "B2+ Maîtrise";
  if (score >= 17) return "B2 Solide";
  if (score >= 13) return "B1 Indépendant";
  return "A2 → B1 En cours";
}

function buildPhrasingUpgrades(lowerText: string): PhrasingUpgrade[] {
  const upgrades: PhrasingUpgrade[] = [];

  if (/\bje pense que\b/.test(lowerText) || /\bje crois que\b/.test(lowerText)) {
    upgrades.push({
      original: "Je pense que / Je crois que...",
      upgraded: "Il me semble que... / Je suis convaincu(e) que...",
      rationale: "Vary opinion stems to sound more deliberate and B2-calibrated.",
    });
  }

  if (/\bmais\b/.test(lowerText)) {
    upgrades.push({
      original: "...mais...",
      upgraded: "... ; cependant, ... / Certes..., néanmoins...",
      rationale: "Replaces basic A2 contrast with structured DELF B1/B2 concession.",
    });
  }

  if (/\bbeaucoup de\b/.test(lowerText) || /\btrès bien\b/.test(lowerText) || /\bbon\b/.test(lowerText)) {
    upgrades.push({
      original: "beaucoup de / très bien / bon",
      upgraded: "de nombreux / particulièrement bénéfique / pertinent",
      rationale: "Elevates lexical precision across the DELF Vocabulary rubric.",
    });
  }

  if (/\bparce que\b/.test(lowerText)) {
    upgrades.push({
      original: "parce que...",
      upgraded: "étant donné que... / dans la mesure où...",
      rationale: "Introduces nuanced cause-and-effect typical of B2 argumentation.",
    });
  }

  if (upgrades.length < 2) {
    upgrades.push({
      original: "Direct single-clause statement",
      upgraded:
        "Bien que cette évolution présente des atouts indéniables, il convient d'en mesurer les limites.",
      rationale:
        "Combines subjunctive concession (« bien que ») with formal framing (« il convient de »).",
    });
  }

  if (upgrades.length < 3) {
    upgrades.push({
      original: "Simple conclusion",
      upgraded:
        "En définitive, trouver un équilibre réaliste demeure l'enjeu prioritaire.",
      rationale: "Gives your oral monologue a clear, decisive closing cadence.",
    });
  }

  return upgrades.slice(0, 3);
}

/**
 * Evaluates a French spoken or typed response against the 4 DELF B1/B2
 * oral production criteria: Fluency, Grammar, Vocabulary, Delivery.
 */
export function evaluateSpeakingResponse(params: {
  promptId: string;
  transcript: string;
  inputMode?: "mic" | "text";
}): Omit<SpeakingEvaluation, "sessionLogged" | "unlockedMilestones"> {
  const prompt =
    SPEAKING_PROMPTS.find((p) => p.id === params.promptId) ?? SPEAKING_PROMPTS[0];

  const text = params.transcript.trim();
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const avgSentenceLen =
    sentences.length > 0 ? wordCount / sentences.length : wordCount;

  const uniqueWords = new Set(
    words.map((w) => w.toLowerCase().replace(/[^a-zàâäéèêëîïôöùûüçœ-]/gi, ""))
  );
  const lexicalDiversity = wordCount > 0 ? uniqueWords.size / wordCount : 0;

  const connectorHits = DISCOURSE_CONNECTORS.filter((c) => lower.includes(c));
  const grammarHits = ADVANCED_GRAMMAR_MARKERS.filter((m) => lower.includes(m));
  const vocabHits = B2_VOCAB_MARKERS.filter((v) => lower.includes(v));
  const fillerHits = FILLER_WORDS.filter((f) =>
    new RegExp(`\\b${f}\\b`, "i").test(lower)
  );
  const frenchAccentCount = (text.match(/[éèêëàâîïôùûüçœ]/gi) ?? []).length;

  // 1. Fluency (/25): length, flow, connectors, low filler density
  let fluency = 10;
  if (wordCount >= 25) fluency += 4;
  if (wordCount >= 55) fluency += 4;
  if (wordCount >= 90) fluency += 2;
  fluency += Math.min(5, connectorHits.length * 2);
  fluency -= Math.min(4, fillerHits.length * 2);
  fluency = Math.max(6, Math.min(24, fluency));

  // 2. Grammar (/25): complex clauses, subjunctive/conditional, sentence variety
  let grammar = 11;
  grammar += Math.min(7, grammarHits.length * 2.5);
  if (sentences.length >= 3) grammar += 2;
  if (avgSentenceLen >= 10 && avgSentenceLen <= 28) grammar += 2;
  if (frenchAccentCount >= 3) grammar += 1;
  grammar = Math.max(6, Math.min(24, Math.round(grammar)));

  // 3. Vocabulary (/25): lexical diversity + B1/B2 topic lexis
  let vocabulary = 11;
  if (lexicalDiversity >= 0.62) vocabulary += 4;
  else if (lexicalDiversity >= 0.5) vocabulary += 2;
  vocabulary += Math.min(7, vocabHits.length * 2);
  if (wordCount >= 40) vocabulary += 2;
  vocabulary = Math.max(6, Math.min(24, Math.round(vocabulary)));

  // 4. Delivery (/25): clarity, pacing, structure (intro -> development -> close)
  let delivery = 12;
  if (sentences.length >= 2) delivery += 3;
  if (connectorHits.length >= 2) delivery += 4;
  if (fillerHits.length === 0) delivery += 3;
  if (wordCount >= 45) delivery += 2;
  delivery = Math.max(7, Math.min(24, Math.round(delivery)));

  const overallScore = Math.round((fluency + grammar + vocabulary + delivery) / 4);

  const levelEstimate: CefrLevel =
    overallScore >= 18 ? "B2" : overallScore >= 13 ? "B1" : "A2";

  const criteria: SpeakingCriterionScore[] = [
    {
      name: "Fluency",
      frenchName: "Aisance & Continuité",
      score: fluency,
      band: bandForScore(fluency),
      feedback:
        connectorHits.length >= 2
          ? `Good discourse flow using ${connectorHits.slice(0, 3).join(", ")}.`
          : "Add 2–3 structured signposts (D'une part, Cependant, En définitive) to keep your argument fluid.",
    },
    {
      name: "Grammar",
      frenchName: "Maîtrise morphosyntaxique",
      score: grammar,
      band: bandForScore(grammar),
      feedback:
        grammarHits.length >= 2
          ? "Strong complex structures detected (subordinate clauses / mood variety)."
          : "Incorporate at least one subjunctive trigger (« bien que », « il faut que ») or conditional (« il faudrait ») to reach B2.",
    },
    {
      name: "Vocabulary",
      frenchName: "Étendue & Précision lexicale",
      score: vocabulary,
      band: bandForScore(vocabulary),
      feedback:
        vocabHits.length >= 2
          ? `Precise thematic vocabulary (${vocabHits.slice(0, 3).join(", ")}).`
          : "Replace generic verbs/adjectives with sharper B2 terms like « enjeu », « nuancer », or « davantage ».",
    },
    {
      name: "Delivery",
      frenchName: "Prononciation & Structuration",
      score: delivery,
      band: bandForScore(delivery),
      feedback:
        params.inputMode === "mic"
          ? "Captured smoothly via live French voice recognition — maintain calm pauses after logical connectors."
          : "Clear written-oral phrasing; practice reading your upgraded version aloud focusing on liaisons and final intonation.",
    },
  ];

  const strengths: string[] = [];
  if (wordCount >= 45) {
    strengths.push(
      `Sustained development (${wordCount} words across ${sentences.length} sentences).`
    );
  }
  if (connectorHits.length > 0) {
    strengths.push(
      `Effective use of French connectors: ${connectorHits.slice(0, 3).join(", ")}.`
    );
  }
  if (grammarHits.length > 0) {
    strengths.push("Demonstrates multi-clause syntax beyond simple A2 sentences.");
  }
  if (strengths.length === 0) {
    strengths.push("Clear communicative intent aligned with the DELF prompt.");
  }

  const improvements: string[] = [];
  if (wordCount < 50) {
    improvements.push(
      "Aim for 65–110 words per response (roughly 45–60 seconds spoken) with one concrete example."
    );
  }
  if (connectorHits.length < 2) {
    improvements.push(
      "Frame your response in three beats: « D'une part... », « Toutefois... », and « En définitive... »."
    );
  }
  if (grammarHits.length < 2) {
    improvements.push(
      "Weave in one subjunctive clause (« bien que ce soit... ») or polite conditional (« il conviendrait de... »)."
    );
  }

  const modelSnippets: Record<string, string> = {
    "delf-b1-remote-work":
      "À mon avis, le télétravail constitue une avancée notable, car il évite des trajets épuisants et offre une meilleure flexibilité. Cependant, bien qu'il facilite l'organisation quotidienne, il risque d'effacer la frontière entre vie privée et obligations professionnelles. En définitive, un modèle hybride me semble le plus équilibré.",
    "delf-b2-urban-ecology":
      "Certes, la piétonnisation intégrale des centres-villes inquiète certains commerçants quant à l'accessibilité. Néanmoins, force est de constater que la réduction du trafic améliore durablement la qualité de l'air et dynamise la vie locale, à condition que les transports en commun soient renforcés en amont.",
    "delf-b2-ai-culture":
      "Il est vrai que les formats courts captent aisément notre attention ; toutefois, je ne pense pas qu'ils condamnent la lecture approfondie. Bien que nos habitudes évoluent, les livres offrent un recul critique irremplaçable qu'il convient de cultiver dès l'école.",
  };

  return {
    promptId: prompt.id,
    levelEstimate,
    overallScore,
    wordCount,
    criteria,
    strengths,
    improvements,
    phrasingUpgrades: buildPhrasingUpgrades(lower),
    modelResponseSnippet:
      modelSnippets[prompt.id] ?? modelSnippets["delf-b1-remote-work"],
  };
}
