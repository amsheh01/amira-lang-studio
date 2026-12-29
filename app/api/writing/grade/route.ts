import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveDailySession,
  saveUnitStationProgress,
} from "@/lib/db";
import { computePathwayState, PATHWAY_STAGES } from "@/lib/pathway-stages";
import { buildStudioSnapshot, getTodayIso } from "@/lib/studio-engine";
import { evaluateWritingSubmission } from "@/lib/writing-evaluator";

const NO_STORE = { "Cache-Control": "no-store" };

interface GradeWritingPayload {
  stageId: string;
  languageId?: string;
  text: string;
}

export async function POST(request: NextRequest) {
  let body: Partial<GradeWritingPayload>;
  try {
    body = (await request.json()) as Partial<GradeWritingPayload>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400, headers: NO_STORE }
    );
  }

  const stageId = body.stageId?.trim() || "";
  const languageId = body.languageId?.trim() || "fr";
  const text = body.text?.trim() || "";

  if (!stageId || text.length < 15) {
    return NextResponse.json(
      { error: "Please write at least a short French paragraph before grading." },
      { status: 400, headers: NO_STORE }
    );
  }

  const stage = PATHWAY_STAGES.find((s) => s.id === stageId);
  if (!stage?.interactive?.writingLab) {
    return NextResponse.json(
      { error: "Writing workshop not found for this stage." },
      { status: 404, headers: NO_STORE }
    );
  }

  try {
    const rawBefore = await fetchStudioData(languageId);
    const pathwayBefore = computePathwayState({
      sessions: rawBefore.dailySessions,
      mockTests: rawBefore.mockTests,
    });
    const stageStatus = pathwayBefore.stages.find((s) => s.id === stageId);
    if (stageStatus?.status === "locked") {
      return NextResponse.json(
        {
          error:
            stageStatus.lockReason ??
            "Complete the previous stage first to unlock this unit.",
          code: "STAGE_LOCKED",
        },
        { status: 403, headers: NO_STORE }
      );
    }

    const evaluation = await evaluateWritingSubmission({
      text,
      level: stage.chapter,
      writingLab: stage.interactive.writingLab,
    });

    await saveUnitStationProgress({
      languageId,
      stageId,
      level: stage.chapter,
      station: "writing",
      score: evaluation.scorePercent,
      rawOutOf25: evaluation.scoreOutOf25,
      completed: true,
    });

    const now = new Date();
    await saveDailySession({
      languageId,
      resourceId: `${stage.id}-writing`,
      resourceTitle: `${stage.title} · Writing Lab`,
      track: "Core Track",
      skill: "Writing",
      level: stage.chapter,
      durationMin: 12,
      date: getTodayIso(now),
      completedAt: now.toISOString(),
      quizScore: evaluation.scorePercent,
      notes: `DELF ${stage.chapter} Writing Workshop: ${evaluation.scoreOutOf25}/25 (${evaluation.wordCount} words).`,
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

    return NextResponse.json(
      { evaluation, snapshot },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[POST /api/writing/grade] Failed:", error);
    return NextResponse.json(
      { error: "Failed to grade French writing submission." },
      { status: 500, headers: NO_STORE }
    );
  }
}
