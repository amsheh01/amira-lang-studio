"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Keyboard,
  ListChecks,
  Lock,
  RefreshCw,
  Sparkles,
  XCircle,
} from "lucide-react";
import type {
  CefrLevel,
  PracticeGradeResult,
  PracticeQuestionType,
  Skill,
} from "@/lib/types";

interface SafePracticeQuestion {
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

interface AdaptiveWorkbookProps {
  weakAreas: Skill[];
  unlockedLevels: CefrLevel[];
  currentLevel: CefrLevel;
  onOpenSpeakingStudio?: () => void;
  onProgressUpdated: (unlockedMilestones: string[]) => Promise<void>;
}

const FRENCH_ACCENTS = ["é", "è", "ê", "à", "ç", "ù", "ô", "î", "œ"];
const ALL_LEVELS: CefrLevel[] = ["A2", "B1", "B2"];
const SKILL_FILTERS: Array<Skill | "all"> = [
  "all",
  "Grammar",
  "Vocabulary",
  "Reading",
  "Writing",
  "Listening",
];

export default function AdaptiveWorkbook({
  weakAreas,
  unlockedLevels,
  currentLevel,
  onOpenSpeakingStudio,
  onProgressUpdated,
}: AdaptiveWorkbookProps) {
  const [skillFilter, setSkillFilter] = useState<Skill | "all">("all");
  const [levelFilter, setLevelFilter] = useState<CefrLevel | "unlocked">("unlocked");
  const [questions, setQuestions] = useState<SafePracticeQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [typedAnswer, setTypedAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<PracticeGradeResult | null>(null);
  const [scoresHistory, setScoresHistory] = useState<number[]>([]);
  const [completedDrill, setCompletedDrill] = useState(false);

  const loadQuestions = useCallback(
    async (filter: Skill | "all", lvl: CefrLevel | "unlocked" = levelFilter) => {
      setLoading(true);
      setResult(null);
      setSelectedOption("");
      setTypedAnswer("");
      setCurrentIndex(0);
      setScoresHistory([]);
      setCompletedDrill(false);

      try {
        const res = await fetch(
          `/api/practice?lang=fr&skill=${filter}&level=${lvl}`,
          { cache: "no-store" }
        );
        const data = await res.json();
        if (res.ok && Array.isArray(data.questions)) {
          setQuestions(data.questions);
        }
      } finally {
        setLoading(false);
      }
    },
    [levelFilter]
  );

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const res = await fetch("/api/practice?lang=fr&skill=all&level=unlocked", {
          cache: "no-store",
        });
        const data = await res.json();
        if (active && res.ok && Array.isArray(data.questions)) {
          setQuestions(data.questions);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void init();
    return () => {
      active = false;
    };
  }, []);

  const currentQuestion = questions[currentIndex] ?? null;

  const runningAccuracy =
    scoresHistory.length > 0
      ? Math.round(
          scoresHistory.reduce((acc, s) => acc + s, 0) / scoresHistory.length
        )
      : null;

  async function handleSubmitAnswer() {
    if (!currentQuestion || submitting) return;
    const answer =
      currentQuestion.type === "mcq" ? selectedOption : typedAnswer;
    if (!answer.trim()) return;

    setSubmitting(true);
    try {
      const isLast = currentIndex === questions.length - 1;
      const res = await fetch("/api/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: currentQuestion.id,
          answer,
          languageId: "fr",
          logSession: isLast || scoresHistory.length === 2,
          sessionAccuracyPercent: runningAccuracy ?? undefined,
        }),
      });
      const graded = (await res.json()) as PracticeGradeResult;
      if (res.ok) {
        setResult(graded);
        setScoresHistory((prev) => [...prev, graded.scorePercent]);
        if (graded.unlockedMilestones?.length > 0 || isLast) {
          await onProgressUpdated(graded.unlockedMilestones ?? []);
        }
      }
    } finally {
      setSubmitting(false);
    }
  }

  function handleNextQuestion() {
    if (currentIndex + 1 >= questions.length) {
      setCompletedDrill(true);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedOption("");
    setTypedAnswer("");
    setResult(null);
  }

  return (
    <div className="space-y-6 animate-atelier-in">
      {/* Adaptive Header & Weak-Area Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Level-Gated Adaptive Workbook · Current: {currentLevel}</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2]">
            Targeted French Practice
          </h1>
          <p className="text-xs text-[#F5EFF2]/60 mt-1">
            Strictly filtered to your unlocked Pathway levels (
            <span className="text-[#E091A6] font-medium">
              {unlockedLevels.join(" → ")}
            </span>
            ) — locked levels stay hidden until you pass them on the Pathway.
          </p>
        </div>

        {runningAccuracy !== null && (
          <div className="px-4 py-2.5 rounded-xl bg-[#1E1726] border border-[#F5EFF2]/10 text-right shrink-0">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#F5EFF2]/45">
              Drill Accuracy
            </p>
            <p className="font-editorial text-xl font-semibold text-[#E091A6] tabular-nums">
              {runningAccuracy}%
            </p>
          </div>
        )}
      </div>

      {/* Level Gating Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setLevelFilter("unlocked");
            void loadQuestions(skillFilter, "unlocked");
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            levelFilter === "unlocked"
              ? "bg-[#A882DD] text-[#14101A] font-semibold"
              : "bg-[#1E1726] text-[#F5EFF2]/75 border border-[#F5EFF2]/10 hover:border-[#A882DD]/45"
          }`}
        >
          Unlocked ({unlockedLevels.join("+")})
        </button>

        {ALL_LEVELS.map((lvl) => {
          const isUnlocked = unlockedLevels.includes(lvl);
          const isSelected = levelFilter === lvl;
          return (
            <button
              key={lvl}
              id={`workbook-level-${lvl}`}
              type="button"
              disabled={!isUnlocked}
              onClick={() => {
                setLevelFilter(lvl);
                void loadQuestions(skillFilter, lvl);
              }}
              title={
                isUnlocked
                  ? `Practice ${lvl} questions`
                  : `Complete the previous chapter on the Pathway map to unlock ${lvl}`
              }
              className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                !isUnlocked
                  ? "bg-[#181220] text-[#F5EFF2]/35 border border-[#F5EFF2]/8 cursor-not-allowed"
                  : isSelected
                    ? "bg-[#A882DD] text-[#14101A] font-semibold cursor-pointer"
                    : "bg-[#1E1726] text-[#F5EFF2]/75 border border-[#F5EFF2]/10 hover:border-[#A882DD]/45 cursor-pointer"
              }`}
            >
              {!isUnlocked && <Lock className="w-3 h-3" />}
              <span>{lvl}</span>
            </button>
          );
        })}
      </div>

      {/* Skill Filter Strip (Speaking uses Live AI Voice Studio instead of MCQ) */}
      <div className="flex flex-wrap items-center gap-2">
        {SKILL_FILTERS.map((sk) => {
          const isSelected = skillFilter === sk;
          const isWeak = sk !== "all" && weakAreas.includes(sk);
          return (
            <button
              key={sk}
              type="button"
              onClick={() => {
                setSkillFilter(sk);
                void loadQuestions(sk);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#E091A6] text-[#14101A] font-semibold"
                  : "bg-[#1E1726] text-[#F5EFF2]/70 border border-[#F5EFF2]/10 hover:border-[#E091A6]/40"
              }`}
            >
              {sk === "all" ? "Adaptive Mix" : sk}
              {isWeak && !isSelected && (
                <span className="ml-1.5 text-[10px] text-[#E091A6]">•</span>
              )}
            </button>
          );
        })}

        {onOpenSpeakingStudio && (
          <button
            type="button"
            onClick={onOpenSpeakingStudio}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#271F32] hover:bg-[#332744] text-[#E091A6] border border-[#E091A6]/35 inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Speaking → Live AI Voice</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Active Question Card */}
      {loading ? (
        <div className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 p-8 animate-pulse space-y-4">
          <div className="h-4 w-40 bg-[#2A2036] rounded" />
          <div className="h-7 w-3/4 bg-[#2A2036] rounded" />
          <div className="h-24 w-full bg-[#2A2036] rounded-xl" />
        </div>
      ) : completedDrill ? (
        <section className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/30 p-8 sm:p-10 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
            Adaptive Drill Complete
          </p>
          <h2 className="font-editorial text-3xl font-semibold text-[#F5EFF2]">
            {runningAccuracy ?? 100}% Accuracy
          </h2>
          <p className="text-sm text-[#F5EFF2]/65 max-w-md mx-auto">
            Your workbook score has been logged to Firestore and evaluated against your Auto CEFR A2/B1/B2 Pathway milestones.
          </p>
          <button
            type="button"
            onClick={() => void loadQuestions(skillFilter)}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-sm transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Start Fresh Adaptive Set</span>
          </button>
        </section>
      ) : currentQuestion ? (
        <section className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 p-7 sm:p-8 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] space-y-6">
          {/* Progress & Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F5EFF2]/8">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#A882DD]/18 text-[#A882DD] border border-[#A882DD]/30">
                {currentQuestion.type === "mcq" ? (
                  <>
                    <ListChecks className="w-3.5 h-3.5" />
                    Choose (MCQ)
                  </>
                ) : (
                  <>
                    <Keyboard className="w-3.5 h-3.5" />
                    Typing Exercise
                  </>
                )}
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#14101A] text-[#E091A6] border border-[#E091A6]/25">
                {currentQuestion.skill} · {currentQuestion.level}
              </span>
            </div>

            <span className="text-xs text-[#F5EFF2]/50 tabular-nums">
              Question {currentIndex + 1} of {questions.length}
            </span>
          </div>

          {/* Prompt */}
          <div className="space-y-3">
            <p className="text-xs text-[#F5EFF2]/45">
              {currentQuestion.sourceBook} · {currentQuestion.topic}
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-medium text-[#F5EFF2] leading-snug">
              {currentQuestion.prompt}
            </h2>
            {currentQuestion.frenchContext && (
              <blockquote className="rounded-xl bg-[#14101A] border border-[#F5EFF2]/10 px-5 py-4 text-base text-[#F5EFF2]/90 italic font-editorial leading-relaxed">
                {currentQuestion.frenchContext}
              </blockquote>
            )}
          </div>

          {/* MCQ Options OR Typing Input */}
          {currentQuestion.type === "mcq" && currentQuestion.options ? (
            <div className="grid grid-cols-1 gap-2.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const isCorrectHighlight =
                  result && option === result.expectedAnswer;
                const isWrongHighlight =
                  result && isSelected && !result.correct;

                return (
                  <button
                    key={option}
                    id={`practice-option-${idx}`}
                    type="button"
                    disabled={Boolean(result)}
                    onClick={() => setSelectedOption(option)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${
                      isCorrectHighlight
                        ? "bg-[#E091A6]/18 border-[#E091A6] text-[#F5EFF2]"
                        : isWrongHighlight
                          ? "bg-[#4A1C2A]/45 border-[#E091A6]/50 text-[#F5EFF2]/80"
                          : isSelected
                            ? "bg-[#2A2036] border-[#E091A6]/70 text-[#F5EFF2]"
                            : "bg-[#14101A]/75 border-[#F5EFF2]/10 text-[#F5EFF2]/80 hover:border-[#A882DD]/50"
                    }`}
                  >
                    <span>{option}</span>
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
                {FRENCH_ACCENTS.map((char) => (
                  <button
                    key={char}
                    type="button"
                    disabled={Boolean(result)}
                    onClick={() => setTypedAnswer((prev) => prev + char)}
                    className="w-7 h-7 rounded-md bg-[#14101A] hover:bg-[#2A2036] border border-[#F5EFF2]/12 text-xs text-[#F5EFF2] transition-colors cursor-pointer disabled:opacity-40"
                  >
                    {char}
                  </button>
                ))}
              </div>
              <input
                id="practice-typing-input"
                type="text"
                disabled={Boolean(result)}
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !result) {
                    void handleSubmitAnswer();
                  }
                }}
                placeholder="Tapez votre réponse en français..."
                className="w-full h-12 px-4 rounded-xl bg-[#14101A] border border-[#F5EFF2]/15 text-base text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6]"
              />
            </div>
          )}

          {/* Instant Grading Feedback */}
          {result && (
            <div
              role="status"
              className={`rounded-xl p-5 border space-y-2 animate-atelier-in ${
                result.correct
                  ? "bg-[#221A2E] border-[#E091A6]/45"
                  : "bg-[#291722] border-[#E091A6]/35"
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                {result.correct ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#E091A6]" />
                    <span className="text-[#E091A6]">
                      Exact ! ({result.scorePercent}%)
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-[#A882DD]" />
                    <span className="text-[#F5EFF2]">
                      Expected:{" "}
                      <span className="text-[#E091A6]">
                        {result.expectedAnswer}
                      </span>
                    </span>
                  </>
                )}
              </div>
              {result.accentNote && (
                <p className="text-xs text-[#A882DD]">{result.accentNote}</p>
              )}
              <p className="text-sm leading-relaxed text-[#F5EFF2]/80">
                {result.explanation}
              </p>
            </div>
          )}

          {/* Action Bar */}
          <div className="flex items-center justify-end gap-3 pt-2">
            {!result ? (
              <button
                id="check-practice-answer-btn"
                type="button"
                disabled={
                  submitting ||
                  (currentQuestion.type === "mcq"
                    ? !selectedOption
                    : !typedAnswer.trim())
                }
                onClick={() => void handleSubmitAnswer()}
                className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-45 text-[#14101A] font-semibold text-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {submitting ? "Grading..." : "Check Answer"}
              </button>
            ) : (
              <button
                id="next-practice-question-btn"
                type="button"
                onClick={handleNextQuestion}
                className="h-11 px-6 rounded-xl bg-[#A882DD] hover:bg-[#B491E5] text-[#14101A] font-semibold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {currentIndex + 1 >= questions.length
                    ? "Finish Drill"
                    : "Next Question"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}
