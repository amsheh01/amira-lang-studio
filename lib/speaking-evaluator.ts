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
    category: "DELF A2 · Conversation & Quotidien",
    title: "Votre journée idéale & routine en français",
    promptFr:
      "Bonjour ! Raconte-moi un peu ta journée habituelle : qu'est-ce que tu aimes faire le matin et comment tu pratiques le français ?",
    promptEn:
      "Chat naturally about your daily routine, favorite morning habits, and how you practice French.",
    targetExpressions: ["D'abord", "Ensuite", "Parce que", "J'aime beaucoup"],
  },
  {
    id: "delf-a2-cafe-weekend",
    level: "A2",
    category: "DELF A2 · Jeu de rôle (Week-end)",
    title: "Organiser une sortie du week-end avec un(e) ami(e)",
    promptFr:
      "Salut ! On a tout le samedi libre cette semaine. Qu'est-ce que tu as envie de faire ? Un café, un musée ou une balade ?",
    promptEn:
      "Plan a weekend outing with a French-speaking friend, reacting naturally and suggesting ideas.",
    targetExpressions: ["Ça te dirait de...", "Je préfère", "On pourrait", "À quelle heure"],
  },
  {
    id: "delf-b1-remote-work",
    level: "B1",
    category: "DELF B1 · Discussion & Point de vue",
    title: "Le télétravail change-t-il notre rapport au temps ?",
    promptFr:
      "Bonjour ! Aujourd'hui on discute du télétravail. Selon toi, est-ce que travailler à distance améliore vraiment l'équilibre entre vie pro et vie perso ?",
    promptEn:
      "Discuss remote work with your AI tutor, defend your opinion with examples, and respond to follow-up questions.",
    targetExpressions: ["À mon avis", "D'une part... d'autre part", "Cependant", "Il faut que"],
  },
  {
    id: "delf-b2-urban-ecology",
    level: "B2",
    category: "DELF B2 · Débat & Défense d'opinion",
    title: "Faut-il rendre les centres-villes entièrement piétons ?",
    promptFr:
      "Bonjour ! De nombreuses villes veulent interdire les voitures dans les centres historiques. Quelle est votre position nuancée face aux enjeux économiques et écologiques ?",
    promptEn:
      "Debate pedestrian city centers with your AI examiner, handling counter-arguments fluently.",
    targetExpressions: [
      "Certes... néanmoins",
      "Il convient de souligner que",
      "Bien que + subjonctif",
      "En définitive",
    ],
  },
];

export interface ConversationTurn {
  role: "tutor" | "user";
  text: string;
}

export interface TurnCoachingFeedback {
  tutorReplyFr: string;
  tutorReplyEn: string;
  naturalnessScore: number; // 0-100
  accentScore: number; // 0-100
  structureScore: number; // 0-100
  accentTip: string;
  naturalRewrite: string;
  structureTip: string;
  usedLiveAudioAI: boolean;
}

export interface RichSpeakingReport extends SpeakingEvaluation {
  accentScore: number; // /25
  naturalnessScore: number; // /25
  accentCoachNotes: string[];
  naturalnessSummary: string;
  usedLiveAudioAI: boolean;
}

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
  "d'abord",
  "ensuite",
  "puis",
  "parce que",
  "car",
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
  "voudrais",
  "dont",
  "lequel",
  "laquelle",
  "j'ai ",
  "était",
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
  "concentration",
  "davantage",
  "notamment",
  "essentiel",
  "convient",
];

const FILLER_WORDS = ["euh", "ben", "bah", "genre", "truc", "um", "uh", "like"];

function bandForScore(score: number): string {
  if (score >= 21) return "B2+ Naturel";
  if (score >= 17) return "B2 Solide";
  if (score >= 13) return "B1 Indépendant";
  return "A2 En consolidation";
}

/**
 * Generates specific French pronunciation / accent coaching cues based on
 * the sounds present in what the learner just said + speech recognition confidence.
 */
function buildAccentCoaching(
  text: string,
  speechConfidence?: number | null
): { score100: number; tip: string; notes: string[] } {
  const lower = text.toLowerCase();
  const notes: string[] = [];

  if (/(an|en|on|in|un|ain|ein)\b|[aeiou][nm][^aeiou]/i.test(lower)) {
    notes.push(
      "Voyelles nasales (an/en, on, in) : gardez l'air dans le nez sans prononcer le « n » final (ex. « temps », « bien », « bon »)."
    );
  }
  if (/(les |des |nous |vous |très |plus |un |en )[aeiouéèêh]/i.test(lower)) {
    notes.push(
      "Liaisons naturelles : liez doucement la consonne finale devant une voyelle (ex. « très‿intéressant », « nous‿avons », « un‿ami »)."
    );
  }
  if (/r/i.test(lower)) {
    notes.push(
      "« R » français (uvulaire) : adoucissez le « r » à l'arrière de la gorge plutôt que de le rouler devant."
    );
  }
  if (/[eéèê]/.test(lower)) {
    notes.push(
      "Distinction é / è : fermez bien « é » (parlé, café) et ouvrez « è / ê » (très, frère, être)."
    );
  }

  let base = 74;
  if (typeof speechConfidence === "number" && Number.isFinite(speechConfidence)) {
    // Web Speech API confidence (0..1) reflects how clearly fr-FR ASR recognized the speaker's pronunciation
    base = Math.round(52 + Math.max(0, Math.min(1, speechConfidence)) * 42);
  } else if (text.split(/\s+/).length >= 18) {
    base = 78;
  }

  const score100 = Math.max(48, Math.min(96, base));
  const tip =
    typeof speechConfidence === "number" && speechConfidence < 0.72
      ? `Speech clarity was ${Math.round(speechConfidence * 100)}% — slow slightly on word endings and watch nasal vowels (on/an/in).`
      : notes[0] ??
        "Keep even syllable rhythm (French stresses the final syllable of each phrase group gently).";

  return { score100, tip, notes: notes.slice(0, 3) };
}

function buildNaturalRewrite(text: string): {
  rewritten: string;
  structureTip: string;
  naturalness100: number;
} {
  const cleaned = text.trim();
  const lower = cleaned.toLowerCase();

  let naturalness = 72;
  if (DISCOURSE_CONNECTORS.some((c) => lower.includes(c))) naturalness += 10;
  if (ADVANCED_GRAMMAR_MARKERS.some((g) => lower.includes(g))) naturalness += 8;
  if (cleaned.split(/\s+/).length >= 15) naturalness += 5;
  if (FILLER_WORDS.some((f) => new RegExp(`\\b${f}\\b`, "i").test(lower))) {
    naturalness -= 8;
  }

  let rewritten = cleaned;
  let structureTip =
    "Natural flow! Connect your next idea with « D'ailleurs », « En fait », or « Du coup » (spoken) / « Cependant » (DELF).";

  if (/\bje suis d'accord mais\b/i.test(lower) || /\bmais\b/i.test(lower)) {
    rewritten = cleaned.replace(
      /\bmais\b/i,
      ", même si en même temps"
    );
    structureTip =
      "In natural spoken French, softening « mais » with « par contre », « même si », or « cependant » sounds much smoother.";
  } else if (/\bje pense que\b/i.test(lower)) {
    rewritten = cleaned.replace(/\bje pense que\b/i, "À mon avis, il me semble que");
    structureTip =
      "Great opinion frame! Varying « je pense que » with « à mon avis » or « je trouve que » makes your French feel more native.";
  } else if (/\btrès bien\b/i.test(lower) || /\bbeaucoup\b/i.test(lower)) {
    rewritten = cleaned
      .replace(/\btrès bien\b/i, "vraiment agréable")
      .replace(/\bbeaucoup\b/i, "énormément");
    structureTip =
      "Swap generic A2 intensifiers (« très bien », « beaucoup ») for sharper spoken expressions like « vraiment agréable » or « ça vaut vraiment le coup ».";
  } else if (cleaned.split(/\s+/).length < 12) {
    rewritten = `${cleaned.replace(/[.!?]*$/, "")}, parce que cela m'aide vraiment au quotidien.`;
    structureTip =
      "Try extending short answers with « parce que... » or « par exemple... » to keep natural conversational momentum.";
  }

  return {
    rewritten,
    structureTip,
    naturalness100: Math.max(50, Math.min(96, naturalness)),
  };
}

function buildTutorFollowUp(params: {
  prompt: SpeakingPrompt;
  userText: string;
  turnCount: number;
}): { fr: string; en: string } {
  const lower = params.userText.toLowerCase();

  if (params.prompt.level === "A2") {
    if (params.turnCount <= 1) {
      return {
        fr: "C'est super clair ! Et est-ce qu'il y a un moment de la journée où tu trouves ça plus difficile, ou une activité que tu préfères particulièrement ?",
        en: "That's super clear! Is there a part of the day you find harder, or an activity you especially enjoy?",
      };
    }
    if (params.turnCount === 2) {
      return {
        fr: "J'aime beaucoup cette idée ! Si un ami francophone voulait essayer la même chose avec toi ce week-end, qu'est-ce que tu lui proposerais ?",
        en: "I love that idea! If a French-speaking friend wanted to join you this weekend, what would you suggest?",
      };
    }
    return {
      fr: "Bravo, tu t'exprimes avec beaucoup de naturel ! Tu peux continuer à développer ou cliquer sur « Terminer & Évaluer » pour ton bilan complet.",
      en: "Well done, you're expressing yourself very naturally! You can keep chatting or click Finish & Evaluate for your full report.",
    };
  }

  if (lower.includes("télétravail") || params.prompt.id === "delf-b1-remote-work") {
    if (params.turnCount <= 1) {
      return {
        fr: "Intéressant ! Tu soulignes un bon point. Mais que réponds-tu aux personnes qui disent que le télétravail réduit l'esprit d'équipe au bureau ?",
        en: "Interesting point! How would you respond to people who say remote work weakens team spirit at the office?",
      };
    }
    return {
      fr: "C'est une nuance très pertinente. En conclusion, quel compromis idéal proposerais-tu à une entreprise aujourd'hui ?",
      en: "Very thoughtful nuance. To wrap up, what ideal compromise would you recommend to a company today?",
    };
  }

  if (params.turnCount <= 1) {
    return {
      fr: "Je vois tout à fait ton raisonnement. Peux-tu me donner un exemple concret pour illustrer ton point de vue ?",
      en: "I see your reasoning clearly. Could you give me a concrete example to illustrate your viewpoint?",
    };
  }
  return {
    fr: "Très bien argumenté ! Quelle serait, selon toi, la limite principale de cette approche, et comment pourrais-tu la nuancer ?",
    en: "Well argued! What would you say is the main limitation of this approach, and how would you qualify it?",
  };
}

/**
 * Optional Gemini Multimodal Audio + Conversational Tutor call when GEMINI_API_KEY
 * is configured. Directly listens to the user's real recorded audio clip for true
 * accent/pronunciation evaluation!
 */
export async function runConversationalTutorTurn(params: {
  promptId: string;
  history: ConversationTurn[];
  userTranscript: string;
  audioBase64?: string | null;
  audioMimeType?: string | null;
  speechConfidence?: number | null;
}): Promise<TurnCoachingFeedback> {
  const prompt =
    SPEAKING_PROMPTS.find((p) => p.id === params.promptId) ?? SPEAKING_PROMPTS[0];
  const userTurnCount =
    params.history.filter((h) => h.role === "user").length + 1;

  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (geminiKey) {
    try {
      const historyText = params.history
        .map((h) => `${h.role === "tutor" ? "Tutor" : "Learner"}: ${h.text}`)
        .join("\n");

      const systemInstruction = `You are Amira's warm, native Parisian French speaking tutor preparing her for DELF ${prompt.level}.
Topic: ${prompt.title}.
Conversation so far:
${historyText || "(First turn)"}

Learner's latest spoken turn (transcript): "${params.userTranscript}"
${params.audioBase64 ? "An actual audio recording of the learner's French speech is attached — listen carefully to their ACCENT, French vowel/nasal pronunciation, liaisons, rhythm, and naturalness." : ""}

Respond ONLY with valid JSON matching this exact schema:
{
  "tutorReplyFr": "Natural, engaging 2-sentence reply in French reacting to what they said and asking one follow-up question appropriate for CEFR ${prompt.level}",
  "tutorReplyEn": "Short English translation of tutorReplyFr",
  "naturalnessScore": 0-100,
  "accentScore": 0-100,
  "structureScore": 0-100,
  "accentTip": "1 concise specific pronunciation/accent note (nasal vowels, liaisons, r, intonation)",
  "naturalRewrite": "How a native French speaker would naturally say what the learner just said",
  "structureTip": "1 concise grammar/sentence structure tip"
}`;

      const parts: Array<Record<string, unknown>> = [{ text: systemInstruction }];
      if (params.audioBase64) {
        parts.push({
          inlineData: {
            mimeType: params.audioMimeType || "audio/webm",
            data: params.audioBase64,
          },
        });
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.5,
            },
          }),
        }
      );

      if (response.ok) {
        const json = (await response.json()) as {
          candidates?: Array<{
            content?: { parts?: Array<{ text?: string }> };
          }>;
        };
        const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText) as Partial<TurnCoachingFeedback>;
          if (parsed.tutorReplyFr) {
            return {
              tutorReplyFr: parsed.tutorReplyFr,
              tutorReplyEn: parsed.tutorReplyEn ?? "",
              naturalnessScore: Math.max(0, Math.min(100, Number(parsed.naturalnessScore) || 78)),
              accentScore: Math.max(0, Math.min(100, Number(parsed.accentScore) || 76)),
              structureScore: Math.max(0, Math.min(100, Number(parsed.structureScore) || 78)),
              accentTip: parsed.accentTip || "Smooth pacing — keep nasal vowels crisp.",
              naturalRewrite: parsed.naturalRewrite || params.userTranscript,
              structureTip: parsed.structureTip || "Clear sentence structure.",
              usedLiveAudioAI: Boolean(params.audioBase64),
            };
          }
        }
      }
    } catch (err) {
      console.warn("[speaking] Gemini audio fallback triggered:", err);
    }
  }

  // Built-in intelligent conversational French coach fallback (always works!)
  const accent = buildAccentCoaching(params.userTranscript, params.speechConfidence);
  const natural = buildNaturalRewrite(params.userTranscript);
  const followUp = buildTutorFollowUp({
    prompt,
    userText: params.userTranscript,
    turnCount: userTurnCount,
  });

  const lower = params.userTranscript.toLowerCase();
  let structureScore = 70;
  if (params.userTranscript.split(/\s+/).length >= 14) structureScore += 8;
  if (DISCOURSE_CONNECTORS.some((c) => lower.includes(c))) structureScore += 10;
  if (ADVANCED_GRAMMAR_MARKERS.some((g) => lower.includes(g))) structureScore += 8;
  structureScore = Math.max(50, Math.min(96, structureScore));

  return {
    tutorReplyFr: followUp.fr,
    tutorReplyEn: followUp.en,
    naturalnessScore: natural.naturalness100,
    accentScore: accent.score100,
    structureScore,
    accentTip: accent.tip,
    naturalRewrite: natural.rewritten,
    structureTip: natural.structureTip,
    usedLiveAudioAI: false,
  };
}

function buildPhrasingUpgrades(lowerText: string): PhrasingUpgrade[] {
  const upgrades: PhrasingUpgrade[] = [];

  if (/\bje pense que\b/.test(lowerText) || /\bje crois que\b/.test(lowerText)) {
    upgrades.push({
      original: "Je pense que / Je crois que...",
      upgraded: "À mon avis... / Je trouve vraiment que...",
      rationale: "Sounds more natural and varied in live French conversation.",
    });
  }

  if (/\bmais\b/.test(lowerText)) {
    upgrades.push({
      original: "...mais...",
      upgraded: "... ; par contre, ... / ... ; cependant, ...",
      rationale: "« Par contre » (spoken) and « cependant » (DELF) flow more naturally.",
    });
  }

  if (/\bbeaucoup de\b/.test(lowerText) || /\btrès bien\b/.test(lowerText) || /\bbon\b/.test(lowerText)) {
    upgrades.push({
      original: "beaucoup de / très bien / bon",
      upgraded: "énormément de / vraiment enrichissant / pertinent",
      rationale: "Upgrades everyday phrasing toward natural B1/B2 French.",
    });
  }

  if (/\bparce que\b/.test(lowerText)) {
    upgrades.push({
      original: "parce que...",
      upgraded: "puisque... / comme... / dans la mesure où...",
      rationale: "Avoids repeating « parce que » across multi-turn speech.",
    });
  }

  if (upgrades.length < 2) {
    upgrades.push({
      original: "Simple isolated statement",
      upgraded:
        "En fait, ce qui me plaît le plus, c'est de pouvoir pratiquer un peu chaque jour.",
      rationale:
        "Using « En fait » and « ce qui me plaît le plus, c'est... » gives instant native French rhythm.",
    });
  }

  if (upgrades.length < 3) {
    upgrades.push({
      original: "Abrupt ending",
      upgraded:
        "Du coup, pour moi, le plus important c'est de garder un bon équilibre.",
      rationale: "Closes your spoken turn with natural conversational cadence.",
    });
  }

  return upgrades.slice(0, 3);
}

/**
 * Full conversation / monologue evaluation against DELF criteria +
 * Accent/Pronunciation and Naturalness breakdown.
 */
export function evaluateSpeakingResponse(params: {
  promptId: string;
  transcript: string;
  inputMode?: "mic" | "text";
  speechConfidence?: number | null;
  usedLiveAudioAI?: boolean;
}): Omit<RichSpeakingReport, "sessionLogged" | "unlockedMilestones"> {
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

  let fluency = 10;
  if (wordCount >= 25) fluency += 4;
  if (wordCount >= 55) fluency += 4;
  if (wordCount >= 90) fluency += 2;
  fluency += Math.min(5, connectorHits.length * 2);
  fluency -= Math.min(4, fillerHits.length * 2);
  fluency = Math.max(6, Math.min(24, fluency));

  let grammar = 11;
  grammar += Math.min(7, grammarHits.length * 2.5);
  if (sentences.length >= 3) grammar += 2;
  if (avgSentenceLen >= 10 && avgSentenceLen <= 28) grammar += 2;
  if (frenchAccentCount >= 3) grammar += 1;
  grammar = Math.max(6, Math.min(24, Math.round(grammar)));

  let vocabulary = 11;
  if (lexicalDiversity >= 0.62) vocabulary += 4;
  else if (lexicalDiversity >= 0.5) vocabulary += 2;
  vocabulary += Math.min(7, vocabHits.length * 2);
  if (wordCount >= 40) vocabulary += 2;
  vocabulary = Math.max(6, Math.min(24, Math.round(vocabulary)));

  const accentEval = buildAccentCoaching(text, params.speechConfidence);
  const accentScore25 = Math.max(
    7,
    Math.min(24, Math.round((accentEval.score100 / 100) * 25))
  );

  const naturalEval = buildNaturalRewrite(text);
  const naturalnessScore25 = Math.max(
    7,
    Math.min(24, Math.round((naturalEval.naturalness100 / 100) * 25))
  );

  const delivery = Math.round((accentScore25 + naturalnessScore25) / 2);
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
          ? `Smooth conversational pacing using ${connectorHits.slice(0, 3).join(", ")}.`
          : "Link your thoughts with spoken bridges like « En fait », « D'abord », and « Du coup / Cependant ».",
    },
    {
      name: "Grammar",
      frenchName: "Structure & Morphosyntaxe",
      score: grammar,
      band: bandForScore(grammar),
      feedback:
        grammarHits.length >= 2
          ? "Natural multi-clause French structure detected."
          : "Combine shorter sentences with relative clauses (« qui », « que ») or connectors (« parce que », « bien que »).",
    },
    {
      name: "Vocabulary",
      frenchName: "Étendue & Naturel lexical",
      score: vocabulary,
      band: bandForScore(vocabulary),
      feedback:
        vocabHits.length >= 2
          ? `Natural, expressive vocabulary (${vocabHits.slice(0, 3).join(", ")}).`
          : "Swap generic words for natural idiomatic expressions like « ça vaut le coup » or « au quotidien ».",
    },
    {
      name: "Delivery",
      frenchName: "Accent, Prononciation & Intonation",
      score: delivery,
      band: bandForScore(delivery),
      feedback: accentEval.tip,
    },
  ];

  const strengths: string[] = [];
  if (wordCount >= 35) {
    strengths.push(`Sustained spoken expression (${wordCount} words).`);
  }
  if (connectorHits.length > 0) {
    strengths.push(`Natural connectors used: ${connectorHits.slice(0, 3).join(", ")}.`);
  }
  if (strengths.length === 0) {
    strengths.push("Clear communicative intent in French.");
  }

  const improvements: string[] = [];
  if (wordCount < 45) {
    improvements.push("Develop each answer with 2–3 connected sentences and a quick example.");
  }
  if (connectorHits.length < 2) {
    improvements.push("Use spoken transitions (« En fait », « Par contre », « Du coup ») to sound more natural.");
  }

  const modelSnippets: Record<string, string> = {
    "delf-a2-daily-routine":
      "D'abord, j'aime beaucoup commencer ma journée tranquillement avec un café. Ensuite, je pratique le français pendant vingt minutes parce que je suis plus concentrée le matin, et le soir j'écoute souvent un petit podcast en marchant.",
    "delf-a2-cafe-weekend":
      "Ça te dirait qu'on se retrouve samedi vers quinze heures ? On pourrait d'abord visiter la nouvelle exposition au musée, puis aller prendre un thé tranquille dans un petit café du centre.",
    "delf-b1-remote-work":
      "À mon avis, le télétravail est vraiment pratique car il évite des trajets fatigants. Par contre, même si on gagne du temps, il faut quand même voir ses collègues régulièrement pour garder une bonne ambiance d'équipe.",
    "delf-b2-urban-ecology":
      "Certes, la piétonnisation des centres-villes inquiète certains commerçants. Néanmoins, force est de constater qu'elle améliore durablement la qualité de l'air et rend la ville beaucoup plus agréable au quotidien.",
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
      modelSnippets[prompt.id] ?? modelSnippets["delf-a2-daily-routine"],
    accentScore: accentScore25,
    naturalnessScore: naturalnessScore25,
    accentCoachNotes: accentEval.notes,
    naturalnessSummary: naturalEval.structureTip,
    usedLiveAudioAI: Boolean(params.usedLiveAudioAI),
  };
}
