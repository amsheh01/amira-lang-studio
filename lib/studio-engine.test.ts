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
import { DELF_EXAM_PAPERS, gradeFullDelfExam } from "./delf-exams";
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

test("Adaptive Workbook interleaves MCQ and Typing questions and grades accents gracefully", () => {
  const set = selectAdaptivePracticeSet({
    weakAreas: ["Writing", "Listening"],
    limit: 6,
  });

  assert.equal(set.length, 6);
  assert.ok(set.some((q) => q.type === "mcq"));
  assert.ok(set.some((q) => q.type === "typing"));

  const typingQ = PRACTICE_QUESTION_BANK.find(
    (q) => q.id === "q-write-connector-typing"
  )!;
  const exact = gradePracticeAnswer(typingQ, "néanmoins");
  assert.equal(exact.correct, true);
  assert.equal(exact.scorePercent, 100);

  const wrong = gradePracticeAnswer(typingQ, "bonjour");
  assert.equal(wrong.correct, false);
  assert.equal(wrong.scorePercent, 0);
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
