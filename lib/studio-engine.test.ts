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
