export const SKILLS = [
  "Listening",
  "Reading",
  "Grammar",
  "Vocabulary",
  "Writing",
  "Speaking",
] as const;

export type Skill = (typeof SKILLS)[number];

export const DELF_SKILLS = [
  "listening",
  "reading",
  "writing",
  "speaking",
] as const;

export type DelfSkillKey = (typeof DELF_SKILLS)[number];

export type CefrLevel = "A2" | "B1" | "B2";

export type ResourceTrack =
  | "Core Track"
  | "Skill Support"
  | "Exam Prep"
  | "Authentic Media";

export interface LanguageDoc {
  id: string;
  name: string;
  nativeName: string;
  code: string;
  status: "active" | "coming_soon";
  currentLevel: CefrLevel | null;
  targetLevel: CefrLevel | null;
  pathwayLevels: CefrLevel[];
  tagline: string;
}

export interface ResourceDoc {
  id: string;
  languageId: string;
  title: string;
  subtitle: string;
  track: ResourceTrack;
  level: CefrLevel;
  skills: Skill[];
  status: "not_started" | "in_progress" | "completed";
  suggestedDurationMin: number;
  notebookLmUrl: string;
  resourceUrl: string;
  currentUnit: string;
}

export interface DailySessionDoc {
  id: string;
  languageId: string;
  resourceId: string;
  resourceTitle: string;
  track: ResourceTrack;
  skill: Skill;
  level: CefrLevel;
  durationMin: number;
  date: string; // YYYY-MM-DD
  completedAt: string; // ISO timestamp
  quizScore?: number | null; // 0-100 when logged from practice or speaking
  notes?: string;
}

export interface DelfScores {
  listening: number; // /25
  reading: number; // /25
  writing: number; // /25
  speaking: number; // /25
}

export interface MockTestDoc {
  id: string;
  languageId: string;
  testName: string;
  level: CefrLevel;
  date: string; // YYYY-MM-DD
  createdAt: string;
  scores: DelfScores;
  totalScore: number; // /100
  passed: boolean;
  weakAreas: Skill[];
  notes: string;
}

export interface MilestoneCriteria {
  minCompletedSessions?: number;
  skill?: Skill;
  minSkillSessions?: number;
  minQuizScore?: number;
  delfSkill?: DelfSkillKey;
  minDelfSkillScore?: number;
  minMockTotalScore?: number;
  mockLevel?: CefrLevel;
}

export interface PathwayMilestoneDoc {
  id: string;
  languageId: string;
  level: CefrLevel;
  order: number;
  title: string;
  description: string;
  skill: Skill;
  criteriaLabel: string;
  criteria: MilestoneCriteria;
  completed: boolean;
  autoChecked: boolean;
  completedAt: string | null;
}

export interface DailyMission {
  resourceId: string;
  resourceTitle: string;
  subtitle: string;
  track: ResourceTrack;
  level: CefrLevel;
  currentUnit: string;
  targetSkill: Skill;
  suggestedDurationMin: number;
  notebookLmUrl: string;
  resourceUrl: string;
  reason: string;
  isWeakAreaPriority: boolean;
}

export interface SkillTrend {
  skill: DelfSkillKey;
  label: string;
  frenchLabel: string;
  latestScore: number | null;
  previousScore: number | null;
  delta: number | null;
  trend: "up" | "down" | "flat";
  history: Array<{ date: string; testName: string; level: CefrLevel; score: number }>;
}

import type {
  B1ReadinessSummary,
  UnitProgressDoc,
} from "./interactive-lessons";
import type { PathwayState } from "./pathway-stages";

export interface StudioSnapshot {
  storageMode: "firestore" | "preview";
  date: string;
  languages: LanguageDoc[];
  activeLanguage: LanguageDoc;
  mission: DailyMission | null;
  resources: ResourceDoc[];
  recentSessions: DailySessionDoc[];
  streak: number;
  completedCount: number;
  completedTodayCount: number;
  averageQuizScore: number | null;
  recentSkills: Skill[];
  weakAreas: Skill[];
  mockTests: MockTestDoc[];
  skillTrends: SkillTrend[];
  milestones: PathwayMilestoneDoc[];
  pathway: PathwayState;
  unitProgress: Record<string, UnitProgressDoc>;
  b1Readiness: B1ReadinessSummary;
  newlyUnlockedMilestones?: string[];
}

export type PracticeQuestionType = "mcq" | "typing";

export interface PracticeQuestion {
  id: string;
  type: PracticeQuestionType;
  skill: Skill;
  level: CefrLevel;
  topic: string;
  sourceBook: string;
  prompt: string;
  frenchContext?: string;
  options?: string[];
  acceptedAnswers: string[];
  displayAnswer: string;
  explanation: string;
}

export interface PracticeGradeResult {
  questionId: string;
  correct: boolean;
  accentNote?: string;
  userAnswer: string;
  expectedAnswer: string;
  explanation: string;
  scorePercent: number;
  unlockedMilestones: string[];
}

export interface SpeakingPrompt {
  id: string;
  level: CefrLevel;
  category: string;
  title: string;
  promptFr: string;
  promptEn: string;
  targetExpressions: string[];
}

export interface SpeakingCriterionScore {
  name: "Fluency" | "Grammar" | "Vocabulary" | "Delivery";
  frenchName: string;
  score: number; // out of 25
  band: string;
  feedback: string;
}

export interface PhrasingUpgrade {
  original: string;
  upgraded: string;
  rationale: string;
}

export interface SpeakingEvaluation {
  promptId: string;
  levelEstimate: CefrLevel;
  overallScore: number; // out of 25 (DELF Production Orale equivalent)
  wordCount: number;
  criteria: SpeakingCriterionScore[];
  strengths: string[];
  improvements: string[];
  phrasingUpgrades: PhrasingUpgrade[];
  modelResponseSnippet: string;
  sessionLogged: boolean;
  unlockedMilestones: string[];
}
