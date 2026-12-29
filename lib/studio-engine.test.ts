import assert from "node:assert/strict";
import test from "node:test";
import {
  gradePracticeAnswer,
  PRACTICE_QUESTION_BANK,
  selectAdaptivePracticeSet,
} from "./practice-bank";
import {
  buildSeedDailySessions,
  buildSeedMilestones,
  buildSeedMockTests,
  SEED_LANGUAGES,
  SEED_RESOURCES,
} from "./seed-data";
import {
  EDITO_B1_QUESTIONS,
  EDITO_B1_UNITS,
} from "./edito-b1-curriculum";
import { DELF_EXAM_PAPERS, gradeFullDelfExam } from "./delf-exams";
import { computePathwayState, PATHWAY_STAGES } from "./pathway-stages";
import { evaluateSpeakingResponse } from "./speaking-evaluator";
import {
  buildStudioSnapshot,
  computeSkillTrends,
  evaluatePathwayMilestones,
} from "./studio-engine";

test("auto-selected mission prioritizes DELF weak areas without repeating last skill", () => {
  const { snapshot } = buildStudioSnapshot({
    storageMode: "preview",
    languages: SEED_LANGUAGES,
    resources: SEED_RESOURCES,
    dailySessions: buildSeedDailySessions(),
    mockTests: buildSeedMockTests(),
    milestones: buildSeedMilestones(),
  });

  assert.ok(snapshot.mission);
  // Latest seeded session was Grammar; latest mock weak areas are Writing & Listening
  assert.notEqual(snapshot.mission.targetSkill, "Grammar");
  assert.ok(
    snapshot.mission.targetSkill === "Writing" ||
      snapshot.mission.targetSkill === "Listening"
  );
  assert.ok(snapshot.mission.notebookLmUrl.startsWith("https://"));
});

test("DELF mock test skill trends calculate up and down arrows accurately", () => {
  const trends = computeSkillTrends(buildSeedMockTests());
  const bySkill = Object.fromEntries(trends.map((t) => [t.skill, t]));

  // Mock #1 -> #2: listening 16->15 (down), reading 16->19 (up), writing 12->14 (up), speaking 14->16 (up)
  assert.equal(bySkill.listening.trend, "down");
  assert.equal(bySkill.listening.delta, -1);
  assert.equal(bySkill.reading.trend, "up");
  assert.equal(bySkill.reading.delta, 3);
  assert.equal(bySkill.writing.trend, "up");
  assert.equal(bySkill.speaking.trend, "up");
});

test("Auto CEFR Pathway checks off milestones from sessions, quiz scores, and DELF exams", () => {
  const { milestones, newlyUnlockedTitles } = evaluatePathwayMilestones({
    milestones: buildSeedMilestones(),
    sessions: buildSeedDailySessions(),
    mockTests: buildSeedMockTests(),
  });

  const byId = Object.fromEntries(milestones.map((m) => [m.id, m]));
  // All 3 A2 milestones satisfied by seeded Grammar(84%), Reading(90%), Vocabulary(82%) sessions
  assert.equal(byId["ms-a2-1"].completed, true);
  assert.equal(byId["ms-a2-2"].completed, true);
  assert.equal(byId["ms-a2-3"].completed, true);
  // DELF B1 total 64/100 unlocks B1 benchmark
  assert.equal(byId["ms-b1-5"].completed, true);
  // B2 certification benchmark should remain locked until a B2 mock >= 65
  assert.equal(byId["ms-b2-5"].completed, false);
  assert.ok(newlyUnlockedTitles.length >= 4);
});

test("Adaptive Workbook interleaves MCQ and Typing questions and strictly respects unlockedLevels", () => {
  const a2OnlySet = selectAdaptivePracticeSet({
    weakAreas: ["Writing", "Listening"],
    allowedLevels: ["A2"],
    limit: 6,
  });

  assert.equal(a2OnlySet.length, 6);
  assert.ok(a2OnlySet.every((q) => q.level === "A2"));
  assert.ok(a2OnlySet.some((q) => q.type === "mcq"));
  assert.ok(a2OnlySet.some((q) => q.type === "typing"));

  const b1ReadingSet = selectAdaptivePracticeSet({
    weakAreas: ["Reading"],
    allowedLevels: ["A2", "B1"],
    focusSkill: "Reading",
    limit: 6,
  });
  assert.ok(b1ReadingSet.length > 0);
  assert.ok(b1ReadingSet.every((q) => q.level !== "B2"));

  const typingQ = PRACTICE_QUESTION_BANK.find((q) => q.id === "b2-w1")!;
  const exact = gradePracticeAnswer(typingQ, "néanmoins");
  assert.equal(exact.correct, true);
  assert.equal(exact.scorePercent, 100);

  const wrong = gradePracticeAnswer(typingQ, "bonjour");
  assert.equal(wrong.correct, false);
  assert.equal(wrong.scorePercent, 0);
});

test("Pathway enforces strict Duolingo-style sequential stage and chapter locks", () => {
  // Confirm full 20-stage curriculum including all 12 Édito B1 units & 48 exercises
  assert.equal(PATHWAY_STAGES.length, 20);
  assert.equal(EDITO_B1_UNITS.length, 12);
  assert.equal(EDITO_B1_QUESTIONS.length, 48);
  assert.ok(
    EDITO_B1_UNITS.every(
      (u) =>
        u.lesson.grammarFocus.length >= 2 &&
        u.lesson.keyVocabulary.length >= 4 &&
        u.questions.length === 4
    )
  );

  // Fresh learner: only Stage 1 (A2) is unlocked; Stage 2, Édito B1, and B2 are strictly locked
  const initial = computePathwayState({
    sessions: buildSeedDailySessions(),
    mockTests: buildSeedMockTests(),
  });
  assert.deepEqual(initial.unlockedLevels, ["A2"]);
  assert.equal(initial.totalStageCount, 20);
  assert.equal(initial.stages[0].status, "current");
  assert.equal(initial.stages[1].status, "locked");
  assert.equal(
    initial.stages.find((s) => s.id === "stage-edito-b1-u1")?.status,
    "locked"
  );
  assert.equal(
    initial.stages.find((s) => s.id === "stage-b2-1")?.status,
    "locked"
  );

  // Passing A2 stages 1, 2, 3 (>= 75%) unlocks Édito B1 Unité 1 (Stage 4) while keeping B2 locked
  const afterA2 = computePathwayState({
    sessions: [
      ...buildSeedDailySessions(),
      ...["stage-a2-1", "stage-a2-2", "stage-a2-3"].map((id) => ({
        id: `sess-${id}`,
        languageId: "fr",
        resourceId: id,
        resourceTitle: id,
        track: "Core Track" as const,
        skill: "Grammar" as const,
        level: "A2" as const,
        durationMin: 10,
        date: "2026-12-29",
        completedAt: "2026-12-29T12:00:00.000Z",
        quizScore: 85,
      })),
    ],
    mockTests: buildSeedMockTests(),
  });
  assert.deepEqual(afterA2.unlockedLevels, ["A2", "B1"]);
  assert.equal(afterA2.currentLevel, "B1");
  const u1 = afterA2.stages.find((s) => s.id === "stage-edito-b1-u1");
  assert.equal(u1?.status, "current");
  assert.ok(u1?.lesson?.bookTitle.includes("Édito B1"));
  assert.equal(
    afterA2.stages.find((s) => s.id === "stage-b2-1")?.status,
    "locked"
  );
});

test("AI Speaking Partner scores all 4 DELF criteria and returns phrasing upgrades", () => {
  const evaluation = evaluateSpeakingResponse({
    promptId: "delf-b1-remote-work",
    transcript:
      "À mon avis, le télétravail est très bien mais il peut aussi créer un isolement. Cependant, bien que cela facilite le quotidien, il faut que les équipes se rencontrent régulièrement.",
    inputMode: "text",
  });

  assert.equal(evaluation.criteria.length, 4);
  assert.deepEqual(
    evaluation.criteria.map((c) => c.name),
    ["Fluency", "Grammar", "Vocabulary", "Delivery"]
  );
  assert.ok(evaluation.overallScore >= 12 && evaluation.overallScore <= 25);
  assert.ok(evaluation.phrasingUpgrades.length >= 2);
});

test("gradeFullDelfExam grades all 4 DELF sections automatically out of 25 each across 7 on-site papers", () => {
  assert.equal(DELF_EXAM_PAPERS.length, 7);
  assert.equal(DELF_EXAM_PAPERS.filter((p) => p.level === "B1").length, 4);
  assert.equal(DELF_EXAM_PAPERS.filter((p) => p.level === "B2").length, 2);
  assert.equal(DELF_EXAM_PAPERS.filter((p) => p.level === "A2").length, 1);

  const b1Exam = DELF_EXAM_PAPERS.find((e) => e.id === "delf-b1-paper-1")!;
  const listeningAnswers: Record<string, number> = {};
  for (const doc of b1Exam.listening) {
    for (const q of doc.questions) {
      listeningAnswers[q.id] = q.correctIndex;
    }
  }
  const readingAnswers: Record<string, number> = {};
  for (const doc of b1Exam.reading) {
    for (const q of doc.questions) {
      readingAnswers[q.id] = q.correctIndex;
    }
  }

  const report = gradeFullDelfExam({
    exam: b1Exam,
    listeningAnswers,
    readingAnswers,
    writingText:
      "À mon avis, remplacer certains parkings du centre-ville par des jardins partagés et des pistes cyclables constitue une initiative pertinente. D'une part, cela améliore durablement la qualité de l'air et favorise la convivialité dans le quartier.\n\nCependant, bien que ce projet soit bénéfique sur le plan écologique, il convient de penser aux commerçants et aux personnes à mobilité réduite. En conclusion, il faudrait aménager des parkings relais en périphérie afin que chacun puisse accéder facilement au centre-ville.",
    speakingTranscript:
      "Selon moi, le télétravail améliore l'équilibre quotidien car il réduit les trajets. Toutefois, bien que ce soit pratique, il faut que les équipes maintiennent des moments en présentiel.",
    speakingInputMode: "text",
  });

  assert.equal(report.scores.listening, 25);
  assert.equal(report.scores.reading, 25);
  assert.ok(report.scores.writing >= 17);
  assert.ok(report.scores.speaking >= 14);
  assert.equal(report.passed, true);
  assert.ok(report.totalScore >= 80);
});
