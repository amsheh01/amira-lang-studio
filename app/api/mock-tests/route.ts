import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveMockTest,
} from "@/lib/db";
import {
  buildStudioSnapshot,
  computeSkillTrends,
  deriveWeakAreasFromScores,
  getTodayIso,
  sortMockTestsDesc,
} from "@/lib/studio-engine";
import type { CefrLevel, DelfScores } from "@/lib/types";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const languageId = searchParams.get("lang") || "fr";

  try {
    const raw = await fetchStudioData(languageId);
    const mockTests = sortMockTestsDesc(raw.mockTests);
    const skillTrends = computeSkillTrends(mockTests);

    return NextResponse.json(
      { mockTests, skillTrends },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[GET /api/mock-tests] Failed:", error);
    return NextResponse.json(
      { error: "Failed to load mock tests." },
      { status: 500, headers: NO_STORE }
    );
  }
}

interface CreateMockTestPayload {
  languageId?: string;
  testName: string;
  level: CefrLevel;
  date?: string;
  scores: DelfScores;
  notes?: string;
}

function clampSectionScore(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.min(25, Math.round(num * 2) / 2));
}

export async function POST(request: NextRequest) {
  let body: Partial<CreateMockTestPayload>;
  try {
    body = (await request.json()) as Partial<CreateMockTestPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const testName = body.testName?.trim();
  if (!testName || !body.scores) {
    return NextResponse.json(
      { error: "testName and all four DELF section scores are required." },
      { status: 400 }
    );
  }

  const languageId = body.languageId?.trim() || "fr";
  const level: CefrLevel =
    body.level === "A2" || body.level === "B1" || body.level === "B2"
      ? body.level
      : "B1";

  const scores: DelfScores = {
    listening: clampSectionScore(body.scores.listening),
    reading: clampSectionScore(body.scores.reading),
    writing: clampSectionScore(body.scores.writing),
    speaking: clampSectionScore(body.scores.speaking),
  };

  const totalScore = Number(
    (
      scores.listening +
      scores.reading +
      scores.writing +
      scores.speaking
    ).toFixed(1)
  );

  // Official DELF pass criteria: >= 50/100 total and >= 5/25 in each section
  const passed =
    totalScore >= 50 &&
    scores.listening >= 5 &&
    scores.reading >= 5 &&
    scores.writing >= 5 &&
    scores.speaking >= 5;

  const weakAreas = deriveWeakAreasFromScores(scores);
  const now = new Date();
  const date =
    body.date && /^\d{4}-\d{2}-\d{2}$/.test(body.date)
      ? body.date
      : getTodayIso(now);

  try {
    const saved = await saveMockTest({
      languageId,
      testName,
      level,
      date,
      createdAt: now.toISOString(),
      scores,
      totalScore,
      passed,
      weakAreas,
      notes: body.notes?.trim() ?? "",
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

    return NextResponse.json(
      { mockTest: saved, snapshot },
      { status: 201, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[POST /api/mock-tests] Failed:", error);
    return NextResponse.json(
      { error: "Failed to log DELF mock test." },
      { status: 500, headers: NO_STORE }
    );
  }
}
