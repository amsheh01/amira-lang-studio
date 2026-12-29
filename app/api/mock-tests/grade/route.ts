import { NextRequest, NextResponse } from "next/server";
import {
  fetchStudioData,
  persistMilestoneUpdates,
  saveMockTest,
} from "@/lib/db";
import {
  DELF_EXAM_PAPERS,
  gradeFullDelfExam,
  OFFICIAL_PAST_PAPERS,
} from "@/lib/delf-exams";
import {
  buildStudioSnapshot,
  deriveWeakAreasFromScores,
  getTodayIso,
} from "@/lib/studio-engine";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  const safeExams = DELF_EXAM_PAPERS.map((exam) => ({
    id: exam.id,
    title: exam.title,
    level: exam.level,
    formatLabel: exam.formatLabel,
    estimatedMinutes: exam.estimatedMinutes,
    listening: exam.listening.map((doc) => ({
      id: doc.id,
      title: doc.title,
      context: doc.context,
      transcriptFr: doc.transcriptFr,
      questions: doc.questions.map((q) => ({
        id: q.id,
        prompt: q.prompt,
        options: q.options,
        points: q.points,
      })),
    })),
    reading: exam.reading.map((doc) => ({
      id: doc.id,
      title: doc.title,
      sourceLabel: doc.sourceLabel,
      passageFr: doc.passageFr,
      questions: doc.questions.map((q) => ({
        id: q.id,
        prompt: q.prompt,
        options: q.options,
        points: q.points,
      })),
    })),
    writing: exam.writing,
    speaking: exam.speaking,
  }));

  return NextResponse.json(
    { exams: safeExams, officialPastPapers: OFFICIAL_PAST_PAPERS },
    { status: 200, headers: NO_STORE }
  );
}

interface GradeExamPayload {
  examId: string;
  languageId?: string;
  listeningAnswers?: Record<string, number>;
  readingAnswers?: Record<string, number>;
  writingText?: string;
  speakingTranscript?: string;
  speakingInputMode?: "mic" | "text";
}

export async function POST(request: NextRequest) {
  let body: Partial<GradeExamPayload>;
  try {
    body = (await request.json()) as Partial<GradeExamPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const exam = DELF_EXAM_PAPERS.find((e) => e.id === body.examId);
  if (!exam) {
    return NextResponse.json({ error: "DELF exam paper not found." }, { status: 404 });
  }

  const languageId = body.languageId?.trim() || "fr";

  try {
    const report = gradeFullDelfExam({
      exam,
      listeningAnswers: body.listeningAnswers ?? {},
      readingAnswers: body.readingAnswers ?? {},
      writingText: body.writingText ?? "",
      speakingTranscript: body.speakingTranscript ?? "",
      speakingInputMode: body.speakingInputMode ?? "text",
    });

    const weakAreas = deriveWeakAreasFromScores(report.scores);
    const now = new Date();
    const date = getTodayIso(now);

    const savedMock = await saveMockTest({
      languageId,
      testName: `${exam.title} (Auto-Graded)`,
      level: exam.level,
      date,
      createdAt: now.toISOString(),
      scores: report.scores,
      totalScore: report.totalScore,
      passed: report.passed,
      weakAreas,
      notes: `Auto-graded DELF ${exam.level} simulation · Writing: ${report.writingReview.wordCount} mots · Speaking est. ${report.speakingReview.levelEstimate}.`,
    });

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

    return NextResponse.json(
      {
        report,
        mockTest: savedMock,
        snapshot,
      },
      { status: 201, headers: NO_STORE }
    );
  } catch (error) {
    console.error("[POST /api/mock-tests/grade] Failed:", error);
    return NextResponse.json(
      { error: "Failed to grade and save DELF exam." },
      { status: 500, headers: NO_STORE }
    );
  }
}
