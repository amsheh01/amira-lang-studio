import type { UnitProgressDoc } from "../interactive-lessons";
import { EDITO_B1_U1_LESSONS_A } from "./edito-b1/u01-a";
import { EDITO_B1_U1_LESSONS_B } from "./edito-b1/u01-b";
import type { LessonTypedItem, MicroLesson, UnitLessonPlan } from "./types";

export * from "./types";

/**
 * Registry of unit lesson plans (teaching layer). Pilot: Édito B1 Unité 1.
 * Units without a plan keep the previous behaviour (labs open directly).
 */
export const UNIT_LESSON_PLANS: UnitLessonPlan[] = [
  {
    stageId: "stage-edito-b1-u1",
    level: "B1",
    unitTitle: "Unité 1 · Vivre ensemble",
    bookPages: "Édito B1 p. 11–26",
    lessons: [...EDITO_B1_U1_LESSONS_A, ...EDITO_B1_U1_LESSONS_B],
  },
];

const PLAN_BY_STAGE = new Map(UNIT_LESSON_PLANS.map((p) => [p.stageId, p]));
const LESSON_BY_ID = new Map<string, MicroLesson>(
  UNIT_LESSON_PLANS.flatMap((p) => p.lessons.map((l) => [l.id, l] as const))
);

export function getUnitLessonPlan(stageId: string): UnitLessonPlan | undefined {
  return PLAN_BY_STAGE.get(stageId);
}

export function getMicroLesson(lessonId: string): MicroLesson | undefined {
  return LESSON_BY_ID.get(lessonId);
}

/** Number of completed micro-lessons for a unit. */
export function countCompletedLessons(
  plan: UnitLessonPlan | undefined,
  progress: UnitProgressDoc | undefined
): number {
  if (!plan) return 0;
  return plan.lessons.filter((l) => progress?.lessons?.[l.id]?.completed).length;
}

/** A lesson is open when every previous lesson of the unit is completed. */
export function isLessonUnlocked(
  plan: UnitLessonPlan,
  lessonId: string,
  progress: UnitProgressDoc | undefined
): boolean {
  const idx = plan.lessons.findIndex((l) => l.id === lessonId);
  if (idx < 0) return false;
  return plan.lessons
    .slice(0, idx)
    .every((l) => Boolean(progress?.lessons?.[l.id]?.completed));
}

/**
 * Labs (6 stations) open once all lessons are done. Units without a plan,
 * or units where the learner had already started a lab before lessons
 * existed, stay open so no earlier progress is ever blocked.
 */
export function areLabsUnlocked(
  stageId: string,
  progress: UnitProgressDoc | undefined
): boolean {
  const plan = getUnitLessonPlan(stageId);
  if (!plan) return true;
  if (countCompletedLessons(plan, progress) >= plan.lessons.length) return true;
  return Object.values(progress?.stations ?? {}).some((s) => s?.completed);
}

export function normalizeFrenchAnswer(value: string, stripAccents = false): string {
  let v = value
    .toLowerCase()
    .replace(/[’`´]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/\s*([,;:!?.])\s*/g, "$1 ")
    .trim()
    .replace(/[.!?;,:\s]+$/g, "")
    .trim();
  if (stripAccents) {
    v = v.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  return v;
}

export type TypedAnswerVerdict = "correct" | "accent" | "wrong";

/**
 * Checks a typed answer. "accent" = right except for accents (accepted with a
 * warning). Patterns allow freer reformulations for transformation items.
 */
export function checkTypedAnswer(
  item: Pick<LessonTypedItem, "acceptedAnswers" | "acceptPattern">,
  answer: string
): TypedAnswerVerdict {
  const given = normalizeFrenchAnswer(answer);
  if (!given) return "wrong";
  const accepted = item.acceptedAnswers.map((a) => normalizeFrenchAnswer(a));
  if (accepted.includes(given)) return "correct";
  if (item.acceptPattern) {
    try {
      if (new RegExp(item.acceptPattern, "i").test(given)) return "correct";
    } catch {
      // ignore malformed pattern
    }
  }
  const givenNoAccent = normalizeFrenchAnswer(answer, true);
  if (accepted.some((a) => normalizeFrenchAnswer(a, true) === givenNoAccent)) {
    return "accent";
  }
  if (item.acceptPattern) {
    try {
      const patNoAccent = item.acceptPattern
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      if (new RegExp(patNoAccent, "i").test(givenNoAccent)) return "accent";
    } catch {
      // ignore
    }
  }
  return "wrong";
}

export interface ProductionCheck {
  wordCount: number;
  minWords: number;
  matched: string[];
  missing: string[];
  scorePercent: number;
}

/** Lightweight on-device feedback for a production task. */
export function evaluateProduction(
  text: string,
  minWords: number,
  targetPatterns: Array<{ label: string; pattern: string }>
): ProductionCheck {
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lower = text.toLowerCase().replace(/[’]/g, "'");
  const matched: string[] = [];
  const missing: string[] = [];
  for (const t of targetPatterns) {
    let ok = false;
    try {
      ok = new RegExp(t.pattern, "i").test(lower);
    } catch {
      ok = false;
    }
    (ok ? matched : missing).push(t.label);
  }
  const lengthScore = Math.min(1, wordCount / Math.max(1, minWords));
  const structureScore = targetPatterns.length
    ? matched.length / targetPatterns.length
    : 1;
  const scorePercent = Math.round((lengthScore * 0.4 + structureScore * 0.6) * 100);
  return { wordCount, minWords, matched, missing, scorePercent };
}
