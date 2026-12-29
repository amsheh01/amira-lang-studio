import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveDailySession,
} from "@/lib/db";
import {
  evaluateSpeakingResponse,
  SPEAKING_PROMPTS,
} from "@/lib/speaking-evaluator";
import { buildStudioSnapshot, getTodayIso } from "@/lib/studio-engine";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  return NextResponse.json(
    { prompts: SPEAKING_PROMPTS },
    { status: 200, headers: NO_STORE }
  );
}

interface SpeakingSubmitPayload {
  promptId: string;
  transcript: string;
  inputMode?: "mic" | "text";
  languageId?: string;
  logSession?: boolean;
}

export async function POST(request: NextRequest) {
  let body: Partial<SpeakingSubmitPayload>;
  try {
    body = (await request.json()) as Partial<SpeakingSubmitPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const transcript = body.transcript?.trim() ?? "";
  if (transcript.length < 12) {
    return NextResponse.json(
      {
        error:
          "Please record or type at least a short French sentence (12+ characters) for DELF evaluation.",
      },
      { status: 400 }
    );
  }

  const promptId = body.promptId?.trim() || SPEAKING_PROMPTS[0].id;
  const languageId = body.languageId?.trim() || "fr";
  const prompt =
    SPEAKING_PROMPTS.find((p) => p.id === promptId) ?? SPEAKING_PROMPTS[0];

  const evaluation = evaluateSpeakingResponse({
    promptId,
    transcript,
    inputMode: body.inputMode ?? "text",
  });

  let sessionLogged = false;
  let unlockedMilestones: string[] = [];

  try {
    if (body.logSession !== false) {
      const now = new Date();
      const quizEquivalent = Math.round((evaluation.overallScore / 25) * 100);

      await saveDailySession({
        languageId,
        resourceId: `speaking-${prompt.id}`,
        resourceTitle: `AI Speaking Partner — ${prompt.title}`,
        track: "Exam Prep",
        skill: "Speaking",
        level: prompt.level,
        durationMin: 15,
        date: getTodayIso(now),
        completedAt: now.toISOString(),
        quizScore: quizEquivalent,
        notes: `DELF Speaking evaluation: ${evaluation.overallScore}/25 (${evaluation.levelEstimate}).`,
      });
      sessionLogged = true;

      const raw = await fetchStudioData(languageId);
      const { snapshot, milestoneUpdates } = buildStudioSnapshot({
        storageMode: raw.storageMode,
        languages: raw.languages,
        resources: raw.resources,
        dailySessions: raw.dailySessions,
        mockTests: raw.mockTests,
        milestones: raw.milestones,
      });

      if (milestoneUpdates.length > 0) {
        await persistMilestoneUpdates(milestoneUpdates);
      }
      unlockedMilestones = snapshot.newlyUnlockedMilestones ?? [];
    }

    return NextResponse.json(
      {
        ...evaluation,
        sessionLogged,
        unlockedMilestones,
      },
      { status: 200, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[POST /api/speaking] Failed:", error);
    return NextResponse.json(
      { error: "Failed to evaluate speaking response." },
      { status: 500, headers: NO_STORE }
    );
  }
}
