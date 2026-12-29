import type {
  InteractiveWritingLab,
  WritingEvaluationResult,
} from "./interactive-lessons";
import type { CefrLevel } from "./types";

const FRENCH_CONNECTORS = [
  "à mon avis",
  "selon moi",
  "je pense que",
  "je crois que",
  "d'une part",
  "d'autre part",
  "tout d'abord",
  "en premier lieu",
  "ensuite",
  "de plus",
  "en outre",
  "par ailleurs",
  "cependant",
  "toutefois",
  "pourtant",
  "néanmoins",
  "en revanche",
  "malgré",
  "bien que",
  "quoique",
  "parce que",
  "car",
  "puisque",
  "grâce à",
  "à cause de",
  "donc",
  "c'est pourquoi",
  "par conséquent",
  "afin de",
  "afin que",
  "pour que",
  "en conclusion",
  "pour conclure",
  "enfin",
];

const ACCENTED_CHARS = /[éèêëàâäîïôöùûüçœ]/gi;

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.replace(/[^a-zA-ZÀ-ÿ0-9'-]/g, "").length > 0).length;
}

function evaluateLocally(params: {
  text: string;
  level: CefrLevel;
  writingLab: InteractiveWritingLab;
}): WritingEvaluationResult {
  const raw = params.text.trim();
  const lower = raw.toLowerCase();
  const wordCount = countWords(raw);
  const minWords = params.writingLab.minWords;

  // 1. Task & Length compliance (Respect de la consigne)
  const lengthRatio = Math.min(1.15, wordCount / Math.max(1, minWords));
  let taskScore = Math.round(
    Math.min(25, Math.max(4, lengthRatio >= 1 ? 21 + Math.min(4, (wordCount - minWords) / 15) : lengthRatio * 20))
  );
  const paragraphs = raw.split(/\n\s*\n/).filter((p) => p.trim().length > 15).length;
  if (paragraphs >= 2 && wordCount >= minWords * 0.7) {
    taskScore = Math.min(25, taskScore + 2);
  }

  // 2. Coherence & Connectors (Cohérence et cohésion)
  const connectorsUsed = FRENCH_CONNECTORS.filter((c) => lower.includes(c));
  const uniqueConnectors = Array.from(new Set(connectorsUsed));
  const targetConnectors = params.level === "A2" ? 2 : params.level === "B1" ? 4 : 5;
  const coherenceScore = Math.min(
    25,
    Math.max(
      6,
      Math.round(
        10 +
          Math.min(11, (uniqueConnectors.length / targetConnectors) * 11) +
          (paragraphs >= 2 ? 3 : 0) +
          (wordCount >= minWords * 0.8 ? 1 : 0)
      )
    )
  );

  // 3. Target Unit Grammar & Morphosyntax (Compétence grammaticale)
  const matchedPatterns = params.writingLab.targetGrammarPatterns.filter((pat) => {
    try {
      return new RegExp(pat, "i").test(raw);
    } catch {
      return lower.includes(pat.toLowerCase());
    }
  });
  const grammarDetected = matchedPatterns.length > 0;
  const accentMatches = raw.match(ACCENTED_CHARS)?.length ?? 0;
  const hasGoodAccents = wordCount < 20 ? accentMatches >= 2 : accentMatches >= Math.max(4, Math.floor(wordCount * 0.06));
  const hasSentencePunctuation = /[.!?]/.test(raw);

  const grammarScore = Math.min(
    25,
    Math.max(
      6,
      11 +
        (grammarDetected ? 7 : 0) +
        Math.min(3, matchedPatterns.length * 1.5) +
        (hasGoodAccents ? 3 : 1) +
        (hasSentencePunctuation ? 1 : 0)
    )
  );

  // 4. Lexical Range & Orthography (Compétence lexicale)
  const words = lower
    .replace(/[^a-zà-ÿœ'\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3);
  const uniqueWords = new Set(words);
  const lexicalDiversity = words.length > 0 ? uniqueWords.size / words.length : 0;
  const longFrenchWords = words.filter((w) => w.length >= 7).length;

  const lexicalScore = Math.min(
    25,
    Math.max(
      6,
      Math.round(
        10 +
          Math.min(8, lexicalDiversity * 11) +
          Math.min(5, longFrenchWords * 0.5) +
          (hasGoodAccents ? 2 : 0)
      )
    )
  );

  const scoreOutOf25 = Math.round(
    (taskScore + coherenceScore + grammarScore + lexicalScore) / 4
  );
  const scorePercent = Math.round((scoreOutOf25 / 25) * 100);
  const passed = scoreOutOf25 >= 14 && wordCount >= Math.round(minWords * 0.65);

  const cefrEstimate: CefrLevel =
    scoreOutOf25 >= 20 && params.level === "B2"
      ? "B2"
      : scoreOutOf25 >= 16 && (params.level === "B1" || params.level === "B2")
        ? "B1"
        : "A2";

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (wordCount >= minWords) {
    strengths.push(
      `Respect de la longueur : ${wordCount} mots (objectif ≥ ${minWords} mots).`
    );
  } else {
    improvements.push(
      `Développez votre texte jusqu'à au moins ${minWords} mots (actuellement ${wordCount} mots) en ajoutant un exemple concret.`
    );
  }

  if (grammarDetected) {
    strengths.push(
      `Très bon réemploi de la structure cible : ${params.writingLab.targetGrammarLabel}.`
    );
  } else {
    improvements.push(
      `Intégrez explicitement la règle de cette unité (${params.writingLab.targetGrammarLabel}) dans au moins une phrase.`
    );
  }

  if (uniqueConnectors.length >= Math.max(2, targetConnectors - 1)) {
    strengths.push(
      `Articulation logique solide grâce aux connecteurs : ${uniqueConnectors.slice(0, 4).join(", ")}.`
    );
  } else {
    improvements.push(
      `Ajoutez 2 à 3 connecteurs du bandeau (ex. « Cependant », « D'une part… d'autre part », « En conclusion ») pour structurer votre argumentation.`
    );
  }

  if (paragraphs < 2) {
    improvements.push(
      "Structurez votre réponse en 2 ou 3 paragraphes clairs (introduction, développement nuancé, conclusion)."
    );
  } else {
    strengths.push("Mise en page aérée en paragraphes faciles à lire pour un examinateur DELF.");
  }

  if (!hasGoodAccents) {
    improvements.push(
      "Vérifiez les accents français (é, è, ê, à, ç) — utilisez la barre d'accents au-dessus de la zone de saisie."
    );
  }

  return {
    scoreOutOf25,
    scorePercent,
    passed,
    wordCount,
    minWords,
    cefrEstimate,
    engine: "rubric",
    criteria: [
      {
        name: "Task & Length",
        frenchName: "Respect de la consigne",
        score: Math.round(taskScore),
        feedback:
          wordCount >= minWords
            ? `Longueur conforme (${wordCount}/${minWords} mots).`
            : `Texte un peu court (${wordCount}/${minWords} mots) — ajoutez un argument et un exemple.`,
      },
      {
        name: "Coherence & Connectors",
        frenchName: "Cohérence et cohésion",
        score: Math.round(coherenceScore),
        feedback:
          uniqueConnectors.length > 0
            ? `${uniqueConnectors.length} connecteur(s) détecté(s) (${uniqueConnectors.slice(0, 3).join(", ")}).`
            : "Utilisez les connecteurs logiques proposés pour relier vos idées.",
      },
      {
        name: "Unit Grammar",
        frenchName: "Compétence grammaticale",
        score: Math.round(grammarScore),
        feedback: grammarDetected
          ? `Structure cible repérée (${params.writingLab.targetGrammarLabel}).`
          : `Essayez d'utiliser : ${params.writingLab.targetGrammarLabel}.`,
      },
      {
        name: "Vocabulary & Precision",
        frenchName: "Compétence lexicale",
        score: Math.round(lexicalScore),
        feedback:
          longFrenchWords >= 5
            ? "Vocabulaire varié et adapté au registre attendu."
            : "Enrichissez le texte avec le vocabulaire clé de l'unité.",
      },
    ],
    grammarDetected,
    connectorsUsed: uniqueConnectors,
    strengths:
      strengths.length > 0
        ? strengths
        : ["Bonne tentative en français — continuez à étoffer vos phrases."],
    improvements:
      improvements.length > 0
        ? improvements
        : ["Comparez votre texte avec le modèle DELF ci-dessous pour affiner le style."],
    upgradedVersionFr: params.writingLab.sampleModelFr,
  };
}

export async function evaluateWritingSubmission(params: {
  text: string;
  level: CefrLevel;
  writingLab: InteractiveWritingLab;
}): Promise<WritingEvaluationResult> {
  const fallback = evaluateLocally(params);
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || params.text.trim().length < 25) {
    return fallback;
  }

  try {
    const prompt = `You are a certified France Éducation International DELF ${params.level} Production Écrite examiner.
Evaluate the student's French writing strictly according to DELF ${params.level} criteria.
Task (${params.writingLab.taskType}): ${params.writingLab.promptFr}
Target Grammar of this unit: ${params.writingLab.targetGrammarLabel}
Minimum words: ${params.writingLab.minWords}

Student text:
"""
${params.text.trim()}
"""

Return ONLY valid JSON with this exact schema:
{
  "scoreOutOf25": number (0..25 integer),
  "criteria": [
    { "name": "Task & Length", "frenchName": "Respect de la consigne", "score": number (0..25), "feedback": string (1 sentence in French/English) },
    { "name": "Coherence & Connectors", "frenchName": "Cohérence et cohésion", "score": number (0..25), "feedback": string },
    { "name": "Unit Grammar", "frenchName": "Compétence grammaticale", "score": number (0..25), "feedback": string },
    { "name": "Vocabulary & Precision", "frenchName": "Compétence lexicale", "score": number (0..25), "feedback": string }
  ],
  "strengths": [string, string],
  "improvements": [string, string],
  "upgradedVersionFr": string (a polished natural DELF ${params.level} rewrite preserving the student's ideas)
}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!res.ok) return fallback;
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawJson = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawJson) return fallback;

    const parsed = JSON.parse(rawJson) as Partial<WritingEvaluationResult>;
    if (
      typeof parsed.scoreOutOf25 !== "number" ||
      !Array.isArray(parsed.criteria) ||
      parsed.criteria.length !== 4
    ) {
      return fallback;
    }

    const scoreOutOf25 = Math.max(0, Math.min(25, Math.round(parsed.scoreOutOf25)));
    return {
      ...fallback,
      scoreOutOf25,
      scorePercent: Math.round((scoreOutOf25 / 25) * 100),
      passed: scoreOutOf25 >= 14 && fallback.wordCount >= Math.round(fallback.minWords * 0.65),
      engine: "gemini",
      criteria: parsed.criteria.map((c, idx) => ({
        name: c.name || fallback.criteria[idx].name,
        frenchName: c.frenchName || fallback.criteria[idx].frenchName,
        score: Math.max(0, Math.min(25, Math.round(Number(c.score) || 12))),
        feedback: c.feedback || fallback.criteria[idx].feedback,
      })),
      strengths:
        Array.isArray(parsed.strengths) && parsed.strengths.length > 0
          ? parsed.strengths
          : fallback.strengths,
      improvements:
        Array.isArray(parsed.improvements) && parsed.improvements.length > 0
          ? parsed.improvements
          : fallback.improvements,
      upgradedVersionFr:
        typeof parsed.upgradedVersionFr === "string" &&
        parsed.upgradedVersionFr.trim().length > 20
          ? parsed.upgradedVersionFr.trim()
          : fallback.upgradedVersionFr,
    };
  } catch {
    return fallback;
  }
}
