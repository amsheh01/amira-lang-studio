import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveDailySession,
} from "@/lib/db";
import { buildStudioSnapshot, getTodayIso } from "@/lib/studio-engine";
import type { CefrLevel, ResourceTrack, Skill } from "@/lib/types";

const NO_STORE = { "Cache-Control": "no-store" };

interface CreateSessionPayload {
  languageId?: string;
  resourceId: string;
  resourceTitle: string;
  track?: ResourceTrack;
  skill: Skill;
  level?: CefrLevel;
  durationMin?: number;
  quizScore?: number | null;
  notes?: string;
}

export async function POST(request: NextRequest) {
  let body: Partial<CreateSessionPayload>;
  try {
    body = (await request.json()) as Partial<CreateSessionPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const languageId = body.languageId?.trim() || "fr";
  const resourceId = body.resourceId?.trim();
  const resourceTitle = body.resourceTitle?.trim();
  const skill = body.skill;

  if (!resourceId || !resourceTitle || !skill) {
    return NextResponse.json(
      { error: "resourceId, resourceTitle, and skill are required." },
      { status: 400 }
    );
  }

  const durationMin =
    typeof body.durationMin === "number" && Number.isFinite(body.durationMin)
      ? Math.max(1, Math.min(240, Math.round(body.durationMin)))
      : 25;

  const now = new Date();
  const todayIso = getTodayIso(now);

  try {
    const saved = await saveDailySession({
      languageId,
      resourceId,
      resourceTitle,
      track: body.track ?? "Core Track",
      skill,
      level: body.level ?? "B1",
      durationMin,
      date: todayIso,
      completedAt: now.toISOString(),
      quizScore:
        typeof body.quizScore === "number"
          ? Math.max(0, Math.min(100, Math.round(body.quizScore)))
          : null,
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
      todayIso,
    });

    if (milestoneUpdates.length > 0) {
      await persistMilestoneUpdates(milestoneUpdates);
    }

    return NextResponse.json(
      { session: saved, snapshot },
      { status: 201, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[POST /api/sessions] Failed:", error);
    return NextResponse.json(
      { error: "Failed to record daily session." },
      { status: 500, headers: NO_STORE }
    );
  }
}
