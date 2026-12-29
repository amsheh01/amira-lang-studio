"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Mic,
  MicOff,
  Pause,
  PenLine,
  Play,
  Sparkles,
  Square,
  XCircle,
} from "lucide-react";
import type { AutoGradedExamReport } from "@/lib/delf-exams";
import type { CefrLevel, StudioSnapshot } from "@/lib/types";

interface SafeMcq {
  id: string;
  prompt: string;
  options: string[];
  points: number;
}

export interface SafeDelfExam {
  id: string;
  title: string;
  shortLabel: string;
  theme: string;
  level: CefrLevel;
  formatLabel: string;
  estimatedMinutes: number;
  listening: Array<{
    id: string;
    title: string;
    context: string;
    transcriptFr: string;
    questions: SafeMcq[];
  }>;
  reading: Array<{
    id: string;
    title: string;
    sourceLabel: string;
    passageFr: string;
    questions: SafeMcq[];
  }>;
  writing: {
    title: string;
    promptFr: string;
    promptEn: string;
    minWords: number;
    targetWords: string;
    keyChecklist: string[];
  };
  speaking: {
    promptId: string;
    title: string;
    promptFr: string;
    promptEn: string;
    targetExpressions: string[];
  };
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

interface DelfExamRunnerProps {
  exams: SafeDelfExam[];
  initialExamId?: string;
  onClose: () => void;
  onExamGraded: (snapshot: StudioSnapshot) => void;
}

const SECTIONS = [
  { id: 0, label: "1. Listening", icon: Headphones },
  { id: 1, label: "2. Reading", icon: BookOpen },
  { id: 2, label: "3. Writing", icon: PenLine },
  { id: 3, label: "4. Speaking", icon: Mic },
] as const;

const FRENCH_ACCENTS = ["é", "è", "ê", "à", "ç", "ù", "ô", "î", "œ"];

function formatCountdown(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function DelfExamRunner({
  exams,
  initialExamId,
  onClose,
  onExamGraded,
}: DelfExamRunnerProps) {
  const startExam =
    exams.find((e) => e.id === initialExamId) ?? exams[0];

  const [selectedExamId, setSelectedExamId] = useState(startExam?.id ?? "");
  const [step, setStep] = useState<number>(0);

  // Exam countdown timer
  const [secondsLeft, setSecondsLeft] = useState(
    (startExam?.estimatedMinutes ?? 35) * 60
  );
  const [timerRunning, setTimerRunning] = useState(true);

  const [listeningAnswers, setListeningAnswers] = useState<Record<string, number>>({});
  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>({});
  const [writingText, setWritingText] = useState("");
  const [speakingTranscript, setSpeakingTranscript] = useState("");
  const [speakingInputMode, setSpeakingInputMode] = useState<"mic" | "text">("text");

  // Audio playback state (browser SpeechSynthesis fr-FR)
  const [playingDocId, setPlayingDocId] = useState<string | null>(null);
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [audioFallbackNotice, setAudioFallbackNotice] = useState<string | null>(null);

  // Mic capture state
  const [recording, setRecording] = useState(false);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<AutoGradedExamReport | null>(null);

  const activeExam = exams.find((e) => e.id === selectedExamId) ?? exams[0];

  useEffect(() => {
    if (!timerRunning || report) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, report]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.stop();
    };
  }, []);

  function handleSelectExam(examId: string) {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    const nextExam = exams.find((e) => e.id === examId);
    setPlayingDocId(null);
    setSelectedExamId(examId);
    setStep(0);
    setSecondsLeft((nextExam?.estimatedMinutes ?? 35) * 60);
    setTimerRunning(true);
    setListeningAnswers({});
    setReadingAnswers({});
    setWritingText("");
    setSpeakingTranscript("");
    setPlayCounts({});
    setReport(null);
    setError(null);
  }

  function handlePlayAudio(docId: string, transcriptFr: string) {
    setAudioFallbackNotice(null);
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setAudioFallbackNotice(
        "Audio synthesis is unavailable in this browser — you can toggle the French audio script below if needed."
      );
      return;
    }

    if (playingDocId === docId) {
      window.speechSynthesis.cancel();
      setPlayingDocId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(transcriptFr);
    utterance.lang = "fr-FR";
    utterance.rate = speechRate;

    const voices = window.speechSynthesis.getVoices();
    const frVoice = voices.find((v) => v.lang.toLowerCase().startsWith("fr"));
    if (frVoice) utterance.voice = frVoice;

    utterance.onend = () => setPlayingDocId(null);
    utterance.onerror = () => {
      setPlayingDocId(null);
      setAudioFallbackNotice(
        "No French voice was available on this device — feel free to use the script preview below."
      );
    };

    setPlayingDocId(docId);
    setPlayCounts((prev) => ({ ...prev, [docId]: (prev[docId] ?? 0) + 1 }));
    window.speechSynthesis.speak(utterance);
  }

  function toggleMic() {
    setMicNotice(null);
    if (recording) {
      recognitionRef.current?.stop();
      setRecording(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechRec = win.SpeechRecognition ?? win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMicNotice(
        "Microphone dictation isn't supported in this browser — type your oral response in French below."
      );
      return;
    }

    const rec = new SpeechRec();
    rec.lang = "fr-FR";
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (event) => {
      let combined = "";
      for (let i = 0; i < event.results.length; i++) {
        combined += `${event.results[i][0].transcript} `;
      }
      setSpeakingTranscript(combined.trim());
      setSpeakingInputMode("mic");
    };
    rec.onerror = () => {
      setRecording(false);
      setMicNotice("Microphone paused — you can edit your response below.");
    };
    rec.onend = () => setRecording(false);

    recognitionRef.current = rec;
    rec.start();
    setRecording(true);
    setSpeakingInputMode("mic");
  }

  async function handleSubmitFullExam() {
    if (!activeExam || submitting) return;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    recognitionRef.current?.stop();
    setRecording(false);
    setTimerRunning(false);
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/mock-tests/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examId: activeExam.id,
          languageId: "fr",
          listeningAnswers,
          readingAnswers,
          writingText,
          speakingTranscript,
          speakingInputMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to grade exam.");
        return;
      }
      setReport(data.report as AutoGradedExamReport);
      if (data.snapshot) {
        onExamGraded(data.snapshot as StudioSnapshot);
      }
    } catch {
      setError("Network error while grading your DELF exam.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!activeExam) return null;

  // --- AUTO-GRADED RESULT VIEW ---
  if (report) {
    return (
      <section
        id="delf-exam-report"
        className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/40 p-6 sm:p-8 space-y-6 animate-atelier-in shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#F5EFF2]/10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Auto-Graded &amp; Saved to Firestore
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2] mt-1">
              {report.examTitle}
            </h2>
            <p className="text-xs text-[#F5EFF2]/60 mt-1">
              Your Line Graph, weak areas, and Auto CEFR Pathway have been updated automatically.
            </p>
          </div>

          <div className="px-5 py-3 rounded-xl bg-[#14101A] border border-[#E091A6]/35 text-right">
            <div className="flex items-center justify-end gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#E091A6]">
              <Award className="w-3.5 h-3.5" />
              <span>{report.passed ? "Admis (Pass)" : "En progression"}</span>
            </div>
            <p
              id="exam-total-score"
              className="font-editorial text-3xl font-semibold text-[#F5EFF2] tabular-nums mt-0.5"
            >
              {report.totalScore}
              <span className="text-sm text-[#F5EFF2]/45"> / 100</span>
            </p>
          </div>
        </div>

        {/* 4 Section Scores /25 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(
            [
              ["Listening", report.scores.listening],
              ["Reading", report.scores.reading],
              ["Writing", report.scores.writing],
              ["Speaking", report.scores.speaking],
            ] as const
          ).map(([label, score]) => (
            <div
              key={label}
              className="rounded-xl bg-[#14101A] border border-[#F5EFF2]/10 p-4"
            >
              <p className="text-[11px] text-[#F5EFF2]/55">{label}</p>
              <p className="font-editorial text-2xl font-semibold text-[#E091A6] tabular-nums mt-1">
                {score}
                <span className="text-xs text-[#F5EFF2]/40"> / 25</span>
              </p>
            </div>
          ))}
        </div>

        {/* Detailed Section Feedback */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#14101A]/80 border border-[#F5EFF2]/8 p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E091A6]">
              Listening &amp; Reading Review
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {[...report.listeningReview, ...report.readingReview].map((item, i) => (
                <div key={item.questionId} className="flex items-start gap-2 text-xs">
                  {item.correct ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E091A6] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-[#A882DD] shrink-0 mt-0.5" />
                  )}
                  <p className="text-[#F5EFF2]/75 leading-relaxed">
                    <strong className="text-[#F5EFF2]">Q{i + 1}:</strong> {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#14101A]/80 border border-[#F5EFF2]/8 p-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A882DD]">
              Writing &amp; Speaking Coaching
            </h3>
            <p className="text-xs text-[#F5EFF2]/80 leading-relaxed">
              <strong className="text-[#E091A6]">Writing ({report.writingReview.score}/25):</strong>{" "}
              {report.writingReview.feedback}
            </p>
            <p className="text-xs text-[#F5EFF2]/80 leading-relaxed">
              <strong className="text-[#E091A6]">
                Speaking ({report.speakingReview.overallScore}/25 · {report.speakingReview.levelEstimate}):
              </strong>{" "}
              {report.speakingReview.phrasingUpgrades[0]?.upgraded ??
                "Strong structured oral delivery."}
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            id="return-to-line-graph-btn"
            type="button"
            onClick={onClose}
            className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-sm transition-colors cursor-pointer"
          >
            View Updated Line Graph
          </button>
        </div>
      </section>
    );
  }

  const writingWords = writingText.trim()
    ? writingText.trim().split(/\s+/).length
    : 0;

  return (
    <section
      id="delf-exam-runner"
      className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/35 p-6 sm:p-8 space-y-6 animate-atelier-in shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]"
    >
      {/* Runner Header, Countdown Timer & Exam Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#F5EFF2]/10">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
            On-Site DELF Exam Hall
          </p>
          <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#F5EFF2]">
            {activeExam.title}
          </h2>
          <p className="text-xs text-[#F5EFF2]/50 mt-0.5">
            {activeExam.theme}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Live Countdown Timer */}
          <button
            id="exam-timer-toggle-btn"
            type="button"
            onClick={() => setTimerRunning((r) => !r)}
            title="Click to pause or resume exam timer"
            className="h-9 px-3 rounded-lg bg-[#14101A] border border-[#E091A6]/30 text-xs font-medium text-[#F5EFF2] inline-flex items-center gap-1.5 tabular-nums cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5 text-[#E091A6]" />
            <span>{formatCountdown(secondsLeft)}</span>
            {timerRunning ? (
              <Pause className="w-3 h-3 text-[#F5EFF2]/45" />
            ) : (
              <Play className="w-3 h-3 text-[#E091A6]" />
            )}
          </button>

          <select
            id="delf-exam-paper-select"
            value={activeExam.id}
            onChange={(e) => handleSelectExam(e.target.value)}
            className="h-9 px-3 rounded-lg bg-[#14101A] border border-[#F5EFF2]/12 text-xs text-[#F5EFF2]"
          >
            {exams.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.shortLabel}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onClose}
            className="h-9 px-3 rounded-lg bg-[#14101A] hover:bg-[#261E31] border border-[#F5EFF2]/10 text-xs text-[#F5EFF2]/70 cursor-pointer"
          >
            Exit
          </button>
        </div>
      </div>

      {/* 4-Section Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {SECTIONS.map((sec) => {
          const Icon = sec.icon;
          const isCurrent = step === sec.id;
          return (
            <button
              key={sec.id}
              id={`exam-step-${sec.id}`}
              type="button"
              onClick={() => setStep(sec.id)}
              className={`h-10 px-3 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                isCurrent
                  ? "bg-[#E091A6] text-[#14101A] font-semibold"
                  : "bg-[#14101A] text-[#F5EFF2]/70 border border-[#F5EFF2]/10 hover:border-[#E091A6]/40"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* STEP 0: LISTENING */}
      {step === 0 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5EFF2]/60">
            <span>
              Listen to each French audio track (up to 2 official listens recommended) and answer below.
            </span>
            <div className="flex items-center gap-1.5">
              <span>Speed:</span>
              {[0.85, 0.95, 1.05].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSpeechRate(r)}
                  className={`px-2 py-0.5 rounded text-[11px] cursor-pointer ${
                    speechRate === r
                      ? "bg-[#A882DD]/25 text-[#F5EFF2] border border-[#A882DD]/50"
                      : "bg-[#14101A] text-[#F5EFF2]/55"
                  }`}
                >
                  {r}x
                </button>
              ))}
            </div>
          </div>

          {audioFallbackNotice && (
            <p className="text-xs text-[#A882DD] bg-[#14101A] border border-[#A882DD]/30 rounded-lg px-3.5 py-2">
              {audioFallbackNotice}
            </p>
          )}

          {activeExam.listening.map((doc) => {
            const isPlaying = playingDocId === doc.id;
            const listens = playCounts[doc.id] ?? 0;
            return (
              <div
                key={doc.id}
                className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/10 p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-[#F5EFF2]/55">{doc.context}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handlePlayAudio(doc.id, doc.transcriptFr)}
                      className={`h-9 px-4 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        isPlaying
                          ? "bg-[#E091A6] text-[#14101A]"
                          : "bg-[#271F32] hover:bg-[#322742] text-[#F5EFF2] border border-[#E091A6]/40"
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="w-3 h-3" />
                          <span>Stop Audio</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 text-[#E091A6]" />
                          <span>Play French Audio</span>
                        </>
                      )}
                    </button>
                    <span className="text-[11px] text-[#F5EFF2]/45 tabular-nums">
                      Écoute {listens}/2
                    </span>
                  </div>
                </div>

                <details className="text-xs text-[#F5EFF2]/55">
                  <summary className="cursor-pointer hover:text-[#E091A6]">
                    Audio script fallback (if device speakers are muted)
                  </summary>
                  <p className="mt-2 p-3 rounded-lg bg-[#1E1726] text-[#F5EFF2]/80 italic leading-relaxed">
                    {doc.transcriptFr}
                  </p>
                </details>

                <div className="space-y-4 pt-2">
                  {doc.questions.map((q) => (
                    <div key={q.id} className="space-y-2">
                      <p className="text-sm font-medium text-[#F5EFF2]">
                        {q.prompt}{" "}
                        <span className="text-[11px] text-[#A882DD]">
                          ({q.points} pts)
                        </span>
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt, idx) => {
                          const selected = listeningAnswers[q.id] === idx;
                          return (
                            <button
                              key={opt}
                              id={`ans-${q.id}-${idx}`}
                              type="button"
                              onClick={() =>
                                setListeningAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: idx,
                                }))
                              }
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
                                selected
                                  ? "bg-[#2A2036] border-[#E091A6] text-[#F5EFF2]"
                                  : "bg-[#1E1726]/70 border-[#F5EFF2]/10 text-[#F5EFF2]/75 hover:border-[#A882DD]/45"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* STEP 1: READING */}
      {step === 1 && (
        <div className="space-y-6">
          {activeExam.reading.map((doc) => (
            <div
              key={doc.id}
              className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/10 p-5 space-y-4"
            >
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#A882DD]">
                  {doc.sourceLabel}
                </p>
                <h3 className="font-editorial text-lg font-semibold text-[#F5EFF2] mt-0.5">
                  {doc.title}
                </h3>
              </div>

              <blockquote className="rounded-xl bg-[#1E1726] border border-[#F5EFF2]/8 p-4 text-sm leading-relaxed text-[#F5EFF2]/90">
                {doc.passageFr}
              </blockquote>

              <div className="space-y-4">
                {doc.questions.map((q) => (
                  <div key={q.id} className="space-y-2">
                    <p className="text-sm font-medium text-[#F5EFF2]">
                      {q.prompt}{" "}
                      <span className="text-[11px] text-[#A882DD]">
                        ({q.points} pts)
                      </span>
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, idx) => {
                        const selected = readingAnswers[q.id] === idx;
                        return (
                          <button
                            key={opt}
                            id={`ans-${q.id}-${idx}`}
                            type="button"
                            onClick={() =>
                              setReadingAnswers((prev) => ({
                                ...prev,
                                [q.id]: idx,
                              }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
                              selected
                                ? "bg-[#2A2036] border-[#E091A6] text-[#F5EFF2]"
                                : "bg-[#1E1726]/70 border-[#F5EFF2]/10 text-[#F5EFF2]/75 hover:border-[#A882DD]/45"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* STEP 2: WRITING */}
      {step === 2 && (
        <div className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/10 p-5 space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E091A6]">
              {activeExam.writing.title} · {activeExam.writing.targetWords}
            </p>
            <p className="font-editorial text-lg text-[#F5EFF2] mt-1.5 leading-relaxed">
              {activeExam.writing.promptFr}
            </p>
            <p className="text-xs text-[#F5EFF2]/55 mt-1">
              {activeExam.writing.promptEn}
            </p>
          </div>

          <ul className="space-y-1 text-xs text-[#F5EFF2]/70 pl-4 list-disc">
            {activeExam.writing.keyChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-[#F5EFF2]/45 mr-1">Accents:</span>
            {FRENCH_ACCENTS.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setWritingText((prev) => prev + ch)}
                className="w-7 h-7 rounded bg-[#1E1726] hover:bg-[#2A2036] border border-[#F5EFF2]/12 text-xs text-[#F5EFF2] cursor-pointer"
              >
                {ch}
              </button>
            ))}
          </div>

          <textarea
            id="exam-writing-textarea"
            rows={7}
            value={writingText}
            onChange={(e) => setWritingText(e.target.value)}
            placeholder="Rédigez votre réponse structurée en français..."
            className="w-full p-4 rounded-xl bg-[#1E1726] border border-[#F5EFF2]/12 text-sm leading-relaxed text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6]"
          />

          <div className="flex items-center justify-between text-xs">
            <span className="text-[#F5EFF2]/55 tabular-nums">
              {writingWords} words{" "}
              <span className="text-[#F5EFF2]/40">
                (target: {activeExam.writing.targetWords})
              </span>
            </span>
          </div>
        </div>
      )}

      {/* STEP 3: SPEAKING */}
      {step === 3 && (
        <div className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/10 p-5 space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E091A6]">
              {activeExam.speaking.title}
            </p>
            <p className="font-editorial text-lg text-[#F5EFF2] mt-1.5 leading-relaxed">
              {activeExam.speaking.promptFr}
            </p>
            <p className="text-xs text-[#F5EFF2]/55 mt-1">
              {activeExam.speaking.promptEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeExam.speaking.targetExpressions.map((expr) => (
              <span
                key={expr}
                className="px-2 py-0.5 rounded bg-[#1E1726] border border-[#F5EFF2]/10 text-[11px] text-[#E091A6]"
              >
                {expr}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleMic}
            className={`h-10 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer ${
              recording
                ? "bg-[#E091A6] text-[#14101A]"
                : "bg-[#271F32] hover:bg-[#322742] text-[#F5EFF2] border border-[#E091A6]/40"
            }`}
          >
            {recording ? (
              <>
                <MicOff className="w-3.5 h-3.5" />
                <span>Stop Recording (fr-FR)</span>
              </>
            ) : (
              <>
                <Mic className="w-3.5 h-3.5 text-[#E091A6]" />
                <span>Record Oral Answer (fr-FR)</span>
              </>
            )}
          </button>

          {micNotice && (
            <p className="text-xs text-[#A882DD]">{micNotice}</p>
          )}

          <textarea
            id="exam-speaking-textarea"
            rows={5}
            value={speakingTranscript}
            onChange={(e) => {
              setSpeakingTranscript(e.target.value);
              if (!recording) setSpeakingInputMode("text");
            }}
            placeholder="Parlez au micro ou rédigez votre réponse orale en français..."
            className="w-full p-4 rounded-xl bg-[#1E1726] border border-[#F5EFF2]/12 text-sm leading-relaxed text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6]"
          />
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-[#E091A6]">
          {error}
        </p>
      )}

      {/* Footer Navigation */}
      <div className="flex items-center justify-between pt-3 border-t border-[#F5EFF2]/10">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="h-10 px-4 rounded-xl bg-[#14101A] disabled:opacity-40 text-xs font-medium text-[#F5EFF2] inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Previous Section</span>
        </button>

        {step < 3 ? (
          <button
            id="exam-next-section-btn"
            type="button"
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            className="h-10 px-5 rounded-xl bg-[#A882DD] hover:bg-[#B491E5] text-[#14101A] font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Next Section</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            id="submit-full-delf-exam-btn"
            type="button"
            disabled={submitting}
            onClick={() => void handleSubmitFullExam()}
            className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-50 text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {submitting
                ? "Grading & Plotting Score..."
                : "Finish & Auto-Grade Exam"}
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
