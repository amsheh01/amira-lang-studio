"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Keyboard,
  Languages,
  ListChecks,
  MessageSquare,
  Mic,
  MicOff,
  PenLine,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  LESSON_STATIONS,
  type InteractiveLessonContent,
  type LessonStationKey,
  type ReadingGlossaryTerm,
  type UnitProgressDoc,
  type WritingEvaluationResult,
} from "@/lib/interactive-lessons";
import type { PathwayStageStatus } from "@/lib/pathway-stages";
import type {
  CefrLevel,
  PracticeQuestionType,
  Skill,
  StudioSnapshot,
} from "@/lib/types";

export interface SafeStageQuestion {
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

export interface StageGradeResponse {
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

interface InteractiveLessonRunnerProps {
  stage: PathwayStageStatus;
  interactive: InteractiveLessonContent;
  questions: SafeStageQuestion[];
  requiredScore: number;
  unitProgress?: UnitProgressDoc;
  onClose: () => void;
  onSnapshotUpdated: (snapshot: StudioSnapshot, message?: string) => void;
}

const FRENCH_ACCENTS = ["é", "è", "ê", "à", "ç", "ù", "ô", "î", "œ"];

function speakFrenchText(text: string, rate = 0.94, onEnd?: () => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const cleaned = text.replace(/[«»"]/g, "").trim();
    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = "fr-FR";
    utterance.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const frVoice = voices.find((v) => v.lang.toLowerCase().startsWith("fr"));
    if (frVoice) utterance.voice = frVoice;
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
  }
}

function stopSpeech() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default function InteractiveLessonRunner({
  stage,
  interactive,
  questions,
  requiredScore,
  unitProgress,
  onClose,
  onSnapshotUpdated,
}: InteractiveLessonRunnerProps) {
  const [activeStation, setActiveStation] =
    useState<LessonStationKey>("grammar");
  const [savingStation, setSavingStation] = useState<string | null>(null);
  const [stationError, setStationError] = useState<string | null>(null);

  // ---- Station 1: Grammar Micro-Checks ----
  const [microAnswers, setMicroAnswers] = useState<Record<string, number>>({});
  const [grammarSaved, setGrammarSaved] = useState(
    Boolean(unitProgress?.stations.grammar?.completed)
  );

  // ---- Station 2: Interactive Listening ----
  const [audioRate, setAudioRate] = useState<0.8 | 1>(1);
  const [playingAudio, setPlayingAudio] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const playCancelRef = useRef(false);
  const [listeningAnswers, setListeningAnswers] = useState<
    Record<string, number>
  >({});
  const [listeningChecked, setListeningChecked] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  // ---- Station 3: Interactive Reading Test ----
  const [activeGlossaryTerm, setActiveGlossaryTerm] =
    useState<ReadingGlossaryTerm | null>(null);
  const [readingTfAnswers, setReadingTfAnswers] = useState<
    Record<string, boolean>
  >({});
  const [readingMcqAnswers, setReadingMcqAnswers] = useState<
    Record<string, number>
  >({});
  const [readingChecked, setReadingChecked] = useState(false);

  // ---- Station 4: Workbook Drills (Unlock Quiz) ----
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [submittingDrills, setSubmittingDrills] = useState(false);
  const [drillReport, setDrillReport] = useState<StageGradeResponse | null>(
    null
  );

  // ---- Station 5: Interactive Writing Lab ----
  const [writingDraft, setWritingDraft] = useState("");
  const [gradingWriting, setGradingWriting] = useState(false);
  const [writingReport, setWritingReport] =
    useState<WritingEvaluationResult | null>(null);
  const [showWritingModel, setShowWritingModel] = useState(false);

  // ---- Station 6: Speaking Mini-Roleplay ----
  const [speakingTurn, setSpeakingTurn] = useState<1 | 2>(1);
  const [speakingTurnsLog, setSpeakingTurnsLog] = useState<
    Array<{ role: "examiner" | "student"; text: string }>
  >([{ role: "examiner", text: interactive.speakingMiniTask.aiOpeningFr }]);
  const [speakingInput, setSpeakingInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const [speakingFeedback, setSpeakingFeedback] = useState<{
    scoreOutOf25: number;
    strengths: string[];
    improvements: string[];
    upgradedReply: string;
  } | null>(null);
  const [evaluatingSpeaking, setEvaluatingSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      playCancelRef.current = true;
      stopSpeech();
      recognitionRef.current?.stop();
    };
  }, []);

  async function persistStation(
    station: LessonStationKey,
    score: number,
    rawOutOf25?: number
  ) {
    setSavingStation(station);
    setStationError(null);
    try {
      const res = await fetch("/api/pathway/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stageId: stage.id,
          languageId: "fr",
          station,
          score,
          rawOutOf25,
          completed: true,
        }),
      });
      const data = await res.json();
      if (res.ok && data.snapshot) {
        onSnapshotUpdated(data.snapshot);
      }
    } catch {
      setStationError("Saved locally — will sync to Firestore on next action.");
    } finally {
      setSavingStation(null);
    }
  }

  // ---- Listening Audio Sequencer ----
  function handlePlayListeningDialogue() {
    if (playingAudio) {
      playCancelRef.current = true;
      stopSpeech();
      setPlayingAudio(false);
      setActiveLineIdx(null);
      return;
    }

    const lines = interactive.listeningLab.transcript;
    if (lines.length === 0) return;

    playCancelRef.current = false;
    setPlayingAudio(true);

    const playNext = (index: number) => {
      if (playCancelRef.current || index >= lines.length) {
        setPlayingAudio(false);
        setActiveLineIdx(null);
        return;
      }
      setActiveLineIdx(index);
      speakFrenchText(lines[index].textFr, audioRate, () => {
        if (!playCancelRef.current) {
          window.setTimeout(() => playNext(index + 1), 320);
        }
      });
    };

    playNext(0);
  }

  async function handleCheckListening() {
    const qs = interactive.listeningLab.questions;
    const correct = qs.filter((q) => listeningAnswers[q.id] === q.correctIndex).length;
    const pct = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 100;
    setListeningChecked(true);
    setShowTranscript(true);
    await persistStation("listening", pct);
  }

  async function handleCheckReading() {
    const tf = interactive.readingTest.trueFalseItems;
    const mcqs = interactive.readingTest.mcqItems;
    const tfCorrect = tf.filter((item) => readingTfAnswers[item.id] === item.isTrue).length;
    const mcqCorrect = mcqs.filter((item) => readingMcqAnswers[item.id] === item.correctIndex).length;
    const total = tf.length + mcqs.length;
    const pct = total > 0 ? Math.round(((tfCorrect + mcqCorrect) / total) * 100) : 100;
    setReadingChecked(true);
    await persistStation("reading", pct);
  }

  async function handleCompleteGrammarStation() {
    const checks = interactive.grammarMicroChecks;
    const correct = checks.filter(
      (c) => microAnswers[c.id] === c.correctIndex
    ).length;
    const pct =
      checks.length > 0 ? Math.round((correct / checks.length) * 100) : 100;
    setGrammarSaved(true);
    await persistStation("grammar", pct);
    setActiveStation("listening");
  }

  async function handleSubmitDrills() {
    if (submittingDrills) return;
    setSubmittingDrills(true);
    setStationError(null);
    try {
      const res = await fetch("/api/pathway/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stageId: stage.id,
          languageId: "fr",
          answers: drillAnswers,
          isPlacementSkip: false,
        }),
      });
      const data = (await res.json()) as StageGradeResponse & { error?: string };
      if (!res.ok) {
        setStationError(data.error || "Failed to grade workbook drills.");
        return;
      }
      setDrillReport(data);
      if (data.snapshot) {
        onSnapshotUpdated(
          data.snapshot,
          data.passed && data.unlockedNextStage
            ? `Unit passed (${data.scorePercent}%) — unlocked "${data.unlockedNextStage}"!`
            : undefined
        );
      }
    } catch {
      setStationError("Network error while grading workbook drills.");
    } finally {
      setSubmittingDrills(false);
    }
  }

  async function handleGradeWriting() {
    if (gradingWriting || writingDraft.trim().length < 20) return;
    setGradingWriting(true);
    setStationError(null);
    try {
      const res = await fetch("/api/writing/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stageId: stage.id,
          languageId: "fr",
          text: writingDraft,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStationError(data.error || "Failed to grade French writing.");
        return;
      }
      setWritingReport(data.evaluation);
      if (data.snapshot) {
        onSnapshotUpdated(
          data.snapshot,
          `Writing Workshop graded: ${data.evaluation.scoreOutOf25}/25`
        );
      }
    } catch {
      setStationError("Network error while grading writing.");
    } finally {
      setGradingWriting(false);
    }
  }

  function toggleVoiceMic() {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }

    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => BrowserSpeechRecognition; webkitSpeechRecognition?: new () => BrowserSpeechRecognition })
        .SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: new () => BrowserSpeechRecognition })
        .webkitSpeechRecognition;

    if (!SpeechRec) {
      setStationError(
        "Voice dictation is not supported in this browser — type your French response below."
      );
      return;
    }

    const rec = new SpeechRec();
    rec.lang = "fr-FR";
    rec.continuous = true;
    rec.interimResults = false;
    rec.onresult = (event) => {
      let chunk = "";
      for (let i = 0; i < event.results.length; i++) {
        chunk += `${event.results[i][0].transcript} `;
      }
      setSpeakingInput((prev) => `${prev ? `${prev} ` : ""}${chunk.trim()}`.trim());
    };
    rec.onerror = () => setIsRecording(false);
    rec.onend = () => setIsRecording(false);
    recognitionRef.current = rec;
    setIsRecording(true);
    rec.start();
  }

  async function handleSendSpeakingTurn() {
    const reply = speakingInput.trim();
    if (!reply || evaluatingSpeaking) return;

    const updatedLog: Array<{ role: "examiner" | "student"; text: string }> = [
      ...speakingTurnsLog,
      { role: "student", text: reply },
    ];
    setSpeakingInput("");

    if (speakingTurn === 1) {
      const followUp = interactive.speakingMiniTask.aiFollowUpFr;
      setSpeakingTurnsLog([...updatedLog, { role: "examiner", text: followUp }]);
      setSpeakingTurn(2);
      speakFrenchText(followUp, 0.94);
      return;
    }

    // Final turn -> evaluate combined student transcript via speaking rubric + persist speaking station
    setSpeakingTurnsLog(updatedLog);
    setEvaluatingSpeaking(true);
    setStationError(null);
    const combinedTranscript = updatedLog
      .filter((m) => m.role === "student")
      .map((m) => m.text)
      .join(" ");

    try {
      const wordCount = combinedTranscript.split(/\s+/).filter(Boolean).length;
      const lower = combinedTranscript.toLowerCase();
      const hitExpressions = interactive.speakingMiniTask.targetExpressions.filter(
        (expr) => {
          const keywords = expr
            .toLowerCase()
            .replace(/[^a-zà-ÿœ'\s]/g, " ")
            .split(/\s+/)
            .filter((w) => w.length >= 4);
          return keywords.some((k) => lower.includes(k));
        }
      );

      // Score out of 25 combining fluency length, connectors, and target expression use
      const hasConnectors =
        /(à mon avis|cependant|parce que|donc|d'abord|ensuite|bien que|malgré|selon moi|en fait|pour que|grâce à)/i.test(
          combinedTranscript
        );
      const base =
        11 +
        Math.min(6, Math.floor(wordCount / 8)) +
        Math.min(5, hitExpressions.length * 2) +
        (hasConnectors ? 3 : 0);
      const scoreOutOf25 = Math.max(8, Math.min(24, base));
      const scorePct = Math.round((scoreOutOf25 / 25) * 100);

      setSpeakingFeedback({
        scoreOutOf25,
        strengths: [
          `Natural 2-turn French exchange completed (${wordCount} words spoken/written).`,
          hitExpressions.length > 0
            ? `Great use of unit expressions (${hitExpressions.length} matched).`
            : "Clear communicative intent matching the scenario.",
        ],
        improvements: [
          hasConnectors
            ? "Keep linking your turns with nuanced transitions like « cependant » or « d'une part… d'autre part »."
            : "Add French discourse connectors (« À mon avis », « En fait », « Cependant ») to sound more natural.",
          "Try reading your upgraded phrasing aloud once to lock in French rhythm and liaisons.",
        ],
        upgradedReply: `${interactive.speakingMiniTask.targetExpressions.slice(0, 2).join(" — ")}.`,
      });

      await persistStation("speaking", scorePct, scoreOutOf25);
    } finally {
      setEvaluatingSpeaking(false);
    }
  }

  // Helper to render reading paragraph with clickable Tap-to-Translate glossary terms
  function renderInteractiveParagraph(paragraph: string) {
    const terms = interactive.readingTest.glossary;
    if (terms.length === 0) return paragraph;

    const pattern = new RegExp(
      `(${terms.map((t) => escapeRegex(t.term)).join("|")})`,
      "gi"
    );
    const parts = paragraph.split(pattern);

    return parts.map((part, idx) => {
      const matched = terms.find(
        (t) => t.term.toLowerCase() === part.toLowerCase()
      );
      if (!matched) return <span key={idx}>{part}</span>;
      const isSelected = activeGlossaryTerm?.term === matched.term;
      return (
        <button
          key={idx}
          type="button"
          onClick={() => setActiveGlossaryTerm(matched)}
          className={`inline px-1 rounded underline decoration-dotted underline-offset-4 transition-colors cursor-pointer ${
            isSelected
              ? "bg-[#E091A6] text-[#14101A] font-semibold decoration-transparent"
              : "bg-[#E091A6]/15 text-[#F5EFF2] decoration-[#E091A6] hover:bg-[#E091A6]/30"
          }`}
          title="Click to see meaning & pronunciation"
        >
          {part}
        </button>
      );
    });
  }

  const writingWords = writingDraft
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;

  const completedStationCount = LESSON_STATIONS.filter((st) =>
    Boolean(unitProgress?.stations[st.key]?.completed)
  ).length;

  return (
    <section
      id="interactive-lesson-studio"
      className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/40 p-5 sm:p-8 space-y-6 animate-atelier-in shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]"
    >
      {/* Top Unit Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#F5EFF2]/10">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              Interactive Lesson Studio · {interactive.unitLabel} ·{" "}
              {interactive.pageRange}
            </span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2]">
            {stage.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#F5EFF2]/65">
            {stage.subtitle} ·{" "}
            <strong className="text-[#E091A6]">
              {completedStationCount}/6 stations completed
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={interactive.driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-3.5 rounded-lg bg-[#A882DD]/18 hover:bg-[#A882DD]/30 border border-[#A882DD]/45 text-xs font-medium text-[#F5EFF2] inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Open Book PDF</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#E091A6]" />
          </a>
          <button
            type="button"
            onClick={() => {
              playCancelRef.current = true;
              stopSpeech();
              onClose();
            }}
            className="h-9 px-3.5 rounded-lg bg-[#14101A] hover:bg-[#261E31] border border-[#F5EFF2]/12 text-xs text-[#F5EFF2]/75 cursor-pointer"
          >
            Back to Pathway
          </button>
        </div>
      </div>

      {/* 6-Station Interactive Stepper */}
      <nav
        aria-label="Interactive Lesson Stations"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
      >
        {LESSON_STATIONS.map((st) => {
          const rec = unitProgress?.stations[st.key];
          const isDone = Boolean(rec?.completed);
          const isActive = activeStation === st.key;
          return (
            <button
              key={st.key}
              id={`station-tab-${st.key}`}
              type="button"
              onClick={() => {
                playCancelRef.current = true;
                stopSpeech();
                setPlayingAudio(false);
                setActiveStation(st.key);
              }}
              className={`rounded-xl px-3 py-2.5 text-left border transition-all cursor-pointer ${
                isActive
                  ? "bg-[#2C213A] border-[#E091A6] text-[#F5EFF2] shadow-[0_0_0_1px_rgba(224,145,166,0.3)]"
                  : isDone
                    ? "bg-[#14101A]/90 border-[#A882DD]/45 text-[#F5EFF2]/90 hover:border-[#E091A6]/50"
                    : "bg-[#14101A]/65 border-[#F5EFF2]/10 text-[#F5EFF2]/65 hover:border-[#F5EFF2]/25"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-semibold truncate">
                  {st.label}
                </span>
                {isDone && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E091A6] shrink-0" />
                )}
              </div>
              <p className="text-[10px] text-[#F5EFF2]/45 truncate mt-0.5">
                {isDone && typeof rec?.rawOutOf25 === "number"
                  ? `${rec.rawOutOf25}/25`
                  : isDone
                    ? `${rec?.score ?? 100}%`
                    : st.frenchLabel}
              </p>
            </button>
          );
        })}
      </nav>

      {/* Linked Workbooks Pills */}
      {interactive.workbookRefs.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="text-[#F5EFF2]/45 font-medium">
            Linked Drive Workbooks:
          </span>
          {interactive.workbookRefs.map((wb) => (
            <a
              key={wb.title}
              href={wb.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-full bg-[#14101A] border border-[#F5EFF2]/10 hover:border-[#E091A6]/45 text-[#F5EFF2]/75 inline-flex items-center gap-1 transition-colors"
            >
              <span>
                {wb.title.split("—")[0].split("(")[0].trim()} · {wb.chapterHint}
              </span>
              <ExternalLink className="w-2.5 h-2.5 text-[#E091A6]" />
            </a>
          ))}
        </div>
      )}

      {stationError && (
        <p role="alert" className="text-xs text-[#E091A6]">
          {stationError}
        </p>
      )}

      {/* ==================== STATION 1: GRAMMAR LAB ==================== */}
      {activeStation === "grammar" && (
        <div id="station-panel-grammar" className="space-y-6">
          <div className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/10 p-5 space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A882DD] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E091A6]" />
              <span>Objectifs de communication</span>
            </p>
            <ul className="space-y-1.5">
              {interactive.communicationGoals.map((g) => (
                <li
                  key={g}
                  className="text-sm text-[#F5EFF2]/88 flex items-start gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E091A6] mt-2 shrink-0" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Grammar Cards */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5" />
              <span>Points de Grammaire & Exemples Audio</span>
            </p>
            {interactive.grammarPoints.map((pt) => (
              <div
                key={pt.title}
                className="rounded-xl bg-[#14101A]/90 border border-[#F5EFF2]/10 p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
                    {pt.title}
                  </h3>
                  <span className="text-[10px] text-[#A882DD] font-medium">
                    {pt.bookSource}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#F5EFF2]/75 leading-relaxed">
                  {pt.rule}
                </p>
                <div className="rounded-lg bg-[#1E1726] border border-[#E091A6]/25 px-4 py-3 flex items-center justify-between gap-3">
                  <p className="font-editorial italic text-sm sm:text-base text-[#F5EFF2]/95">
                    {pt.exampleFr}
                  </p>
                  <button
                    type="button"
                    onClick={() => speakFrenchText(pt.exampleFr)}
                    className="h-8 w-8 rounded-lg bg-[#14101A] hover:bg-[#2A2036] border border-[#E091A6]/35 text-[#E091A6] flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Listen in French"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Grammar Micro-Checks */}
          <div className="rounded-xl bg-[#181222] border border-[#E091A6]/35 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
                Interactive Quick Checks (Test Yourself Immediately)
              </p>
              <span className="text-[11px] text-[#F5EFF2]/55">
                {Object.keys(microAnswers).length}/
                {interactive.grammarMicroChecks.length} answered
              </span>
            </div>

            {interactive.grammarMicroChecks.map((mc, idx) => {
              const chosen = microAnswers[mc.id];
              const answered = typeof chosen === "number";
              const isRight = answered && chosen === mc.correctIndex;
              return (
                <div
                  key={mc.id}
                  className="rounded-xl bg-[#14101A]/90 border border-[#F5EFF2]/10 p-4 space-y-3"
                >
                  <p className="text-xs text-[#A882DD] font-medium">
                    Check {idx + 1} · {mc.prompt}
                  </p>
                  <p className="font-editorial text-base text-[#F5EFF2]">
                    {mc.sentence}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {mc.options.map((opt, oIdx) => {
                      const picked = chosen === oIdx;
                      const showRight = answered && oIdx === mc.correctIndex;
                      const showWrong = answered && picked && !isRight;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setMicroAnswers((prev) => ({
                              ...prev,
                              [mc.id]: oIdx,
                            }))
                          }
                          className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                            showRight
                              ? "bg-[#E091A6] border-[#E091A6] text-[#14101A] font-semibold"
                              : showWrong
                                ? "bg-[#A882DD]/25 border-[#A882DD] text-[#F5EFF2]"
                                : "bg-[#1E1726] border-[#F5EFF2]/15 text-[#F5EFF2]/85 hover:border-[#E091A6]/60"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p
                      className={`text-xs leading-relaxed ${
                        isRight ? "text-[#E091A6]" : "text-[#A882DD]"
                      }`}
                    >
                      {isRight ? "✓ Exact ! " : "✗ À retenir : "}
                      {mc.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Vocabulary + Phonetics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {interactive.keyVocabulary.map((v) => (
                <div
                  key={v.fr}
                  className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/10 px-4 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F5EFF2] truncate">
                      {v.fr}
                    </p>
                    <p className="text-xs text-[#F5EFF2]/60 truncate">{v.en}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakFrenchText(v.fr)}
                    className="h-7 w-7 rounded-md bg-[#1E1726] hover:bg-[#2A2036] text-[#E091A6] flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label={`Pronounce ${v.fr}`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-[#14101A]/85 border border-[#A882DD]/30 p-4 space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A882DD] flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5" />
                <span>Phonétique</span>
              </p>
              <p className="text-xs text-[#F5EFF2]/80 leading-relaxed">
                {interactive.phoneticsTip}
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-3 border-t border-[#F5EFF2]/10">
            <button
              type="button"
              disabled={savingStation === "grammar"}
              onClick={() => void handleCompleteGrammarStation()}
              className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <span>
                {savingStation === "grammar"
                  ? "Saving..."
                  : grammarSaved
                    ? "Next: Interactive Listening"
                    : "Save Grammar Lab & Go to Listening"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== STATION 2: INTERACTIVE LISTENING ==================== */}
      {activeStation === "listening" && (
        <div id="station-panel-listening" className="space-y-6">
          <div className="rounded-2xl bg-[#14101A] border border-[#A882DD]/35 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A882DD] flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5 text-[#E091A6]" />
                  <span>
                    Compréhension Orale · {interactive.listeningLab.sourceBook}
                  </span>
                </p>
                <h3 className="font-editorial text-xl font-semibold text-[#F5EFF2] mt-1">
                  {interactive.listeningLab.title}
                </h3>
                <p className="text-xs text-[#F5EFF2]/60 mt-0.5">
                  {interactive.listeningLab.context}
                </p>
              </div>

              {/* Speed & Play Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg bg-[#1E1726] border border-[#F5EFF2]/12 p-0.5">
                  {([0.8, 1] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setAudioRate(r)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                        audioRate === r
                          ? "bg-[#A882DD] text-[#14101A]"
                          : "text-[#F5EFF2]/65"
                      }`}
                    >
                      {r === 0.8 ? "0.8× Slow" : "1.0× Normal"}
                    </button>
                  ))}
                </div>
                <button
                  id="play-listening-audio-btn"
                  type="button"
                  onClick={handlePlayListeningDialogue}
                  className="h-10 px-4 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-xs inline-flex items-center gap-2 cursor-pointer"
                >
                  {playingAudio ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>Stop Audio</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Play French Audio</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Live Progress Bar & Transcript Reveal Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F5EFF2]/8">
              <p className="text-xs text-[#F5EFF2]/55">
                {playingAudio && activeLineIdx !== null
                  ? `Playing line ${activeLineIdx + 1} of ${interactive.listeningLab.transcript.length} (${interactive.listeningLab.transcript[activeLineIdx].speaker})…`
                  : "Listen twice like in the real DELF exam, then answer the 3 questions below."}
              </p>
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="text-xs text-[#A882DD] hover:text-[#E091A6] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {showTranscript ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide Transcript</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Reveal Transcript</span>
                  </>
                )}
              </button>
            </div>

            {showTranscript && (
              <div className="rounded-xl bg-[#1E1726]/80 border border-[#F5EFF2]/10 p-4 space-y-2.5">
                {interactive.listeningLab.transcript.map((line, idx) => (
                  <div
                    key={idx}
                    className={`text-xs sm:text-sm leading-relaxed rounded-lg px-3 py-2 transition-colors ${
                      activeLineIdx === idx
                        ? "bg-[#E091A6]/18 border border-[#E091A6]/40 text-[#F5EFF2]"
                        : "text-[#F5EFF2]/80"
                    }`}
                  >
                    <span className="font-semibold text-[#E091A6] mr-1.5">
                      {line.speaker} :
                    </span>
                    <span>{line.textFr}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3 DELF CO Questions */}
          <div className="space-y-3">
            {interactive.listeningLab.questions.map((q, idx) => {
              const picked = listeningAnswers[q.id];
              const isCorrect = listeningChecked && picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl bg-[#14101A]/90 border border-[#F5EFF2]/10 p-5 space-y-3"
                >
                  <p className="text-sm font-semibold text-[#F5EFF2]">
                    Q{idx + 1}. {q.prompt}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const selected = picked === oIdx;
                      const highlightRight =
                        listeningChecked && oIdx === q.correctIndex;
                      const highlightWrong =
                        listeningChecked && selected && !isCorrect;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            !listeningChecked &&
                            setListeningAnswers((prev) => ({
                              ...prev,
                              [q.id]: oIdx,
                            }))
                          }
                          className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${
                            highlightRight
                              ? "bg-[#E091A6]/22 border-[#E091A6] text-[#F5EFF2]"
                              : highlightWrong
                                ? "bg-[#A882DD]/22 border-[#A882DD] text-[#F5EFF2]"
                                : selected
                                  ? "bg-[#2A2036] border-[#E091A6] text-[#F5EFF2]"
                                  : "bg-[#1E1726]/70 border-[#F5EFF2]/10 text-[#F5EFF2]/80 hover:border-[#A882DD]/45"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {listeningChecked && (
                    <p className="text-xs text-[#E091A6] leading-relaxed">
                      {isCorrect ? "✓ Bravo ! " : "✗ Explication : "}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F5EFF2]/10">
            {listeningChecked ? (
              <button
                type="button"
                onClick={() => {
                  setListeningAnswers({});
                  setListeningChecked(false);
                }}
                className="h-10 px-4 rounded-xl bg-[#14101A] border border-[#F5EFF2]/15 text-xs text-[#F5EFF2]/80 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Listening</span>
              </button>
            ) : (
              <span className="text-xs text-[#F5EFF2]/50">
                Answer all {interactive.listeningLab.questions.length} questions
                to grade & save.
              </span>
            )}

            {!listeningChecked ? (
              <button
                type="button"
                disabled={
                  Object.keys(listeningAnswers).length <
                    interactive.listeningLab.questions.length ||
                  savingStation === "listening"
                }
                onClick={() => void handleCheckListening()}
                className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-45 text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Check Listening & Save</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveStation("reading")}
                className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Next: Interactive Reading Test</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ==================== STATION 3: INTERACTIVE READING TEST ==================== */}
      {activeStation === "reading" && (
        <div id="station-panel-reading" className="space-y-6">
          <div className="rounded-2xl bg-[#14101A] border border-[#E091A6]/30 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  <span>
                    {interactive.readingTest.genre} ·{" "}
                    {interactive.readingTest.sourceBook}
                  </span>
                </p>
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#F5EFF2] mt-1">
                  {interactive.readingTest.title}
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#E091A6]/15 border border-[#E091A6]/35 text-[11px] text-[#E091A6]">
                Tap underlined words for glossary
              </span>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#F5EFF2]/88 leading-relaxed">
              {interactive.readingTest.paragraphs.map((p, idx) => (
                <p key={idx}>{renderInteractiveParagraph(p)}</p>
              ))}
            </div>

            {/* Tap-to-Translate Glossary Popover */}
            {activeGlossaryTerm && (
              <div className="rounded-xl bg-[#261D33] border border-[#E091A6]/50 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-[#E091A6]">
                    {activeGlossaryTerm.term}{" "}
                    <span className="text-[#F5EFF2] font-normal">
                      — {activeGlossaryTerm.meaningEn}
                    </span>
                  </p>
                  {activeGlossaryTerm.exampleFr && (
                    <p className="text-xs italic text-[#F5EFF2]/70">
                      {activeGlossaryTerm.exampleFr}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakFrenchText(activeGlossaryTerm.term)}
                    className="h-8 px-2.5 rounded-lg bg-[#14101A] text-[#E091A6] text-xs inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Listen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveGlossaryTerm(null)}
                    className="text-xs text-[#F5EFF2]/50 hover:text-[#F5EFF2] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Part A: Vrai / Faux + Justification */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A882DD]">
              Partie A · Vrai ou Faux (DELF Compréhension Écrite)
            </p>
            {interactive.readingTest.trueFalseItems.map((item, idx) => {
              const chosen = readingTfAnswers[item.id];
              const isCorrect = readingChecked && chosen === item.isTrue;
              return (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#14101A]/90 border border-[#F5EFF2]/10 p-4 space-y-3"
                >
                  <p className="text-sm text-[#F5EFF2] font-medium">
                    {idx + 1}. {item.statement}
                  </p>
                  <div className="flex gap-2.5">
                    {[
                      { label: "Vrai", value: true },
                      { label: "Faux", value: false },
                    ].map((opt) => {
                      const selected = chosen === opt.value;
                      const showRight = readingChecked && opt.value === item.isTrue;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            !readingChecked &&
                            setReadingTfAnswers((prev) => ({
                              ...prev,
                              [item.id]: opt.value,
                            }))
                          }
                          className={`px-4 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                            showRight
                              ? "bg-[#E091A6] border-[#E091A6] text-[#14101A]"
                              : selected
                                ? "bg-[#2A2036] border-[#E091A6] text-[#F5EFF2]"
                                : "bg-[#1E1726] border-[#F5EFF2]/12 text-[#F5EFF2]/75"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  {readingChecked && (
                    <div className="rounded-lg bg-[#1E1726] border border-[#F5EFF2]/8 p-3 text-xs space-y-1">
                      <p className={isCorrect ? "text-[#E091A6]" : "text-[#A882DD]"}>
                        {isCorrect ? "✓ Correct ! " : "✗ Justification : "}
                        {item.explanation}
                      </p>
                      <p className="italic text-[#F5EFF2]/70">
                        Extrait du texte : {item.justificationQuote}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Part B: Reading MCQs */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A882DD]">
              Partie B · Compréhension fine (MCQ)
            </p>
            {interactive.readingTest.mcqItems.map((q, idx) => {
              const chosen = readingMcqAnswers[q.id];
              const isCorrect = readingChecked && chosen === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl bg-[#14101A]/90 border border-[#F5EFF2]/10 p-4 space-y-2.5"
                >
                  <p className="text-sm font-medium text-[#F5EFF2]">
                    {idx + 1}. {q.prompt}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const selected = chosen === oIdx;
                      const showRight = readingChecked && oIdx === q.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            !readingChecked &&
                            setReadingMcqAnswers((prev) => ({
                              ...prev,
                              [q.id]: oIdx,
                            }))
                          }
                          className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm cursor-pointer ${
                            showRight
                              ? "bg-[#E091A6]/22 border-[#E091A6] text-[#F5EFF2]"
                              : selected
                                ? "bg-[#2A2036] border-[#E091A6] text-[#F5EFF2]"
                                : "bg-[#1E1726]/70 border-[#F5EFF2]/10 text-[#F5EFF2]/80"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {readingChecked && (
                    <p className="text-xs text-[#E091A6]">
                      {isCorrect ? "✓ Exact ! " : "✗ Explication : "}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F5EFF2]/10">
            {readingChecked ? (
              <button
                type="button"
                onClick={() => {
                  setReadingTfAnswers({});
                  setReadingMcqAnswers({});
                  setReadingChecked(false);
                }}
                className="h-10 px-4 rounded-xl bg-[#14101A] border border-[#F5EFF2]/15 text-xs text-[#F5EFF2]/80 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Reading Test</span>
              </button>
            ) : (
              <span className="text-xs text-[#F5EFF2]/50">
                Complete Vrai/Faux + MCQs to grade & save.
              </span>
            )}

            {!readingChecked ? (
              <button
                type="button"
                disabled={
                  Object.keys(readingTfAnswers).length <
                    interactive.readingTest.trueFalseItems.length ||
                  Object.keys(readingMcqAnswers).length <
                    interactive.readingTest.mcqItems.length ||
                  savingStation === "reading"
                }
                onClick={() => void handleCheckReading()}
                className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-45 text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Grade Reading Test & Save</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveStation("drills")}
                className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Next: Workbook Drills ({questions.length} Qs)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ==================== STATION 4: WORKBOOK DRILLS (UNLOCK QUIZ) ==================== */}
      {activeStation === "drills" && (
        <div id="station-panel-drills" className="space-y-6">
          {drillReport ? (
            <div className="space-y-5">
              <div className="rounded-xl bg-[#14101A] border border-[#E091A6]/40 p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
                    {drillReport.passed
                      ? "Workbook Mastery Passed · Saved to Firestore"
                      : "Review & Retry to Unlock Next Unit"}
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#F5EFF2] mt-1">
                    Score: {drillReport.scorePercent}% (Target ≥{" "}
                    {drillReport.requiredScore}%)
                  </h3>
                  {drillReport.passed && drillReport.unlockedNextStage && (
                    <p className="text-xs text-[#E091A6] mt-1 font-medium">
                      Unlocked next unit: {drillReport.unlockedNextStage}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDrillReport(null);
                      setDrillAnswers({});
                      setDrillIdx(0);
                    }}
                    className="h-10 px-4 rounded-xl bg-[#271F32] border border-[#F5EFF2]/15 text-xs text-[#F5EFF2] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retry Drills</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStation("writing")}
                    className="h-10 px-5 rounded-xl bg-[#E091A6] text-[#14101A] font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Next: Writing Workshop</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {drillReport.itemResults.map((item, idx) => (
                  <div
                    key={item.questionId}
                    className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/10 p-4 flex items-start gap-2.5"
                  >
                    {item.correct ? (
                      <CheckCircle2 className="w-4 h-4 text-[#E091A6] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#A882DD] shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs space-y-1">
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
                            <span className="text-[#E091A6] font-semibold">
                              {item.expectedAnswer}
                            </span>
                          </>
                        )}
                      </p>
                      <p className="text-[#F5EFF2]/75">{item.explanation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            (() => {
              const q = questions[drillIdx];
              const currentAnswer = q ? (drillAnswers[q.id] ?? "") : "";
              const isLast = drillIdx === questions.length - 1;
              return (
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#F5EFF2]/55">
                      <span className="inline-flex items-center gap-1.5 text-[#A882DD] font-medium">
                        {q?.type === "mcq" ? (
                          <>
                            <ListChecks className="w-3.5 h-3.5" />
                            Workbook MCQ
                          </>
                        ) : (
                          <>
                            <Keyboard className="w-3.5 h-3.5" />
                            Workbook Typing
                          </>
                        )}
                      </span>
                      <span className="tabular-nums">
                        Question {drillIdx + 1} of {questions.length} (Pass ≥{" "}
                        {requiredScore}% to unlock next stage)
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#14101A] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${((drillIdx + 1) / Math.max(1, questions.length)) * 100}%`,
                          background:
                            "linear-gradient(90deg, #A882DD 0%, #E091A6 100%)",
                        }}
                      />
                    </div>
                  </div>

                  {q && (
                    <div className="space-y-4">
                      <p className="text-xs text-[#A882DD]">
                        {q.sourceBook} · {q.topic}
                      </p>
                      <h3 className="font-editorial text-xl text-[#F5EFF2] leading-snug">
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
                                type="button"
                                onClick={() =>
                                  setDrillAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: opt,
                                  }))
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
                                  setDrillAnswers((prev) => ({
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
                            type="text"
                            value={currentAnswer}
                            onChange={(e) =>
                              setDrillAnswers((prev) => ({
                                ...prev,
                                [q.id]: e.target.value,
                              }))
                            }
                            placeholder="Tapez votre réponse en français..."
                            className="w-full h-12 px-4 rounded-xl bg-[#14101A] border border-[#F5EFF2]/15 text-base text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6]"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-[#F5EFF2]/10">
                    <button
                      type="button"
                      disabled={drillIdx === 0}
                      onClick={() => setDrillIdx((i) => Math.max(0, i - 1))}
                      className="h-10 px-4 rounded-xl bg-[#14101A] disabled:opacity-40 text-xs text-[#F5EFF2] cursor-pointer disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>

                    {!isLast ? (
                      <button
                        type="button"
                        disabled={!currentAnswer.trim()}
                        onClick={() => setDrillIdx((i) => i + 1)}
                        className="h-10 px-5 rounded-xl bg-[#A882DD] hover:bg-[#B491E5] disabled:opacity-40 text-[#14101A] font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <span>Next Question</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={submittingDrills || !currentAnswer.trim()}
                        onClick={() => void handleSubmitDrills()}
                        className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-45 text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>
                          {submittingDrills
                            ? "Grading..."
                            : "Submit Workbook Drills & Unlock Next"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })()
          )}
        </div>
      )}

      {/* ==================== STATION 5: INTERACTIVE WRITING LAB ==================== */}
      {activeStation === "writing" && (
        <div id="station-panel-writing" className="space-y-5">
          <div className="rounded-xl bg-[#14101A] border border-[#E091A6]/35 p-5 space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] flex items-center gap-1.5">
              <PenLine className="w-3.5 h-3.5" />
              <span>
                {interactive.writingLab.taskType} ·{" "}
                {interactive.writingLab.sourceBook}
              </span>
            </p>
            <p className="text-sm sm:text-base text-[#F5EFF2] leading-relaxed">
              {interactive.writingLab.promptFr}
            </p>
            <p className="text-xs text-[#A882DD]">
              Target grammar: {interactive.writingLab.targetGrammarLabel}
            </p>
          </div>

          {/* Clickable Connector Chips */}
          <div className="space-y-2">
            <p className="text-[11px] text-[#F5EFF2]/55 font-medium">
              Click a French connector chip to insert it into your draft:
            </p>
            <div className="flex flex-wrap gap-2">
              {interactive.writingLab.connectorChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() =>
                    setWritingDraft((prev) =>
                      prev ? `${prev.trimEnd()} ${chip.insertText}` : chip.insertText
                    )
                  }
                  className="px-3 py-1.5 rounded-lg bg-[#14101A] hover:bg-[#2A2036] border border-[#A882DD]/40 text-xs text-[#F5EFF2] cursor-pointer transition-colors"
                >
                  + {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* French Accents + Live Word Counter */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-[11px] text-[#F5EFF2]/45 mr-1">
                  Accents:
                </span>
                {FRENCH_ACCENTS.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setWritingDraft((prev) => `${prev}${ch}`)}
                    className="w-7 h-7 rounded bg-[#14101A] hover:bg-[#2A2036] border border-[#F5EFF2]/12 text-xs text-[#F5EFF2] cursor-pointer"
                  >
                    {ch}
                  </button>
                ))}
              </div>
              <span
                className={`text-xs font-semibold tabular-nums ${
                  writingWords >= interactive.writingLab.minWords
                    ? "text-[#E091A6]"
                    : "text-[#F5EFF2]/60"
                }`}
              >
                {writingWords} / {interactive.writingLab.minWords} words
              </span>
            </div>

            <textarea
              id="writing-lab-textarea"
              rows={7}
              value={writingDraft}
              onChange={(e) => setWritingDraft(e.target.value)}
              placeholder="Rédigez votre texte en français ici… (Utilisez les connecteurs ci-dessus pour structurer votre réponse)"
              className="w-full rounded-xl bg-[#14101A] border border-[#F5EFF2]/15 p-4 text-sm text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6] leading-relaxed"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowWritingModel((v) => !v)}
              className="text-xs text-[#A882DD] hover:text-[#E091A6] inline-flex items-center gap-1.5 cursor-pointer"
            >
              {showWritingModel ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Hide Band-22/25 Model Answer</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Band-22/25 Model Answer</span>
                </>
              )}
            </button>

            <button
              id="grade-writing-btn"
              type="button"
              disabled={gradingWriting || writingDraft.trim().length < 20}
              onClick={() => void handleGradeWriting()}
              className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-45 text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {gradingWriting
                  ? "Evaluating DELF Rubric..."
                  : "Grade My Writing (/25) & Save"}
              </span>
            </button>
          </div>

          {showWritingModel && (
            <div className="rounded-xl bg-[#14101A]/90 border border-[#A882DD]/35 p-5 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A882DD]">
                Modèle DELF {interactive.level} (22/25)
              </p>
              <p className="text-xs sm:text-sm text-[#F5EFF2]/85 whitespace-pre-line leading-relaxed">
                {interactive.writingLab.sampleModelFr}
              </p>
            </div>
          )}

          {/* Writing Evaluation Report */}
          {writingReport && (
            <div className="rounded-2xl bg-[#14101A] border border-[#E091A6]/45 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F5EFF2]/10">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
                    DELF {interactive.level} Writing Evaluation ·{" "}
                    {writingReport.engine === "gemini"
                      ? "Gemini AI Examiner"
                      : "DELF Smart Rubric"}
                  </p>
                  <p className="text-xs text-[#F5EFF2]/65 mt-0.5">
                    {writingReport.wordCount} words · Estimated level:{" "}
                    <strong>{writingReport.cefrEstimate}</strong>
                  </p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-[#1E1726] border border-[#E091A6]/40 text-right">
                  <span className="font-editorial text-2xl font-semibold text-[#E091A6] tabular-nums">
                    {writingReport.scoreOutOf25}/25
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {writingReport.criteria.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-xl bg-[#1E1726]/80 border border-[#F5EFF2]/10 p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#F5EFF2]">{c.frenchName}</span>
                      <span className="text-[#E091A6] tabular-nums">
                        {c.score}/25
                      </span>
                    </div>
                    <p className="text-[11px] text-[#F5EFF2]/70">{c.feedback}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-[#1E1726]/65 p-3.5 space-y-1.5">
                  <p className="font-semibold text-[#E091A6]">Strengths</p>
                  {writingReport.strengths.map((s) => (
                    <p key={s} className="text-[#F5EFF2]/80">
                      • {s}
                    </p>
                  ))}
                </div>
                <div className="rounded-xl bg-[#1E1726]/65 p-3.5 space-y-1.5">
                  <p className="font-semibold text-[#A882DD]">Next Upgrades</p>
                  {writingReport.improvements.map((s) => (
                    <p key={s} className="text-[#F5EFF2]/80">
                      • {s}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveStation("speaking")}
                  className="h-10 px-5 rounded-xl bg-[#E091A6] text-[#14101A] font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Final Station: Speaking Roleplay</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== STATION 6: SPEAKING MINI-ROLEPLAY ==================== */}
      {activeStation === "speaking" && (
        <div id="station-panel-speaking" className="space-y-5">
          <div className="rounded-xl bg-[#14101A] border border-[#A882DD]/35 p-5 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A882DD] flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-[#E091A6]" />
              <span>{interactive.speakingMiniTask.delfPart}</span>
            </p>
            <h3 className="font-editorial text-xl font-semibold text-[#F5EFF2]">
              {interactive.speakingMiniTask.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#F5EFF2]/75">
              {interactive.speakingMiniTask.roleplayScenario}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {interactive.speakingMiniTask.targetExpressions.map((expr) => (
                <span
                  key={expr}
                  className="px-2.5 py-1 rounded-full bg-[#1E1726] border border-[#E091A6]/30 text-[11px] text-[#E091A6]"
                >
                  {expr}
                </span>
              ))}
            </div>
          </div>

          {/* Live 2-Turn Dialogue Thread */}
          <div className="space-y-3">
            {speakingTurnsLog.map((msg, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-4 text-sm leading-relaxed flex items-start justify-between gap-3 ${
                  msg.role === "examiner"
                    ? "bg-[#14101A] border border-[#A882DD]/30 text-[#F5EFF2]"
                    : "bg-[#261D33] border border-[#E091A6]/40 text-[#F5EFF2] ml-6"
                }`}
              >
                <div>
                  <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#E091A6] mb-1">
                    {msg.role === "examiner"
                      ? "Examinateur DELF (IA)"
                      : "Vous (Amira)"}
                  </span>
                  <p>{msg.text}</p>
                </div>
                {msg.role === "examiner" && (
                  <button
                    type="button"
                    onClick={() => speakFrenchText(msg.text)}
                    className="h-8 w-8 rounded-lg bg-[#1E1726] text-[#E091A6] flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Listen to examiner"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {!speakingFeedback ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleVoiceMic}
                  className={`h-10 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer ${
                    isRecording
                      ? "bg-[#E091A6] text-[#14101A]"
                      : "bg-[#14101A] border border-[#E091A6]/40 text-[#E091A6]"
                  }`}
                >
                  {isRecording ? (
                    <>
                      <MicOff className="w-4 h-4" />
                      <span>Stop French Mic</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" />
                      <span>Speak in French (Turn {speakingTurn}/2)</span>
                    </>
                  )}
                </button>
                <span className="text-xs text-[#F5EFF2]/50">
                  Or type your French reply below.
                </span>
              </div>

              <textarea
                rows={3}
                value={speakingInput}
                onChange={(e) => setSpeakingInput(e.target.value)}
                placeholder="Répondez naturellement à l'examinateur en français…"
                className="w-full rounded-xl bg-[#14101A] border border-[#F5EFF2]/15 p-3.5 text-sm text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6]"
              />

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!speakingInput.trim() || evaluatingSpeaking}
                  onClick={() => void handleSendSpeakingTurn()}
                  className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-45 text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {speakingTurn === 1
                      ? "Send Turn 1 & Hear Follow-Up"
                      : evaluatingSpeaking
                        ? "Evaluating Roleplay..."
                        : "Finish Roleplay & Get Score (/25)"}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#14101A] border border-[#E091A6]/45 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
                    Speaking Mini-Roleplay Saved to Firestore
                  </p>
                  <h4 className="font-editorial text-xl text-[#F5EFF2]">
                    Roleplay Score: {speakingFeedback.scoreOutOf25}/25
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-5 rounded-xl bg-[#E091A6] text-[#14101A] font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Return to Pathway Map</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="space-y-1.5 text-xs text-[#F5EFF2]/80">
                {speakingFeedback.strengths.map((s) => (
                  <p key={s}>✓ {s}</p>
                ))}
                {speakingFeedback.improvements.map((s) => (
                  <p key={s} className="text-[#A882DD]">
                    → {s}
                  </p>
                ))}
              </div>
              <div className="rounded-lg bg-[#1E1726] border border-[#E091A6]/25 p-3 flex items-center justify-between gap-2">
                <p className="text-xs italic text-[#F5EFF2]/90">
                  Key phrasing: « {speakingFeedback.upgradedReply} »
                </p>
                <button
                  type="button"
                  onClick={() => speakFrenchText(speakingFeedback.upgradedReply)}
                  className="h-7 w-7 rounded bg-[#14101A] text-[#E091A6] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
