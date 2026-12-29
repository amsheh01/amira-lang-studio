import { STAGE_QUESTION_BANK } from "./pathway-stages";
import type {
  CefrLevel,
  PracticeGradeResult,
  PracticeQuestion,
  Skill,
} from "./types";

export const PRACTICE_QUESTION_BANK: PracticeQuestion[] = STAGE_QUESTION_BANK;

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
  allowedLevels?: CefrLevel[];
  focusLevel?: CefrLevel | "unlocked";
  focusSkill?: Skill | "all";
  limit?: number;
}): PracticeQuestion[] {
  const limit = params.limit ?? 6;
  const weakSet = new Set(params.weakAreas);
  const allowedLevels: CefrLevel[] =
    params.allowedLevels && params.allowedLevels.length > 0
      ? params.allowedLevels
      : ["A2"];
  const allowedSet = new Set<CefrLevel>(allowedLevels);

  // Strictly gate pool to ONLY unlocked CEFR levels (never leak locked B2/B1 questions)
  let pool = PRACTICE_QUESTION_BANK.filter((q) => allowedSet.has(q.level));

  if (
    params.focusLevel &&
    params.focusLevel !== "unlocked" &&
    allowedSet.has(params.focusLevel)
  ) {
    const levelFiltered = pool.filter((q) => q.level === params.focusLevel);
    if (levelFiltered.length > 0) {
      pool = levelFiltered;
    }
  }

  if (params.focusSkill && params.focusSkill !== "all") {
    const skillFiltered = pool.filter((q) => q.skill === params.focusSkill);
    if (skillFiltered.length > 0) {
      pool = skillFiltered;
    }
  }

  // Prefer current highest unlocked level + weak areas first, alternating MCQ and Typing
  const highestUnlocked = allowedLevels[allowedLevels.length - 1];
  const scored = [...pool].sort((a, b) => {
    const aWeak = weakSet.has(a.skill) ? 0 : 1;
    const bWeak = weakSet.has(b.skill) ? 0 : 1;
    if (aWeak !== bWeak) return aWeak - bWeak;

    const aCurrent = a.level === highestUnlocked ? 0 : 1;
    const bCurrent = b.level === highestUnlocked ? 0 : 1;
    return aCurrent - bCurrent;
  });

  const mcqs = scored.filter((q) => q.type === "mcq");
  const typings = scored.filter((q) => q.type === "typing");

  const interleaved: PracticeQuestion[] = [];
  let mIdx = 0;
  let tIdx = 0;
  while (interleaved.length < Math.min(limit, scored.length)) {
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
