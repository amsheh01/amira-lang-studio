import type { CefrLevel, Skill } from "../types";

/**
 * Micro-leçon schema — the *teaching* layer that precedes the 6 practice
 * stations of each unit. Every lesson follows the Édito sequence
 * (Échauffement → Fonctionnement → Entraînement) as 7 slides:
 * Mise en route → Découverte → Compréhension → Conceptualisation
 * (or Vocabulaire / Phonétique) → Pratique guidée → Production → Bilan.
 *
 * All learner-facing content is French-only (immersion). Hints ("Indice")
 * are easier French reformulations, never translations.
 */

export type LessonFocus = "vocabulaire" | "grammaire" | "culture" | "production";

export interface LessonSourceRef {
  bookKey:
    | "editoB1"
    | "editoB2"
    | "grammaireProgInter"
    | "vocabulaireProgInter"
    | "modernFrenchGrammarWb"
    | "grammaireProgAvance"
    | "completeFrenchAllInOne";
  pages: string;
  note: string;
}

export interface LessonChoiceItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint?: string;
}

/** Typed answer (gap-fill or transformation). Matching is accent/case/punctuation tolerant. */
export interface LessonTypedItem {
  id: string;
  prompt: string;
  /** Sentence with "____" marking the gap (gap items) or the base sentence (transform items). */
  sentence: string;
  acceptedAnswers: string[];
  /** Optional regex source (case-insensitive) accepting freer reformulations. */
  acceptPattern?: string;
  explanation: string;
  hint?: string;
}

export interface WarmupStep {
  type: "warmup";
  title: string;
  emoji: string;
  intro: string;
  questions: string[];
  keywords: string[];
}

export interface DocumentStep {
  type: "document";
  title: string;
  kind: "lecture" | "écoute";
  source: string;
  /** For "lecture": paragraphs; for "écoute": dialogue lines read by TTS. */
  paragraphs?: string[];
  dialogue?: Array<{ speaker: string; text: string }>;
  /** Exact substrings highlighted in the document (target grammar/vocabulary). */
  highlights: string[];
  glossary: Array<{ term: string; definitionFr: string }>;
}

export interface ComprehensionStep {
  type: "comprehension";
  title: string;
  items: LessonChoiceItem[];
}

export interface GrammarCard {
  title: string;
  summary: string;
  table?: { headers: string[]; rows: string[][] };
  uses: Array<{ label: string; example: string }>;
  pitfalls: string[];
}

export interface ConceptStep {
  type: "concept";
  title: string;
  observe: Array<{ sentence: string; highlight: string }>;
  reflect: LessonChoiceItem;
  card: GrammarCard;
}

export interface VocabularyStep {
  type: "vocabulary";
  title: string;
  groups: Array<{
    title: string;
    items: Array<{ fr: string; definitionFr: string; example: string }>;
  }>;
  expressions?: Array<{ fr: string; meaningFr: string }>;
}

export interface PhoneticsStep {
  type: "phonetics";
  title: string;
  rule: string;
  /** Each example is split into rhythmic groups ("mots phonétiques") with " | ". */
  examples: string[];
  tip: string;
}

export interface PracticeStep {
  type: "practice";
  title: string;
  levels: Array<{
    label: string;
    sourceNote: string;
    choice?: LessonChoiceItem[];
    typed?: LessonTypedItem[];
  }>;
}

export interface ProductionStep {
  type: "production";
  title: string;
  mode: "écrit" | "oral";
  prompt: string;
  context?: string;
  minWords: number;
  /** Regex sources (case-insensitive) — at least one should appear to "use" the target structure. */
  targetPatterns: Array<{ label: string; pattern: string }>;
  usefulPhrases: string[];
  model: string;
}

export interface RecapStep {
  type: "recap";
  title: string;
  learned: string[];
  canDo: string[];
  vocabToReview: string[];
  nextStep: string;
}

export type LessonStep =
  | WarmupStep
  | DocumentStep
  | ComprehensionStep
  | ConceptStep
  | VocabularyStep
  | PhoneticsStep
  | PracticeStep
  | ProductionStep
  | RecapStep;

export interface MicroLesson {
  id: string; // e.g. "b1-u1-l2"
  stageId: string; // pathway stage, e.g. "stage-edito-b1-u1"
  level: CefrLevel;
  order: number; // 1..5
  title: string;
  subtitle: string;
  focus: LessonFocus;
  skill: Skill;
  minutes: number;
  objectives: string[];
  sources: LessonSourceRef[];
  steps: LessonStep[];
}

export interface UnitLessonPlan {
  stageId: string;
  level: CefrLevel;
  unitTitle: string;
  bookPages: string;
  lessons: MicroLesson[];
}

export interface LessonCompletionRecord {
  completed: boolean;
  score: number; // 0-100, best score kept
  completedAt: string;
}
