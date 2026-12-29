import {
  buildEditoB1InteractiveLesson,
  EDITO_B1_EXTENSIONS_PART1,
  type EditoB1InteractiveExtension,
} from "./edito-b1-interactive-part1";
import { EDITO_B1_EXTENSIONS_PART2 } from "./edito-b1-interactive-part2";
import type { InteractiveLessonContent } from "./interactive-lessons";
import type { PracticeQuestion } from "./types";

export const ALL_EDITO_B1_EXTENSIONS: EditoB1InteractiveExtension[] = [
  ...EDITO_B1_EXTENSIONS_PART1,
  ...EDITO_B1_EXTENSIONS_PART2,
];

export const EDITO_B1_INTERACTIVE_MAP: Record<string, InteractiveLessonContent> =
  Object.fromEntries(
    ALL_EDITO_B1_EXTENSIONS.map((ext) => {
      const lesson = buildEditoB1InteractiveLesson(ext);
      return lesson ? [ext.stageId, lesson] : null;
    }).filter((entry): entry is [string, InteractiveLessonContent] =>
      Boolean(entry)
    )
  );

export const EDITO_B1_EXTRA_WORKBOOK_QUESTIONS: PracticeQuestion[] =
  ALL_EDITO_B1_EXTENSIONS.flatMap((ext) => ext.extraWorkbookQuestions);

export function getEditoB1ExtraQuestionIds(stageId: string): string[] {
  const ext = ALL_EDITO_B1_EXTENSIONS.find((e) => e.stageId === stageId);
  return ext ? ext.extraWorkbookQuestions.map((q) => q.id) : [];
}

export function getEditoB1InteractiveLesson(
  stageId: string
): InteractiveLessonContent | undefined {
  return EDITO_B1_INTERACTIVE_MAP[stageId];
}
