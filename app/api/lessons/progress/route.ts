import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveDailySession,
  saveUnitLessonProgress,
} from "@/lib/db";
import {
  getMicroLesson,
  getUnitLessonPlan,
  isLessonUnlocked,
} from "@/lib/lesson-plans";
import { computePathwayState, PATHWAY_STAGES } from "@/lib/pathway-stages";
import { buildStudioSnapshot, getTodayIso } from "@/lib/studio-engine";

const NO_STORE = { "Cache-Control": "no-store" };

interface LessonProgressPayload {
  lessonId: string;
  languageId?: string;
  score: number;
}

export async function POST(request: NextRequest) {
  let body: Partial<LessonProgressPayload>;
  try {
    body = (await request.json()) as Partial<LessonProgressPayload>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400, headers: NO_STORE }
    );
  }

  const lessonId = body.lessonId?.trim() || "";
  const languageId = body.languageId?.trim() || "fr";
  const lesson = lessonId ? getMicroLesson(lessonId) : undefined;
  if (!lesson) {
    return NextResponse.json(
      { error: "Leçon introuvable." },
      { status: 404, headers: NO_STORE }
    );
  }
  const plan = getUnitLessonPlan(lesson.stageId);
  const stage = PATHWAY_STAGES.find((s) => s.id === lesson.stageId);
  if (!plan || !stage) {
    return NextResponse.json(
      { error: "Unité introuvable." },
      { status: 404, headers: NO_STORE }
    );
  }

  try {
    const rawBefore = await fetchStudioData(languageId);
    const pathwayBefore = computePathwayState({
      sessions: rawBefore.dailySessions,
      mockTests: rawBefore.mockTests,
    });
    const stageStatus = pathwayBefore.stages.find((s) => s.id === stage.id);
    if (stageStatus?.status === "locked") {
      return NextResponse.json(
        {
          error: stageStatus.lockReason ?? "Terminez d'abord l'étape précédente.",
          code: "STAGE_LOCKED",
        },
        { status: 403, headers: NO_STORE }
      );
    }
    const unitDoc = rawBefore.unitProgress.find((u) => u.stageId === stage.id);
    if (!isLessonUnlocked(plan, lesson.id, unitDoc)) {
      return NextResponse.json(
        { error: "Terminez d'abord la leçon précédente.", code: "LESSON_LOCKED" },
        { status: 403, headers: NO_STORE }
      );
    }

    const score = Math.max(0, Math.min(100, Math.round(Number(body.score ?? 100))));
    const progress = await saveUnitLessonProgress({
      languageId,
      stageId: stage.id,
      level: lesson.level,
      lessonId: lesson.id,
      score,
    });

    const now = new Date();
    await saveDailySession({
      languageId,
      resourceId: lesson.id,
      resourceTitle: `${plan.unitTitle} · Leçon ${lesson.order} : ${lesson.title}`,
      track: "Core Track",
      skill: lesson.skill,
      level: lesson.level,
      durationMin: lesson.minutes,
      date: getTodayIso(now),
      completedAt: now.toISOString(),
      quizScore: score,
      notes: `Micro-leçon terminée (${score}%).`,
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
      { progress, snapshot },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[POST /api/lessons/progress] Failed:", error);
    return NextResponse.json(
      { error: "Impossible d'enregistrer la leçon." },
      { status: 500, headers: NO_STORE }
    );
  }
}
