import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveDailySession,
  saveUnitStationProgress,
} from "@/lib/db";
import type { LessonStationKey } from "@/lib/interactive-lessons";
import { areLabsUnlocked } from "@/lib/lesson-plans";
import { computePathwayState, PATHWAY_STAGES } from "@/lib/pathway-stages";
import { buildStudioSnapshot, getTodayIso } from "@/lib/studio-engine";
import type { Skill } from "@/lib/types";

const NO_STORE = { "Cache-Control": "no-store" };

const VALID_STATIONS = new Set<LessonStationKey>([
  "grammar",
  "listening",
  "reading",
  "drills",
  "writing",
  "speaking",
]);

const STATION_SKILL_MAP: Record<LessonStationKey, Skill> = {
  grammar: "Grammar",
  listening: "Listening",
  reading: "Reading",
  drills: "Grammar",
  writing: "Writing",
  speaking: "Speaking",
};

interface StationProgressPayload {
  stageId: string;
  languageId?: string;
  station: LessonStationKey;
  score: number;
  rawOutOf25?: number;
  completed?: boolean;
  logSession?: boolean;
}

export async function POST(request: NextRequest) {
  let body: Partial<StationProgressPayload>;
  try {
    body = (await request.json()) as Partial<StationProgressPayload>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400, headers: NO_STORE }
    );
  }

  const stageId = body.stageId?.trim() || "";
  const languageId = body.languageId?.trim() || "fr";
  const station = body.station;

  if (!stageId || !station || !VALID_STATIONS.has(station)) {
    return NextResponse.json(
      { error: "Valid stageId and station are required." },
      { status: 400, headers: NO_STORE }
    );
  }

  const stage = PATHWAY_STAGES.find((s) => s.id === stageId);
  if (!stage) {
    return NextResponse.json(
      { error: "Stage not found." },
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

    const unitDoc = rawBefore.unitProgress.find((u) => u.stageId === stageId);
    if (
      stageStatus?.status !== "completed" &&
      !areLabsUnlocked(stageId, unitDoc)
    ) {
      return NextResponse.json(
        {
          error: "Terminez d'abord les leçons de l'unité pour ouvrir les labos.",
          code: "LESSONS_REQUIRED",
        },
        { status: 403, headers: NO_STORE }
      );
    }

    const numericScore = Math.max(
      0,
      Math.min(100, Math.round(Number(body.score ?? 100)))
    );

    const progress = await saveUnitStationProgress({
      languageId,
      stageId,
      level: stage.chapter,
      station,
      score: numericScore,
      rawOutOf25:
        typeof body.rawOutOf25 === "number" ? body.rawOutOf25 : undefined,
      completed: body.completed ?? true,
    });

    if (body.logSession !== false) {
      const now = new Date();
      await saveDailySession({
        languageId,
        resourceId: `${stage.id}-${station}`,
        resourceTitle: `${stage.title} · ${station.toUpperCase()} Lab`,
        track: "Core Track",
        skill: STATION_SKILL_MAP[station],
        level: stage.chapter,
        durationMin: station === "reading" || station === "listening" ? 10 : 8,
        date: getTodayIso(now),
        completedAt: now.toISOString(),
        quizScore: numericScore,
        notes: `Interactive ${station} station completed (${numericScore}%).`,
      });
    }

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
      { progress, snapshot },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[POST /api/pathway/progress] Failed:", error);
    return NextResponse.json(
      { error: "Failed to save interactive station progress." },
      { status: 500, headers: NO_STORE }
    );
  }
}
