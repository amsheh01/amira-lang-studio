import type { CefrLevel, PracticeQuestion, Skill } from "./types";

/**
 * Direct Google Drive URLs to Amira's actual French library inside "Workbooks ✨ / French"
 */
export const DRIVE_BOOKS = {
  completeFrenchAllInOne: {
    id: "book-complete-french",
    title: "Complete French All-in-One (Practice Makes Perfect)",
    level: "A2" as CefrLevel,
    role: "Core Bridge A2 + Workbook",
    url: "https://drive.google.com/file/d/11-L2Ca7oOlEwnd5e9VkYFL5Bwqa-tcQP/view?usp=sharing",
  },
  editoB1: {
    id: "book-edito-b1",
    title: "Édito B1 (Didier, 2018)",
    level: "B1" as CefrLevel,
    role: "Core Curriculum B1 (12 Unités)",
    url: "https://drive.google.com/file/d/1tNQOugEsQj27d3tbXy3YvjC-YqSnTQf_/view?usp=sharing",
  },
  editoB2: {
    id: "book-edito-b2",
    title: "Édito B2 (4e édition, Didier)",
    level: "B2" as CefrLevel,
    role: "Core Curriculum B2",
    url: "https://drive.google.com/file/d/1bp_wZ4mDKGljaOQCt_OkFJGUsVHl_Tcs/view?usp=sharing",
  },
  grammaireProgInter: {
    id: "book-grammaire-inter",
    title: "Grammaire Progressive du Français — Intermédiaire (Maïa Grégoire)",
    level: "B1" as CefrLevel,
    role: "Workbook · Grammar Drills (A2–B1)",
    url: "https://drive.google.com/file/d/1BmZNj_Cc6O5ack-VSodBSHVqazEaPS5M/view?usp=sharing",
  },
  vocabulaireProgInter: {
    id: "book-vocab-inter",
    title: "Vocabulaire Progressif du Français — Intermédiaire",
    level: "B1" as CefrLevel,
    role: "Workbook · Vocabulary & Context (A2–B1)",
    url: "https://drive.google.com/file/d/1lnhJ5oxADcNT19gzMI-xM72t9tOIAWWk/view?usp=sharing",
  },
  modernFrenchGrammarWb: {
    id: "book-modern-french-wb",
    title: "Modern French Grammar Workbook (2nd Ed., Routledge)",
    level: "B1" as CefrLevel,
    role: "Workbook · Structures & Functions (Writing/Speaking)",
    url: "https://drive.google.com/file/d/1H5WDaIUNByRaa0F6-2_YKFuGR7ZnzJ4n/view?usp=sharing",
  },
  grammaireProgAvance: {
    id: "book-grammaire-avance",
    title: "Grammaire Progressive du Français — Avancé B1–B2",
    level: "B2" as CefrLevel,
    role: "Workbook · Advanced B1–B2 Bridge",
    url: "https://drive.google.com/file/d/11ErXZpiiB8z7LtKT-v39IxGiptjsD8Po/view?usp=sharing",
  },
} as const;

export type LessonStationKey =
  | "grammar"
  | "listening"
  | "reading"
  | "drills"
  | "writing"
  | "speaking";

export const LESSON_STATIONS: Array<{
  key: LessonStationKey;
  label: string;
  shortLabel: string;
  frenchLabel: string;
}> = [
  {
    key: "grammar",
    label: "1. Grammar Lab",
    shortLabel: "Grammar",
    frenchLabel: "Découverte & Grammaire",
  },
  {
    key: "listening",
    label: "2. Listening",
    shortLabel: "Listening",
    frenchLabel: "Compréhension Orale",
  },
  {
    key: "reading",
    label: "3. Reading Test",
    shortLabel: "Reading",
    frenchLabel: "Compréhension Écrite",
  },
  {
    key: "drills",
    label: "4. Workbook Drills",
    shortLabel: "Drills",
    frenchLabel: "Cahier d'Exercices",
  },
  {
    key: "writing",
    label: "5. Writing Lab",
    shortLabel: "Writing",
    frenchLabel: "Production Écrite",
  },
  {
    key: "speaking",
    label: "6. Speaking Roleplay",
    shortLabel: "Speaking",
    frenchLabel: "Production Orale",
  },
];

export interface GrammarMicroCheck {
  id: string;
  prompt: string;
  sentence: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface InteractiveListeningLab {
  title: string;
  context: string;
  sourceBook: string;
  transcript: Array<{ speaker: string; textFr: string }>;
  questions: Array<{
    id: string;
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
}

export interface ReadingGlossaryTerm {
  term: string;
  meaningEn: string;
  exampleFr?: string;
}

export interface InteractiveReadingTest {
  title: string;
  genre: string;
  sourceBook: string;
  paragraphs: string[];
  glossary: ReadingGlossaryTerm[];
  trueFalseItems: Array<{
    id: string;
    statement: string;
    isTrue: boolean;
    justificationQuote: string;
    explanation: string;
  }>;
  mcqItems: Array<{
    id: string;
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }>;
}

export interface ConnectorChip {
  label: string;
  insertText: string;
  category: "Opinion" | "Contraste" | "Cause/But" | "Structure";
}

export interface InteractiveWritingLab {
  taskType: string;
  sourceBook: string;
  promptFr: string;
  promptHint: string;
  minWords: number;
  targetGrammarLabel: string;
  targetGrammarPatterns: string[];
  connectorChips: ConnectorChip[];
  sampleModelFr: string;
}

export interface InteractiveSpeakingMiniTask {
  title: string;
  delfPart: string;
  roleplayScenario: string;
  aiOpeningFr: string;
  aiFollowUpFr: string;
  targetExpressions: string[];
}

export interface InteractiveLessonContent {
  stageId: string;
  level: CefrLevel;
  unitLabel: string;
  bookTitle: string;
  pageRange: string;
  driveUrl: string;
  workbookRefs: Array<{ title: string; chapterHint: string; url: string }>;
  communicationGoals: string[];
  grammarPoints: Array<{
    title: string;
    rule: string;
    exampleFr: string;
    bookSource: string;
  }>;
  grammarMicroChecks: GrammarMicroCheck[];
  keyVocabulary: Array<{ fr: string; en: string }>;
  phoneticsTip: string;
  listeningLab: InteractiveListeningLab;
  readingTest: InteractiveReadingTest;
  writingLab: InteractiveWritingLab;
  speakingMiniTask: InteractiveSpeakingMiniTask;
}

export interface StationCompletionRecord {
  completed: boolean;
  score: number; // 0-100 (or /25 converted to 0-100 for writing/speaking, plus rawOutOf25)
  rawOutOf25?: number;
  completedAt: string;
}

export interface UnitProgressDoc {
  id: string; // `${languageId}_${stageId}`
  languageId: string;
  stageId: string;
  level: CefrLevel;
  stations: Partial<Record<LessonStationKey, StationCompletionRecord>>;
  /** Micro-lesson completions keyed by lesson id (teaching layer). */
  lessons?: Record<
    string,
    { completed: boolean; score: number; completedAt: string }
  >;
  updatedAt: string;
}

export interface WritingEvaluationResult {
  scoreOutOf25: number;
  scorePercent: number;
  passed: boolean;
  wordCount: number;
  minWords: number;
  cefrEstimate: CefrLevel;
  engine: "gemini" | "rubric";
  criteria: Array<{
    name: string;
    frenchName: string;
    score: number; // out of 25
    feedback: string;
  }>;
  grammarDetected: boolean;
  connectorsUsed: string[];
  strengths: string[];
  improvements: string[];
  upgradedVersionFr: string;
}

export interface B1ReadinessCheck {
  id: string;
  label: string;
  detail: string;
  current: number;
  target: number;
  completed: boolean;
}

export interface B1ReadinessSummary {
  overallPercent: number;
  readyForOfficialB1: boolean;
  checks: B1ReadinessCheck[];
}

export interface InteractiveUnitBundle {
  stageId: string;
  level: CefrLevel;
  title: string;
  subtitle: string;
  primarySkill: Skill;
  interactive: InteractiveLessonContent;
  questions: PracticeQuestion[];
}
