"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Lock,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
} from "lucide-react";
import type { CefrLevel, SpeakingEvaluation, SpeakingPrompt } from "@/lib/types";

interface SpeakingPartnerProps {
  unlockedLevels: CefrLevel[];
  onProgressUpdated: (unlockedMilestones: string[]) => Promise<void>;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

const SAMPLE_RESPONSE =
  "D'abord, j'aime beaucoup pratiquer le français chaque matin pendant vingt minutes parce que je suis plus concentrée. Ensuite, j'écoute un podcast et je note de nouveaux mots dans mon carnet.";

export default function SpeakingPartner({
  unlockedLevels,
  onProgressUpdated,
}: SpeakingPartnerProps) {
  const [prompts, setPrompts] = useState<SpeakingPrompt[]>([]);
  const [selectedPromptId, setSelectedPromptId] = useState("");
  const [transcript, setTranscript] = useState("");
  const [inputMode, setInputMode] = useState<"mic" | "text">("text");
  const [recording, setRecording] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<SpeakingEvaluation | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);

  useEffect(() => {
    let active = true;
    async function loadPrompts() {
      const res = await fetch("/api/speaking", { cache: "no-store" });
      const data = await res.json();
      if (active && res.ok && Array.isArray(data.prompts)) {
        const list = data.prompts as SpeakingPrompt[];
        setPrompts(list);
        const firstUnlocked =
          list.find((p) => unlockedLevels.includes(p.level)) ?? list[0];
        if (firstUnlocked) {
          setSelectedPromptId(firstUnlocked.id);
        }
      }
    }
    void loadPrompts();
    return () => {
      active = false;
      recognitionRef.current?.stop();
    };
  }, [unlockedLevels]);

  const currentPrompt =
    prompts.find((p) => p.id === selectedPromptId) ??
    prompts.find((p) => unlockedLevels.includes(p.level)) ??
    prompts[0] ??
    null;

  function toggleRecording() {
    setSpeechNotice(null);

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
      setSpeechNotice(
        "Voice recognition is not supported in this browser — type your French response below for full DELF grading."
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
      setTranscript(combined.trim());
      setInputMode("mic");
    };

    rec.onerror = () => {
      setRecording(false);
      setSpeechNotice(
        "Microphone capture paused. You can continue typing or editing your transcript below."
      );
    };

    rec.onend = () => {
      setRecording(false);
    };

    recognitionRef.current = rec;
    rec.start();
    setRecording(true);
    setInputMode("mic");
  }

  async function handleEvaluate() {
    if (!currentPrompt || evaluating) return;
    setError(null);
    setEvaluating(true);

    try {
      const res = await fetch("/api/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptId: currentPrompt.id,
          transcript,
          inputMode,
          languageId: "fr",
          logSession: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not evaluate speaking response.");
        return;
      }
      const evalResult = data as SpeakingEvaluation;
      setEvaluation(evalResult);
      await onProgressUpdated(evalResult.unlockedMilestones ?? []);
    } catch {
      setError("Network error while evaluating speaking response.");
    } finally {
      setEvaluating(false);
    }
  }

  return (
    <div className="space-y-6 animate-atelier-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] mb-1">
          <Volume2 className="w-3.5 h-3.5" />
          <span>DELF Oral Coach · Unlocked: {unlockedLevels.join(" → ")}</span>
        </div>
        <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2]">
          AI Speaking Partner
        </h1>
        <p className="text-xs text-[#F5EFF2]/60 mt-1">
          Speak in French (fr-FR mic) or type your monologue for DELF evaluation across Fluency, Grammar, Vocabulary, and Delivery. Higher-level prompts unlock as you progress on the Pathway.
        </p>
      </div>

      {/* Prompt Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {prompts.map((prompt) => {
          const isUnlocked = unlockedLevels.includes(prompt.level);
          const isSelected = prompt.id === currentPrompt?.id;
          return (
            <button
              key={prompt.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => {
                setSelectedPromptId(prompt.id);
                setEvaluation(null);
              }}
              className={`text-left rounded-xl p-4 border transition-all ${
                !isUnlocked
                  ? "bg-[#181220]/70 border-[#F5EFF2]/8 opacity-55 cursor-not-allowed"
                  : isSelected
                    ? "bg-[#241B2F] border-[#E091A6]/50 cursor-pointer"
                    : "bg-[#1E1726]/80 border-[#F5EFF2]/8 hover:border-[#A882DD]/35 cursor-pointer"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E091A6]">
                  DELF {prompt.level}
                </span>
                {isUnlocked ? (
                  <span className="text-[10px] text-[#A882DD]">Oral</span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#F5EFF2]/45">
                    <Lock className="w-2.5 h-2.5" />
                    Locked
                  </span>
                )}
              </div>
              <p className="font-editorial text-sm font-semibold text-[#F5EFF2] leading-snug">
                {prompt.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Prompt + Input Surface */}
      {currentPrompt && (
        <section className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 p-6 sm:p-8 space-y-5 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)]">
          <div className="space-y-2 pb-4 border-b border-[#F5EFF2]/8">
            <p className="text-[11px] font-medium text-[#A882DD]">
              {currentPrompt.category}
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-[#F5EFF2]">
              {currentPrompt.promptFr}
            </h2>
            <p className="text-xs text-[#F5EFF2]/55">{currentPrompt.promptEn}</p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[10px] uppercase tracking-[0.12em] text-[#F5EFF2]/45">
                Target Expressions:
              </span>
              {currentPrompt.targetExpressions.map((expr) => (
                <span
                  key={expr}
                  className="px-2 py-0.5 rounded bg-[#14101A] border border-[#F5EFF2]/10 text-[11px] text-[#E091A6]"
                >
                  {expr}
                </span>
              ))}
            </div>
          </div>

          {/* Mic + Transcript Area */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                id="speaking-mic-btn"
                type="button"
                onClick={toggleRecording}
                className={`inline-flex items-center gap-2 h-10 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  recording
                    ? "bg-[#E091A6] text-[#14101A]"
                    : "bg-[#271F32] hover:bg-[#322742] text-[#F5EFF2] border border-[#E091A6]/35"
                }`}
              >
                {recording ? (
                  <>
                    <MicOff className="w-3.5 h-3.5" />
                    <span>Stop Recording (Listening in fr-FR...)</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5 text-[#E091A6]" />
                    <span>Record with Microphone (fr-FR)</span>
                  </>
                )}
              </button>

              <button
                id="speaking-fill-sample-btn"
                type="button"
                onClick={() => {
                  setTranscript(SAMPLE_RESPONSE);
                  setInputMode("text");
                }}
                className="text-xs text-[#A882DD] hover:text-[#F5EFF2] transition-colors cursor-pointer"
              >
                Insert B1 sample draft
              </button>
            </div>

            {speechNotice && (
              <p className="text-xs text-[#A882DD] bg-[#14101A]/75 border border-[#A882DD]/25 rounded-lg px-3.5 py-2">
                {speechNotice}
              </p>
            )}

            <textarea
              id="speaking-transcript-input"
              rows={5}
              value={transcript}
              onChange={(e) => {
                setTranscript(e.target.value);
                if (!recording) setInputMode("text");
              }}
              placeholder="Parlez au microphone ou rédigez votre réponse orale en français (ex. À mon avis, d'une part..., cependant...)..."
              className="w-full p-4 rounded-xl bg-[#14101A] border border-[#F5EFF2]/12 text-sm leading-relaxed text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6]"
            />

            {error && (
              <p role="alert" className="text-xs text-[#E091A6]">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-[#F5EFF2]/45 tabular-nums">
                {transcript.trim()
                  ? `${transcript.trim().split(/\s+/).length} words`
                  : "0 words"}
              </span>

              <button
                id="evaluate-speaking-btn"
                type="button"
                disabled={evaluating || transcript.trim().length < 12}
                onClick={() => void handleEvaluate()}
                className="h-11 px-6 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-45 text-[#14101A] font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {evaluating ? "Evaluating DELF Rubric..." : "Evaluate Response"}
                </span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* DELF B1/B2 Evaluation Results */}
      {evaluation && (
        <section
          aria-label="DELF Speaking Evaluation"
          className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/35 p-6 sm:p-8 space-y-6 animate-atelier-in"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#F5EFF2]/10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                DELF Production Orale Evaluation
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-[#F5EFF2] mt-1">
                Estimated Level: {evaluation.levelEstimate}
              </h3>
            </div>

            <div className="px-4 py-2.5 rounded-xl bg-[#14101A] border border-[#E091A6]/30 text-right">
              <p className="text-[10px] uppercase tracking-[0.12em] text-[#F5EFF2]/50">
                Overall Score
              </p>
              <p className="font-editorial text-2xl font-semibold text-[#E091A6] tabular-nums">
                {evaluation.overallScore}
                <span className="text-sm text-[#F5EFF2]/45"> / 25</span>
              </p>
            </div>
          </div>

          {/* 4 DELF Criteria Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {evaluation.criteria.map((c) => {
              const pct = Math.round((c.score / 25) * 100);
              return (
                <div
                  key={c.name}
                  className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/8 p-4 space-y-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#F5EFF2]">
                        {c.name}
                      </p>
                      <p className="text-[11px] text-[#F5EFF2]/45">
                        {c.frenchName}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-semibold text-[#E091A6] tabular-nums">
                        {c.score}/25
                      </span>
                      <p className="text-[10px] text-[#A882DD]">{c.band}</p>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#1E1726] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#E091A6]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-[#F5EFF2]/70">
                    {c.feedback}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Improved Phrasing Suggestions */}
          <div className="space-y-3">
            <h4 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
              Improved Phrasing Suggestions (B1 → B2)
            </h4>
            <div className="space-y-2.5">
              {evaluation.phrasingUpgrades.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#14101A]/80 border border-[#F5EFF2]/8 p-4 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-[#F5EFF2]/50 line-through">
                      {item.original}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E091A6] shrink-0" />
                    <span className="text-[#E091A6] font-medium">
                      {item.upgraded}
                    </span>
                  </div>
                  <p className="text-xs text-[#F5EFF2]/60">{item.rationale}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Model B2 Response */}
          <div className="rounded-xl bg-[#241B2F] border border-[#A882DD]/30 p-5 space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A882DD]">
              Model B2 Phrasing Reference
            </p>
            <p className="font-editorial italic text-base leading-relaxed text-[#F5EFF2]/90">
              « {evaluation.modelResponseSnippet} »
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
