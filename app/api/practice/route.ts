import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveDailySession,
} from "@/lib/db";
import { computePathwayState } from "@/lib/pathway-stages";
import {
  gradePracticeAnswer,
  PRACTICE_QUESTION_BANK,
  selectAdaptivePracticeSet,
} from "@/lib/practice-bank";
import {
  buildStudioSnapshot,
  getTodayIso,
  sortMockTestsDesc,
} from "@/lib/studio-engine";
import type { CefrLevel, Skill } from "@/lib/types";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const languageId = searchParams.get("lang") || "fr";
  const skillParam = (searchParams.get("skill") || "all") as Skill | "all";
  const levelParam = (searchParams.get("level") || "unlocked") as
    | CefrLevel
    | "unlocked";

  try {
    const raw = await fetchStudioData(languageId);
    const pathway = computePathwayState({
      sessions: raw.dailySessions,
      mockTests: raw.mockTests,
    });
    const latestMock = sortMockTestsDesc(raw.mockTests)[0] ?? null;
    const weakAreas: Skill[] = latestMock?.weakAreas ?? ["Writing", "Listening"];

    const questions = selectAdaptivePracticeSet({
      weakAreas,
      allowedLevels: pathway.unlockedLevels,
      focusLevel: levelParam,
      focusSkill: skillParam,
      limit: 6,
    });

    const safeQuestions = questions.map((q) => ({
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
        weakAreas,
        unlockedLevels: pathway.unlockedLevels,
        currentLevel: pathway.currentLevel,
        questions: safeQuestions,
      },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[GET /api/practice] Failed:", error);
    return NextResponse.json(
      { error: "Failed to load adaptive practice questions." },
      { status: 500, headers: NO_STORE }
    );
  }
}

interface PracticeSubmitPayload {
  questionId: string;
  answer: string;
  languageId?: string;
  logSession?: boolean;
  sessionAccuracyPercent?: number;
}

export async function POST(request: NextRequest) {
  let body: Partial<PracticeSubmitPayload>;
  try {
    body = (await request.json()) as Partial<PracticeSubmitPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const questionId = body.questionId?.trim();
  const answer = body.answer ?? "";
  const languageId = body.languageId?.trim() || "fr";

  const question = PRACTICE_QUESTION_BANK.find((q) => q.id === questionId);
  if (!question) {
    return NextResponse.json(
      { error: "Practice question not found." },
      { status: 404 }
    );
  }

  const graded = gradePracticeAnswer(question, answer);
  let unlockedMilestones: string[] = [];

  try {
    if (body.logSession) {
      const now = new Date();
      const score =
        typeof body.sessionAccuracyPercent === "number"
          ? Math.max(0, Math.min(100, Math.round(body.sessionAccuracyPercent)))
          : graded.scorePercent;

      await saveDailySession({
        languageId,
        resourceId: `practice-${question.skill.toLowerCase()}`,
        resourceTitle: `Adaptive Workbook (${question.level}) — ${question.topic}`,
        track: "Skill Support",
        skill: question.skill,
        level: question.level,
        durationMin: 15,
        date: getTodayIso(now),
        completedAt: now.toISOString(),
        quizScore: score,
        notes: `Adaptive workbook accuracy: ${score}%.`,
      });

      const raw = await fetchStudioData(languageId);
      const { snapshot, milestoneUpdates } = buildStudioSnapshot({
        storageMode: raw.storageMode,
        languages: raw.languages,
        resources: raw.resources,
        dailySessions: raw.dailySessions,
        mockTests: raw.mockTests,
        milestones: raw.milestones,
        unitProgress: raw.unitProgress,
      });

      if (milestoneUpdates.length > 0) {
        await persistMilestoneUpdates(milestoneUpdates);
      }
      unlockedMilestones = snapshot.newlyUnlockedMilestones ?? [];
    }

    return NextResponse.json(
      { ...graded, unlockedMilestones },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[POST /api/practice] Failed:", error);
    return NextResponse.json(
      { error: "Failed to grade practice response." },
      { status: 500, headers: NO_STORE }
    );
  }
}
