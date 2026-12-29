"use client";

import { useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  FastForward,
  GraduationCap,
  Keyboard,
  ListChecks,
  Lock,
  MapPin,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { PathwayStageStatus, PathwayState } from "@/lib/pathway-stages";
import type {
  CefrLevel,
  PracticeQuestionType,
  Skill,
  StudioSnapshot,
} from "@/lib/types";

interface SafeStageQuestion {
  id: string;
  type: PracticeQuestionType;
  skill: Skill;
  level: CefrLevel;
  topic: string;
  sourceBook: string;
  prompt: string;
  frenchContext?: string;
  options?: string[];
}

interface StageGradeResponse {
  stageId: string;
  passed: boolean;
  scorePercent: number;
  requiredScore: number;
  unlockedNextStage: string | null;
  itemResults: Array<{
    questionId: string;
    prompt: string;
    correct: boolean;
    accentNote?: string;
    userAnswer: string;
    expectedAnswer: string;
    explanation: string;
    scorePercent: number;
  }>;
  snapshot: StudioSnapshot;
}

interface PathwayMapProps {
  pathway: PathwayState;
  onSnapshotUpdated: (snapshot: StudioSnapshot, message?: string) => void;
  onLaunchExamStage: (examPaperId: string) => void;
}

const CHAPTERS: Array<{
  level: CefrLevel;
  label: string;
  title: string;
  description: string;
}> = [
  {
    level: "A2",
    label: "Chapter 1 · A2",
    title: "A2 Foundation Bridge",
    description:
      "Consolidate past/future tenses, 1jour1actu comprehension, and core connectors to unlock B1.",
  },
  {
    level: "B1",
    label: "Chapter 2 · B1",
    title: "DELF B1 Independence",
    description:
      "Master Édito B1, Subjonctif, TV5MONDE listening, and pass the DELF B1 Exam to unlock B2.",
  },
  {
    level: "B2",
    label: "Chapter 3 · B2",
    title: "DELF B2 Mastery",
    description:
      "Editorial critique, formal register, persuasive debate, and the DELF B2 Certification Exam.",
  },
];

const FRENCH_ACCENTS = ["é", "è", "ê", "à", "ç", "ù", "ô", "î", "œ"];

export default function PathwayMap({
  pathway,
  onSnapshotUpdated,
  onLaunchExamStage,
}: PathwayMapProps) {
  const [activeQuizStage, setActiveQuizStage] = useState<{
    stage: PathwayStageStatus;
    isPlacementSkip: boolean;
    requiredScore: number;
    questions: SafeStageQuestion[];
  } | null>(null);
  const [loadingStageId, setLoadingStageId] = useState<string | null>(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [gradeReport, setGradeReport] = useState<StageGradeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const currentStage =
    pathway.stages.find((s) => s.id === pathway.activeStageId) ??
    pathway.stages[0];

  async function openStage(stage: PathwayStageStatus, isPlacementSkip = false) {
    if (!isPlacementSkip && stage.status === "locked") return;

    if (stage.kind === "exam" && stage.examPaperId) {
      onLaunchExamStage(stage.examPaperId);
      return;
    }

    setError(null);
    setLoadingStageId(stage.id);
    setGradeReport(null);
    setAnswers({});
    setQuestionIdx(0);

    try {
      const qs = new URLSearchParams({ stageId: stage.id, lang: "fr" });
      if (isPlacementSkip) qs.set("placement", "true");
      const res = await fetch(`/api/pathway/submit?${qs.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to open stage.");
        return;
      }
      setActiveQuizStage({
        stage,
        isPlacementSkip,
        requiredScore: data.stage?.passScore ?? stage.passScore,
        questions: data.questions ?? [],
      });
    } catch {
      setError("Network error while opening stage.");
    } finally {
      setLoadingStageId(null);
    }
  }

  async function handleSubmitStageQuiz() {
    if (!activeQuizStage || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/pathway/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stageId: activeQuizStage.stage.id,
          languageId: "fr",
          answers,
          isPlacementSkip: activeQuizStage.isPlacementSkip,
        }),
      });
      const data = (await res.json()) as StageGradeResponse & { error?: string };
      if (!res.ok) {
        setError(data.error || "Failed to grade stage quiz.");
        return;
      }
      setGradeReport(data);
      if (data.snapshot) {
        onSnapshotUpdated(
          data.snapshot,
          data.passed && data.unlockedNextStage
            ? `Stage passed (${data.scorePercent}%) — unlocked "${data.unlockedNextStage}"!`
            : undefined
        );
      }
    } catch {
      setError("Network error while grading stage.");
    } finally {
      setSubmitting(false);
    }
  }

  // ==================== IN-PLACE STAGE QUIZ RUNNER ====================
  if (activeQuizStage) {
    if (gradeReport) {
      return (
        <section
          id="pathway-stage-result"
          className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/45 p-6 sm:p-8 space-y-6 animate-atelier-in shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#F5EFF2]/10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {gradeReport.passed
                  ? "Stage Cleared & Saved to Firestore"
                  : "Keep Practicing — Almost There"}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2] mt-1">
                {activeQuizStage.isPlacementSkip
                  ? "A2 → B1 Placement Checkpoint"
                  : `Stage ${activeQuizStage.stage.order}: ${activeQuizStage.stage.title}`}
              </h2>
              {gradeReport.passed && gradeReport.unlockedNextStage && (
                <p className="text-sm text-[#E091A6] mt-1.5 font-medium">
                  Unlocked next stage: {gradeReport.unlockedNextStage}
                </p>
              )}
              {!gradeReport.passed && (
                <p className="text-xs text-[#F5EFF2]/65 mt-1">
                  You need at least <strong>{gradeReport.requiredScore}%</strong> to unlock the next stage. Review the explanations below and retry!
                </p>
              )}
            </div>

            <div className="px-5 py-3 rounded-xl bg-[#14101A] border border-[#E091A6]/35 text-right">
              <p className="text-[10px] uppercase tracking-wider text-[#F5EFF2]/50">
                Stage Score
              </p>
              <p className="font-editorial text-3xl font-semibold text-[#E091A6] tabular-nums">
                {gradeReport.scorePercent}%
              </p>
              <p className="text-[10px] text-[#F5EFF2]/45">
                Pass target: {gradeReport.requiredScore}%
              </p>
            </div>
          </div>

          {/* Item-by-item Review */}
          <div className="space-y-3">
            {gradeReport.itemResults.map((item, idx) => (
              <div
                key={item.questionId}
                className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/10 p-4 space-y-1.5"
              >
                <div className="flex items-start gap-2.5">
                  {item.correct ? (
                    <CheckCircle2 className="w-4 h-4 text-[#E091A6] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#A882DD] shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 text-xs">
                    <p className="text-[#F5EFF2] font-medium">
                      Q{idx + 1}: {item.prompt}
                    </p>
                    <p className="text-[#F5EFF2]/65">
                      Your answer:{" "}
                      <span className="text-[#F5EFF2]">
                        {item.userAnswer || "(empty)"}
                      </span>
                      {!item.correct && (
                        <>
                          {" "}
                          · Expected:{" "}
                          <span className="text-[#E091A6] font-medium">
                            {item.expectedAnswer}
                          </span>
                        </>
                      )}
                    </p>
                    {item.accentNote && (
                      <p className="text-[#A882DD]">{item.accentNote}</p>
                    )}
                    <p className="text-[#F5EFF2]/75 leading-relaxed">
                      {item.explanation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            {!gradeReport.passed && (
              <button
                type="button"
                onClick={() =>
                  void openStage(
                    activeQuizStage.stage,
                    activeQuizStage.isPlacementSkip
                  )
                }
                className="h-11 px-5 rounded-xl bg-[#271F32] hover:bg-[#322742] border border-[#E091A6]/35 text-[#F5EFF2] text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retry Stage</span>
              </button>
            )}
            <button
              id="back-to-pathway-map-btn"
              type="button"
              onClick={() => {
                setActiveQuizStage(null);
                setGradeReport(null);
              }}
              className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Return to Pathway Map</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      );
    }

    const q = activeQuizStage.questions[questionIdx];
    const currentAnswer = q ? (answers[q.id] ?? "") : "";
    const isLast = questionIdx === activeQuizStage.questions.length - 1;

    return (
      <section
        id="pathway-stage-quiz"
        className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/40 p-6 sm:p-8 space-y-6 animate-atelier-in shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F5EFF2]/10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
              {activeQuizStage.isPlacementSkip
                ? "A2 → B1 Placement Test (Need ≥ 80%)"
                : `Stage ${activeQuizStage.stage.order} · ${activeQuizStage.stage.chapter} (Pass ≥ ${activeQuizStage.requiredScore}%)`}
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#F5EFF2]">
              {activeQuizStage.stage.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setActiveQuizStage(null)}
            className="h-9 px-3 rounded-lg bg-[#14101A] hover:bg-[#261E31] border border-[#F5EFF2]/10 text-xs text-[#F5EFF2]/70 cursor-pointer"
          >
            Back to Map
          </button>
        </div>

        {/* Question Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#F5EFF2]/55">
            <span className="inline-flex items-center gap-1.5 text-[#A882DD] font-medium">
              {q?.type === "mcq" ? (
                <>
                  <ListChecks className="w-3.5 h-3.5" />
                  Choose (MCQ)
                </>
              ) : (
                <>
                  <Keyboard className="w-3.5 h-3.5" />
                  Typing
                </>
              )}
            </span>
            <span className="tabular-nums">
              Question {questionIdx + 1} of {activeQuizStage.questions.length}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[#14101A] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${((questionIdx + 1) / Math.max(1, activeQuizStage.questions.length)) * 100}%`,
                background: "linear-gradient(90deg, #A882DD 0%, #E091A6 100%)",
              }}
            />
          </div>
        </div>

        {q && (
          <div className="space-y-4">
            <p className="text-xs text-[#F5EFF2]/45">
              {q.sourceBook} · {q.topic}
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl text-[#F5EFF2] leading-snug">
              {q.prompt}
            </h3>
            {q.frenchContext && (
              <blockquote className="rounded-xl bg-[#14101A] border border-[#F5EFF2]/10 px-5 py-4 font-editorial italic text-base text-[#F5EFF2]/90">
                {q.frenchContext}
              </blockquote>
            )}

            {q.type === "mcq" && q.options ? (
              <div className="grid grid-cols-1 gap-2.5">
                {q.options.map((opt, idx) => {
                  const selected = currentAnswer === opt;
                  return (
                    <button
                      key={opt}
                      id={`stage-q-opt-${idx}`}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                      }
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        selected
                          ? "bg-[#2A2036] border-[#E091A6] text-[#F5EFF2]"
                          : "bg-[#14101A]/75 border-[#F5EFF2]/10 text-[#F5EFF2]/80 hover:border-[#A882DD]/45"
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="text-[11px] font-mono text-[#F5EFF2]/40">
                        {String.fromCharCode(65 + idx)}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-[#F5EFF2]/45 mr-1">
                    Accents:
                  </span>
                  {FRENCH_ACCENTS.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [q.id]: `${prev[q.id] ?? ""}${ch}`,
                        }))
                      }
                      className="w-7 h-7 rounded bg-[#14101A] hover:bg-[#2A2036] border border-[#F5EFF2]/12 text-xs text-[#F5EFF2] cursor-pointer"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
                <input
                  id="stage-q-typing-input"
                  type="text"
                  value={currentAnswer}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  placeholder="Tapez votre réponse en français..."
                  className="w-full h-12 px-4 rounded-xl bg-[#14101A] border border-[#F5EFF2]/15 text-base text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6]"
                />
              </div>
            )}
          </div>
        )}

        {error && <p className="text-xs text-[#E091A6]">{error}</p>}

        <div className="flex items-center justify-between pt-2 border-t border-[#F5EFF2]/8">
          <button
            type="button"
            disabled={questionIdx === 0}
            onClick={() => setQuestionIdx((i) => Math.max(0, i - 1))}
            className="h-10 px-4 rounded-xl bg-[#14101A] disabled:opacity-40 text-xs text-[#F5EFF2] cursor-pointer disabled:cursor-not-allowed"
          >
            Previous
          </button>

          {!isLast ? (
            <button
              id="stage-next-q-btn"
              type="button"
              disabled={!currentAnswer.trim()}
              onClick={() => setQuestionIdx((i) => i + 1)}
              className="h-10 px-5 rounded-xl bg-[#A882DD] hover:bg-[#B491E5] disabled:opacity-40 text-[#14101A] font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Next Question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              id="stage-submit-quiz-btn"
              type="button"
              disabled={submitting || !currentAnswer.trim()}
              onClick={() => void handleSubmitStageQuiz()}
              className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-45 text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {submitting ? "Grading Stage..." : "Submit & Unlock Next"}
              </span>
            </button>
          )}
        </div>
      </section>
    );
  }

  // ==================== VISUAL DUOLINGO-STYLE PATHWAY MAP ====================
  const b1Unlocked = pathway.unlockedLevels.includes("B1");
  const a2CheckpointStage = pathway.stages.find((s) => s.id === "stage-a2-3");

  return (
    <div id="pathway-map-view" className="space-y-8 animate-atelier-in">
      {/* Hero Progress Banner ("You Are Here") */}
      <section className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/30 p-6 sm:p-7 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2.5 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
            <Compass className="w-3.5 h-3.5" />
            <span>Guided French Pathway · A2 → B1 → B2</span>
          </div>

          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2]">
            Current Level:{" "}
            <span className="text-[#E091A6]">{pathway.currentLevel}</span>
            <span className="text-[#F5EFF2]/45 text-lg sm:text-xl font-normal ml-2">
              · Stage {currentStage.order} of {pathway.totalStageCount}
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-[#F5EFF2]/65 max-w-xl">
            Complete each stage in order (≥ {currentStage.passScore}
            {currentStage.kind === "exam" ? "/100" : "%"}) to unlock the next one. Higher levels stay strictly locked until you earn them — zero premature B2 questions.
          </p>

          {/* Overall Pathway Progress Bar */}
          <div className="pt-1 max-w-md space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-[#F5EFF2]/55 tabular-nums">
              <span>
                Unlocked levels:{" "}
                <strong className="text-[#E091A6]">
                  {pathway.unlockedLevels.join(" → ")}
                </strong>
              </span>
              <span>
                {pathway.completedStageCount}/{pathway.totalStageCount} stages (
                {pathway.overallPercent}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#14101A] overflow-hidden border border-[#F5EFF2]/8">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.max(4, pathway.overallPercent)}%`,
                  background: "linear-gradient(90deg, #A882DD 0%, #E091A6 100%)",
                }}
              />
            </div>
          </div>
        </div>

        <button
          id="continue-current-stage-btn"
          type="button"
          onClick={() => void openStage(currentStage)}
          disabled={loadingStageId === currentStage.id}
          className="h-12 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>
            {loadingStageId === currentStage.id
              ? "Opening..."
              : `Continue Stage ${currentStage.order}`}
          </span>
        </button>
      </section>

      {error && (
        <p role="alert" className="text-xs text-[#E091A6] px-1">
          {error}
        </p>
      )}

      {/* Chapters & Stepping-Stone Stages */}
      <div className="space-y-10">
        {CHAPTERS.map((chapter) => {
          const chapterStages = pathway.stages.filter(
            (s) => s.chapter === chapter.level
          );
          const isChapterUnlocked = pathway.unlockedLevels.includes(chapter.level);
          const chapterDone = chapterStages.filter(
            (s) => s.status === "completed"
          ).length;

          return (
            <section
              key={chapter.level}
              id={`pathway-chapter-${chapter.level}`}
              className="space-y-5"
            >
              {/* Chapter Banner */}
              <div
                className={`rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isChapterUnlocked
                    ? "bg-[#231A2E] border-[#E091A6]/35"
                    : "bg-[#191321]/90 border-[#F5EFF2]/8"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                        isChapterUnlocked
                          ? "bg-[#E091A6] text-[#14101A]"
                          : "bg-[#14101A] text-[#F5EFF2]/50 border border-[#F5EFF2]/12"
                      }`}
                    >
                      {chapter.label}
                    </span>
                    {isChapterUnlocked ? (
                      <span className="text-[11px] font-medium text-[#E091A6] tabular-nums">
                        {chapterDone}/{chapterStages.length} completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A882DD]">
                        <Lock className="w-3 h-3" />
                        Locked until previous chapter is cleared
                      </span>
                    )}
                  </div>
                  <h2 className="font-editorial text-xl font-semibold text-[#F5EFF2]">
                    {chapter.title}
                  </h2>
                  <p className="text-xs text-[#F5EFF2]/60">
                    {chapter.description}
                  </p>
                </div>

                {/* Duolingo-style Jump to B1 Placement Test option */}
                {chapter.level === "B1" && !b1Unlocked && a2CheckpointStage && (
                  <button
                    id="jump-to-b1-placement-btn"
                    type="button"
                    onClick={() => void openStage(a2CheckpointStage, true)}
                    className="h-10 px-4 rounded-xl bg-[#A882DD]/20 hover:bg-[#A882DD]/32 border border-[#A882DD]/45 text-[#F5EFF2] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <FastForward className="w-3.5 h-3.5 text-[#E091A6]" />
                    <span>Jump to B1 (A2 Test ≥ 80%)</span>
                  </button>
                )}
              </div>

              {/* Winding Stepping-Stone Stage Path */}
              <div className="relative flex flex-col items-center space-y-4 py-1">
                {chapterStages.map((stage, idx) => {
                  const isCompleted = stage.status === "completed";
                  const isCurrent = stage.status === "current";
                  const isLocked = stage.status === "locked";

                  // Gentle Duolingo-style S-curve offset on desktop
                  const offsets = [
                    "md:-translate-x-10",
                    "md:translate-x-10",
                    "md:-translate-x-6",
                    "md:translate-x-8",
                    "md:translate-x-0",
                  ];
                  const offsetClass = offsets[idx % offsets.length];

                  return (
                    <div
                      key={stage.id}
                      className={`relative w-full max-w-xl flex flex-col items-center ${offsetClass}`}
                    >
                      {/* Connector stem from previous stage */}
                      {idx > 0 && (
                        <div
                          className={`w-0.5 h-5 -mt-4 mb-1 ${
                            isCompleted || isCurrent
                              ? "bg-[#E091A6]/70"
                              : "border-l border-dashed border-[#F5EFF2]/18"
                          }`}
                          aria-hidden="true"
                        />
                      )}

                      <div
                        id={`pathway-node-${stage.id}`}
                        className={`w-full rounded-2xl p-4 sm:p-5 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                          isCurrent
                            ? "bg-[#261D33] border-[#E091A6] shadow-[0_0_0_1px_rgba(224,145,166,0.35),0_18px_40px_-20px_rgba(224,145,166,0.35)]"
                            : isCompleted
                              ? "bg-[#1E1726] border-[#A882DD]/40"
                              : "bg-[#181220]/75 border-[#F5EFF2]/8 opacity-65"
                        }`}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          {/* Medallion Node */}
                          <div
                            className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border-2 ${
                              isCurrent
                                ? "bg-[#E091A6] border-[#F5EFF2]/70 text-[#14101A]"
                                : isCompleted
                                  ? "bg-[#A882DD]/22 border-[#A882DD] text-[#E091A6]"
                                  : "bg-[#14101A] border-[#F5EFF2]/15 text-[#F5EFF2]/35"
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : isLocked ? (
                              <Lock className="w-4 h-4" />
                            ) : stage.kind === "exam" ? (
                              <GraduationCap className="w-5 h-5" />
                            ) : (
                              <Award className="w-5 h-5" />
                            )}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-0.5">
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#F5EFF2]/45">
                                Stage {stage.order} · {stage.skill}
                              </span>
                              {isCurrent && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E091A6] text-[#14101A]">
                                  <MapPin className="w-2.5 h-2.5" />
                                  YOU ARE HERE
                                </span>
                              )}
                              {isCompleted && stage.bestScore !== null && (
                                <span className="text-[10px] font-semibold text-[#E091A6]">
                                  Cleared · {stage.bestScore}
                                  {stage.kind === "exam" ? "/100" : "%"}
                                </span>
                              )}
                            </div>

                            <h3 className="font-editorial text-base sm:text-lg font-semibold text-[#F5EFF2] leading-snug">
                              {stage.title}
                            </h3>
                            <p className="text-xs text-[#F5EFF2]/60 mt-0.5">
                              {isLocked && stage.lockReason
                                ? stage.lockReason
                                : stage.subtitle}
                            </p>
                          </div>
                        </div>

                        {/* Stage Action */}
                        <div className="shrink-0 flex sm:justify-end">
                          {isLocked ? (
                            <span className="h-9 px-3.5 rounded-xl bg-[#14101A] border border-[#F5EFF2]/10 text-[11px] font-medium text-[#F5EFF2]/40 inline-flex items-center gap-1.5">
                              <Lock className="w-3 h-3" />
                              Locked
                            </span>
                          ) : (
                            <button
                              id={`open-stage-${stage.id}`}
                              type="button"
                              disabled={loadingStageId === stage.id}
                              onClick={() => void openStage(stage)}
                              className={`h-9 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                                isCurrent
                                  ? "bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A]"
                                  : "bg-[#271F32] hover:bg-[#332744] text-[#F5EFF2] border border-[#A882DD]/40"
                              }`}
                            >
                              <span>
                                {loadingStageId === stage.id
                                  ? "Loading..."
                                  : stage.kind === "exam"
                                    ? isCompleted
                                      ? "Retake Exam"
                                      : "Take Graduation Exam"
                                    : isCompleted
                                      ? "Review"
                                      : "Start Stage"}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
