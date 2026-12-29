import assert from "node:assert/strict";
import { test } from "node:test";
import {
  areLabsUnlocked,
  checkTypedAnswer,
  evaluateProduction,
  isLessonUnlocked,
  UNIT_LESSON_PLANS,
} from "./index";
import { PATHWAY_STAGES } from "../pathway-stages";
import type { UnitProgressDoc } from "../interactive-lessons";

function doc(lessons: string[], stations: string[] = []): UnitProgressDoc {
  return {
    id: "fr_stage-edito-b1-u1",
    languageId: "fr",
    stageId: "stage-edito-b1-u1",
    level: "B1",
    stations: Object.fromEntries(
      stations.map((s) => [s, { completed: true, score: 80, completedAt: "x" }])
    ),
    lessons: Object.fromEntries(
      lessons.map((l) => [l, { completed: true, score: 90, completedAt: "x" }])
    ),
    updatedAt: "x",
  };
}

test("every unit plan maps to a real stage, has 5 ordered lessons with full pedagogy", () => {
  for (const plan of UNIT_LESSON_PLANS) {
    const stage = PATHWAY_STAGES.find((s) => s.id === plan.stageId);
    assert.ok(stage, `stage ${plan.stageId} exists`);
    assert.equal(stage.chapter, plan.level, "no level leakage");
    assert.equal(plan.lessons.length, 5);
    const ids = new Set<string>();
    plan.lessons.forEach((l, i) => {
      assert.equal(l.order, i + 1);
      assert.equal(l.stageId, plan.stageId);
      assert.equal(l.level, plan.level);
      assert.ok(!ids.has(l.id), `unique id ${l.id}`);
      ids.add(l.id);
      assert.ok(l.steps.length >= 7, `${l.id} has ≥7 steps`);
      assert.equal(l.steps[0].type, "warmup");
      assert.equal(l.steps[l.steps.length - 1].type, "recap");
      const types = l.steps.map((s) => s.type);
      for (const t of ["document", "comprehension", "practice", "production"] as const) {
        assert.ok(types.includes(t), `${l.id} includes ${t}`);
      }
      assert.ok(l.minutes >= 15 && l.minutes <= 25);
    });
  }
});

test("all choice items are valid and every regex compiles", () => {
  for (const plan of UNIT_LESSON_PLANS) {
    for (const l of plan.lessons) {
      for (const s of l.steps) {
        const choices =
          s.type === "comprehension"
            ? s.items
            : s.type === "concept"
              ? [s.reflect]
              : s.type === "practice"
                ? s.levels.flatMap((lv) => lv.choice ?? [])
                : [];
        for (const c of choices) {
          assert.ok(c.correctIndex >= 0 && c.correctIndex < c.options.length, c.id);
        }
        if (s.type === "practice") {
          for (const t of s.levels.flatMap((lv) => lv.typed ?? [])) {
            assert.ok(t.acceptedAnswers.length > 0, t.id);
            if (t.acceptPattern) new RegExp(t.acceptPattern, "i");
            assert.equal(checkTypedAnswer(t, t.acceptedAnswers[0]), "correct", t.id);
          }
        }
        if (s.type === "production") {
          for (const p of s.targetPatterns) new RegExp(p.pattern, "i");
          const modelCheck = evaluateProduction(s.model, s.minWords, s.targetPatterns);
          assert.equal(modelCheck.missing.length, 0, `${l.id} model uses all targets: ${modelCheck.missing}`);
        }
        if (s.type === "document") {
          const text = (s.paragraphs ?? []).concat((s.dialogue ?? []).map((d) => d.text)).join(" ").toLowerCase();
          for (const h of s.highlights) assert.ok(text.includes(h.toLowerCase()), `highlight "${h}" in ${l.id}`);
        }
      }
    }
  }
});

test("typed answer checking tolerates case/punctuation and flags accents", () => {
  const item = { acceptedAnswers: ["déménages"] };
  assert.equal(checkTypedAnswer(item, "  Déménages. "), "correct");
  assert.equal(checkTypedAnswer(item, "demenages"), "accent");
  assert.equal(checkTypedAnswer(item, "déménage"), "wrong");
  const pat = { acceptedAnswers: ["il faut que j'aille travailler"], acceptPattern: "il faut que j['’]aille travailler" };
  assert.equal(checkTypedAnswer(pat, "Il faut que j’aille travailler tout de suite"), "correct");
});

test("lesson and lab gating is sequential and never blocks earlier progress", () => {
  const plan = UNIT_LESSON_PLANS[0];
  const [l1, l2, l3] = plan.lessons;
  assert.ok(isLessonUnlocked(plan, l1.id, undefined));
  assert.ok(!isLessonUnlocked(plan, l2.id, undefined));
  assert.ok(isLessonUnlocked(plan, l2.id, doc([l1.id])));
  assert.ok(!isLessonUnlocked(plan, l3.id, doc([l1.id])));
  assert.ok(!areLabsUnlocked(plan.stageId, doc([l1.id, l2.id])));
  assert.ok(areLabsUnlocked(plan.stageId, doc(plan.lessons.map((l) => l.id))));
  assert.ok(areLabsUnlocked(plan.stageId, doc([], ["grammar"])), "grandfathered lab progress");
  assert.ok(areLabsUnlocked("stage-edito-b1-u2", undefined), "units without plan stay open");
});
