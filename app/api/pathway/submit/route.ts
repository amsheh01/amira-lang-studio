import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveDailySession,
  saveUnitStationProgress,
} from "@/lib/db";
import {
  computePathwayState,
  getQuestionsForStage,
  PATHWAY_STAGES,
} from "@/lib/pathway-stages";
import { gradePracticeAnswer } from "@/lib/practice-bank";
import { buildStudioSnapshot, getTodayIso } from "@/lib/studio-engine";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const stageId = searchParams.get("stageId") || "";
  const isPlacement = searchParams.get("placement") === "true";
  const languageId = searchParams.get("lang") || "fr";

  const stage = PATHWAY_STAGES.find((s) => s.id === stageId);
  if (!stage || stage.kind !== "quiz") {
    return NextResponse.json(
      { error: "Quiz stage not found." },
      { status: 404, headers: NO_STORE }
    );
  }

  try {
    const raw = await fetchStudioData(languageId);
    const pathway = computePathwayState({
      sessions: raw.dailySessions,
      mockTests: raw.mockTests,
    });
    const stageStatus = pathway.stages.find((s) => s.id === stageId);

    // Allow A2 Checkpoint ("stage-a2-3") when invoked as a Duolingo-style Jump-to-B1 Placement Test
    const allowedPlacementSkip = isPlacement && stageId === "stage-a2-3";

    if (!allowedPlacementSkip && stageStatus?.status === "locked") {
      return NextResponse.json(
        {
          error:
            stageStatus.lockReason ??
            "Complete the previous stage first to unlock this stage.",
          code: "STAGE_LOCKED",
        },
        { status: 403, headers: NO_STORE }
      );
    }

    const questions = getQuestionsForStage(stageId).map((q) => ({
      id: q.id,
      type: q.type,
      skill: q.skill,
      level: q.level,
      topic: q.topic,
      sourceBook: q.sourceBook,
      prompt: q.prompt,
      frenchContext: q.frenchContext,
      options: q.options,
    }));

    return NextResponse.json(
      {
        stage: {
          ...stage,
          passScore: allowedPlacementSkip ? 80 : stage.passScore,
          isPlacementSkip: allowedPlacementSkip,
        },
        questions,
      },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[GET /api/pathway/submit] Failed:", error);
    return NextResponse.json(
      { error: "Failed to load stage questions." },
      { status: 500, headers: NO_STORE }
    );
  }
}

interface SubmitStagePayload {
  stageId: string;
  languageId?: string;
  answers: Record<string, string>;
  isPlacementSkip?: boolean;
}

export async function POST(request: NextRequest) {
  let body: Partial<SubmitStagePayload>;
  try {
    body = (await request.json()) as Partial<SubmitStagePayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const stageId = body.stageId?.trim() || "";
  const languageId = body.languageId?.trim() || "fr";
  const isPlacementSkip = body.isPlacementSkip === true && stageId === "stage-a2-3";

  const stage = PATHWAY_STAGES.find((s) => s.id === stageId);
  if (!stage || stage.kind !== "quiz") {
    return NextResponse.json({ error: "Quiz stage not found." }, { status: 404 });
  }

  try {
    const rawBefore = await fetchStudioData(languageId);
    const pathwayBefore = computePathwayState({
      sessions: rawBefore.dailySessions,
      mockTests: rawBefore.mockTests,
    });
    const statusBefore = pathwayBefore.stages.find((s) => s.id === stageId);

    if (!isPlacementSkip && statusBefore?.status === "locked") {
      return NextResponse.json(
        {
          error:
            statusBefore.lockReason ??
            "Complete the previous stage first to unlock this stage.",
          code: "STAGE_LOCKED",
        },
        { status: 403, headers: NO_STORE }
      );
    }

    const questions = getQuestionsForStage(stageId);
    const answers = body.answers ?? {};

    const itemResults = questions.map((q) => {
      const graded = gradePracticeAnswer(q, answers[q.id] ?? "");
      return {
        ...graded,
        prompt: q.prompt,
      };
    });

    const totalScore = itemResults.reduce((sum, r) => sum + r.scorePercent, 0);
    const scorePercent =
      questions.length > 0 ? Math.round(totalScore / questions.length) : 0;
    const requiredScore = isPlacementSkip ? 80 : stage.passScore;
    const passed = scorePercent >= requiredScore;

    const now = new Date();
    const todayIso = getTodayIso(now);

    if (passed && isPlacementSkip) {
      // Passing the A2 Placement Test with >= 80% unlocks Chapter 2 (B1) cleanly
      const a2Stages = PATHWAY_STAGES.filter((s) => s.chapter === "A2");
      for (const a2 of a2Stages) {
        await saveDailySession({
          languageId,
          resourceId: a2.id,
          resourceTitle: `Pathway Stage ${a2.order}: ${a2.title}`,
          track: "Core Track",
          skill: a2.skill,
          level: a2.chapter,
          durationMin: 10,
          date: todayIso,
          completedAt: now.toISOString(),
          quizScore: scorePercent,
          notes: "Passed A2 Placement Checkpoint to unlock B1.",
        });
      }
    } else {
      await saveDailySession({
        languageId,
        resourceId: stage.id,
        resourceTitle: `Pathway Stage ${stage.order}: ${stage.title}`,
        track: "Core Track",
        skill: stage.skill,
        level: stage.chapter,
        durationMin: 12,
        date: todayIso,
        completedAt: now.toISOString(),
        quizScore: scorePercent,
        notes: passed
          ? `Stage ${stage.order} passed (${scorePercent}% ≥ ${requiredScore}%).`
          : `Stage ${stage.order} attempt (${scorePercent}%, need ${requiredScore}%).`,
      });
    }

    await saveUnitStationProgress({
      languageId,
      stageId: stage.id,
      level: stage.chapter,
      station: "drills",
      score: scorePercent,
      completed: passed,
    });

    const rawAfter = await fetchStudioData(languageId);
    const { snapshot, milestoneUpdates } = buildStudioSnapshot({
      storageMode: rawAfter.storageMode,
      languages: rawAfter.languages,
      resources: rawAfter.resources,
      dailySessions: rawAfter.dailySessions,
      mockTests: rawAfter.mockTests,
      milestones: rawAfter.milestones,
      unitProgress: rawAfter.unitProgress,
    });

    if (milestoneUpdates.length > 0) {
      await persistMilestoneUpdates(milestoneUpdates);
    }

    const nextStage = PATHWAY_STAGES.find((s) => s.order === stage.order + 1);
    const nextUnlocked =
      passed && nextStage
        ? snapshot.pathway.stages.find((s) => s.id === nextStage.id)?.status !==
          "locked"
        : false;

    return NextResponse.json(
      {
        stageId,
        passed,
        scorePercent,
        requiredScore,
        itemResults,
        unlockedNextStage: nextUnlocked && nextStage ? nextStage.title : null,
        snapshot,
      },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[POST /api/pathway/submit] Failed:", error);
    return NextResponse.json(
      { error: "Failed to grade stage quiz." },
      { status: 500, headers: NO_STORE }
    );
  }
}
