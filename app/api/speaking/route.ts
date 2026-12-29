import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveDailySession,
} from "@/lib/db";
import {
  evaluateSpeakingResponse,
  runConversationalTutorTurn,
  SPEAKING_PROMPTS,
  type ConversationTurn,
} from "@/lib/speaking-evaluator";
import { buildStudioSnapshot, getTodayIso } from "@/lib/studio-engine";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  return NextResponse.json(
    {
      prompts: SPEAKING_PROMPTS,
      geminiAudioEnabled: Boolean(process.env.GEMINI_API_KEY?.trim()),
    },
    { status: 200, headers: NO_STORE }
  );
}

interface SpeakingPayload {
  action?: "turn" | "finish";
  promptId: string;
  transcript: string;
  history?: ConversationTurn[];
  audioBase64?: string | null;
  audioMimeType?: string | null;
  speechConfidence?: number | null;
  inputMode?: "mic" | "text";
  languageId?: string;
  logSession?: boolean;
}

export async function POST(request: NextRequest) {
  let body: Partial<SpeakingPayload>;
  try {
    body = (await request.json()) as Partial<SpeakingPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const promptId = body.promptId?.trim() || SPEAKING_PROMPTS[0].id;
  const languageId = body.languageId?.trim() || "fr";
  const prompt =
    SPEAKING_PROMPTS.find((p) => p.id === promptId) ?? SPEAKING_PROMPTS[0];

  // --- LIVE CONVERSATIONAL TURN ---
  if (body.action === "turn") {
    const userText = body.transcript?.trim() ?? "";
    if (userText.length < 2 && !body.audioBase64) {
      return NextResponse.json(
        { error: "Speak or type a French reply first." },
        { status: 400 }
      );
    }

    try {
      const turnFeedback = await runConversationalTutorTurn({
        promptId: prompt.id,
        history: Array.isArray(body.history) ? body.history : [],
        userTranscript: userText || "(Voice audio clip)",
        audioBase64: body.audioBase64 ?? null,
        audioMimeType: body.audioMimeType ?? null,
        speechConfidence:
          typeof body.speechConfidence === "number"
            ? body.speechConfidence
            : null,
      });

      return NextResponse.json(turnFeedback, {
        status: 200,
        headers: NO_STORE,
      });
    } catch (error) {
      console.error("[POST /api/speaking turn] Failed:", error);
      return NextResponse.json(
        { error: "Failed to process conversation turn." },
        { status: 500, headers: NO_STORE }
      );
    }
  }

  // --- FINISH CONVERSATION & FULL DELF REPORT ---
  const transcript = body.transcript?.trim() ?? "";
  if (transcript.length < 10) {
    return NextResponse.json(
      {
        error:
          "Record or type at least one French sentence before generating your full DELF speaking report.",
      },
      { status: 400 }
    );
  }

  const evaluation = evaluateSpeakingResponse({
    promptId: prompt.id,
    transcript,
    inputMode: body.inputMode ?? "mic",
    speechConfidence:
      typeof body.speechConfidence === "number" ? body.speechConfidence : null,
    usedLiveAudioAI: Boolean(process.env.GEMINI_API_KEY?.trim()),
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
        notes: `Live French conversation: ${evaluation.overallScore}/25 · Accent ${evaluation.accentScore}/25 · Naturalness ${evaluation.naturalnessScore}/25.`,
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
        unitProgress: raw.unitProgress,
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
    console.error("[POST /api/speaking finish] Failed:", error);
    return NextResponse.json(
      { error: "Failed to evaluate speaking conversation." },
      { status: 500, headers: NO_STORE }
    );
  }
}
