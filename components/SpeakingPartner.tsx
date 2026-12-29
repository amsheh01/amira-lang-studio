"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  Lock,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import type {
  RichSpeakingReport,
  TurnCoachingFeedback,
} from "@/lib/speaking-evaluator";
import type { CefrLevel, SpeakingPrompt } from "@/lib/types";

interface SpeakingPartnerProps {
  unlockedLevels: CefrLevel[];
  onProgressUpdated: (unlockedMilestones: string[]) => Promise<void>;
}

interface ChatMessage {
  id: string;
  role: "tutor" | "user";
  text: string;
  translationEn?: string;
  coaching?: {
    accentScore: number;
    naturalnessScore: number;
    structureScore: number;
    accentTip: string;
    naturalRewrite: string;
    structureTip: string;
    usedLiveAudioAI: boolean;
  };
}

interface SpeechRecognitionResultItem {
  transcript: string;
  confidence?: number;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<SpeechRecognitionResultItem>>;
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

async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = result.indexOf(",");
      resolve(commaIdx !== -1 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export default function SpeakingPartner({
  unlockedLevels,
  onProgressUpdated,
}: SpeakingPartnerProps) {
  const [prompts, setPrompts] = useState<SpeakingPrompt[]>([]);
  const [geminiAudioEnabled, setGeminiAudioEnabled] = useState(false);
  const [selectedPromptId, setSelectedPromptId] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draftText, setDraftText] = useState("");
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [recording, setRecording] = useState(false);
  const [sendingTurn, setSendingTurn] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<RichSpeakingReport | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const latestConfidenceRef = useRef<number | null>(null);
  const confidencesHistoryRef = useRef<number[]>([]);
  const pendingAudioBlobRef = useRef<Blob | null>(null);

  const speakFrench = useCallback((frenchText: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(frenchText);
    utterance.lang = "fr-FR";
    utterance.rate = 0.96;
    const voices = window.speechSynthesis.getVoices();
    const frVoice = voices.find((v) => v.lang.toLowerCase().startsWith("fr"));
    if (frVoice) utterance.voice = frVoice;
    window.speechSynthesis.speak(utterance);
  }, []);

  const startConversationForPrompt = useCallback((prompt: SpeakingPrompt) => {
    setSelectedPromptId(prompt.id);
    setMessages([
      {
        id: `tutor-init-${prompt.id}`,
        role: "tutor",
        text: prompt.promptFr,
        translationEn: prompt.promptEn,
      },
    ]);
    setDraftText("");
    setReport(null);
    setError(null);
    setSpeechNotice(null);
    confidencesHistoryRef.current = [];
    pendingAudioBlobRef.current = null;
  }, []);

  useEffect(() => {
    let active = true;
    async function loadPrompts() {
      const res = await fetch("/api/speaking", { cache: "no-store" });
      const data = await res.json();
      if (active && res.ok && Array.isArray(data.prompts)) {
        const list = data.prompts as SpeakingPrompt[];
        setPrompts(list);
        setGeminiAudioEnabled(Boolean(data.geminiAudioEnabled));
        const firstUnlocked =
          list.find((p) => unlockedLevels.includes(p.level)) ?? list[0];
        if (firstUnlocked) {
          startConversationForPrompt(firstUnlocked);
        }
      }
    }
    void loadPrompts();
    return () => {
      active = false;
      recognitionRef.current?.stop();
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [startConversationForPrompt, unlockedLevels]);

  const currentPrompt =
    prompts.find((p) => p.id === selectedPromptId) ??
    prompts.find((p) => unlockedLevels.includes(p.level)) ??
    prompts[0] ??
    null;

  async function toggleMicRecording() {
    setSpeechNotice(null);
    setError(null);

    if (recording) {
      recognitionRef.current?.stop();
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }
      setRecording(false);
      return;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    latestConfidenceRef.current = null;
    pendingAudioBlobRef.current = null;
    audioChunksRef.current = [];

    // 1. Start real microphone audio capture (for Gemini multimodal accent listening)
    if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
        };
        recorder.onstop = () => {
          if (audioChunksRef.current.length > 0) {
            pendingAudioBlobRef.current = new Blob(audioChunksRef.current, {
              type: recorder.mimeType || "audio/webm",
            });
          }
          stream.getTracks().forEach((t) => t.stop());
        };
        mediaRecorderRef.current = recorder;
        recorder.start();
      } catch {
        setSpeechNotice(
          "Microphone permission wasn't granted — you can still type your French reply below."
        );
      }
    }

    // 2. Start live French speech-to-text recognition with confidence scoring
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechRec = win.SpeechRecognition ?? win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setSpeechNotice(
        "Recording audio — live French transcription isn't available in this browser, so you can also type what you said below."
      );
      setRecording(true);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = "fr-FR";
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (event) => {
      let combined = "";
      const confs: number[] = [];
      for (let i = 0; i < event.results.length; i++) {
        const item = event.results[i][0];
        combined += `${item.transcript} `;
        if (typeof item.confidence === "number" && item.confidence > 0) {
          confs.push(item.confidence);
        }
      }
      setDraftText(combined.trim());
      if (confs.length > 0) {
        latestConfidenceRef.current =
          confs.reduce((a, b) => a + b, 0) / confs.length;
      }
    };
    rec.onerror = () => {
      setRecording(false);
    };
    rec.onend = () => {
      setRecording(false);
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }
    };

    recognitionRef.current = rec;
    rec.start();
    setRecording(true);
  }

  async function handleSendTurn() {
    if (!currentPrompt || sendingTurn) return;

    // Stop active recording cleanly before sending
    if (recording) {
      recognitionRef.current?.stop();
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }
      setRecording(false);
      await new Promise((r) => setTimeout(r, 180));
    }

    const spokenText = draftText.trim();
    const audioBlob = pendingAudioBlobRef.current;

    if (!spokenText && !audioBlob) return;

    setSendingTurn(true);
    setError(null);

    const confidence = latestConfidenceRef.current;
    if (typeof confidence === "number") {
      confidencesHistoryRef.current.push(confidence);
    }

    let audioBase64: string | null = null;
    let audioMimeType: string | null = null;
    if (audioBlob && audioBlob.size < 4_000_000) {
      try {
        audioBase64 = await blobToBase64(audioBlob);
        audioMimeType = audioBlob.type || "audio/webm";
      } catch {
        audioBase64 = null;
      }
    }

    const history = messages.map((m) => ({ role: m.role, text: m.text }));

    try {
      const res = await fetch("/api/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "turn",
          promptId: currentPrompt.id,
          transcript: spokenText,
          history,
          audioBase64,
          audioMimeType,
          speechConfidence: confidence,
        }),
      });
      const data = (await res.json()) as TurnCoachingFeedback & {
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Could not send speaking turn.");
        return;
      }

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        text: spokenText || "(Voice recording sent)",
        coaching: {
          accentScore: data.accentScore,
          naturalnessScore: data.naturalnessScore,
          structureScore: data.structureScore,
          accentTip: data.accentTip,
          naturalRewrite: data.naturalRewrite,
          structureTip: data.structureTip,
          usedLiveAudioAI: data.usedLiveAudioAI,
        },
      };

      const tutorMsg: ChatMessage = {
        id: `tutor-${Date.now() + 1}`,
        role: "tutor",
        text: data.tutorReplyFr,
        translationEn: data.tutorReplyEn,
      };

      setMessages((prev) => [...prev, userMsg, tutorMsg]);
      setDraftText("");
      pendingAudioBlobRef.current = null;
      latestConfidenceRef.current = null;

      if (autoSpeak && data.tutorReplyFr) {
        speakFrench(data.tutorReplyFr);
      }
    } catch {
      setError("Network error during French conversation.");
    } finally {
      setSendingTurn(false);
    }
  }

  async function handleFinishConversation() {
    if (!currentPrompt || finishing) return;
    const userTurns = messages.filter((m) => m.role === "user");
    const combinedTranscript = userTurns.map((m) => m.text).join(" ").trim();
    if (combinedTranscript.length < 10) {
      setError("Say at least one full French reply before finishing your report.");
      return;
    }

    setFinishing(true);
    setError(null);
    const avgConfidence =
      confidencesHistoryRef.current.length > 0
        ? confidencesHistoryRef.current.reduce((a, b) => a + b, 0) /
          confidencesHistoryRef.current.length
        : null;

    try {
      const res = await fetch("/api/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "finish",
          promptId: currentPrompt.id,
          transcript: combinedTranscript,
          inputMode: "mic",
          speechConfidence: avgConfidence,
          languageId: "fr",
          logSession: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to generate full speaking report.");
        return;
      }
      const fullReport = data as RichSpeakingReport;
      setReport(fullReport);
      await onProgressUpdated(fullReport.unlockedMilestones ?? []);
    } catch {
      setError("Network error while saving speaking report.");
    } finally {
      setFinishing(false);
    }
  }

  const userTurnCount = messages.filter((m) => m.role === "user").length;

  return (
    <div className="space-y-6 animate-atelier-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] mb-1">
            <Volume2 className="w-3.5 h-3.5" />
            <span>
              Live French AI Conversation · Unlocked: {unlockedLevels.join(" → ")}
            </span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2]">
            AI Speaking Partner
          </h1>
          <p className="text-xs text-[#F5EFF2]/60 mt-1">
            Talk back and forth with your French AI tutor — get live feedback on your <strong>accent</strong>, <strong>naturalness</strong>, and <strong>sentence structure</strong> after every turn.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAutoSpeak((v) => !v)}
          className="h-9 px-3.5 rounded-xl bg-[#1E1726] border border-[#F5EFF2]/10 text-xs text-[#F5EFF2]/80 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          {autoSpeak ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#E091A6]" />
              <span>AI Voice: On</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-[#F5EFF2]/45" />
              <span>AI Voice: Muted</span>
            </>
          )}
        </button>
      </div>

      {/* Topic Selector (Level-Gated) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {prompts.map((prompt) => {
          const isUnlocked = unlockedLevels.includes(prompt.level);
          const isSelected = prompt.id === currentPrompt?.id;
          return (
            <button
              key={prompt.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => startConversationForPrompt(prompt)}
              className={`text-left rounded-xl p-4 border transition-all ${
                !isUnlocked
                  ? "bg-[#181220]/70 border-[#F5EFF2]/8 opacity-55 cursor-not-allowed"
                  : isSelected
                    ? "bg-[#241B2F] border-[#E091A6]/55 cursor-pointer"
                    : "bg-[#1E1726]/80 border-[#F5EFF2]/8 hover:border-[#A882DD]/40 cursor-pointer"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E091A6]">
                  DELF {prompt.level}
                </span>
                {isUnlocked ? (
                  <span className="text-[10px] text-[#A882DD]">Live Chat</span>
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

      {/* Live Voice Conversation Studio */}
      {currentPrompt && (
        <section className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 overflow-hidden shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)]">
          {/* Conversation Top Bar */}
          <div className="px-6 py-4 border-b border-[#F5EFF2]/8 flex flex-wrap items-center justify-between gap-3 bg-[#191321]/70">
            <div>
              <p className="text-[11px] font-medium text-[#A882DD]">
                {currentPrompt.category}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-1">
                {currentPrompt.targetExpressions.map((expr) => (
                  <span
                    key={expr}
                    className="px-2 py-0.5 rounded bg-[#14101A] border border-[#F5EFF2]/10 text-[10px] text-[#E091A6]"
                  >
                    {expr}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => startConversationForPrompt(currentPrompt)}
                className="h-8 px-3 rounded-lg bg-[#14101A] hover:bg-[#271F32] border border-[#F5EFF2]/10 text-[11px] text-[#F5EFF2]/70 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Restart</span>
              </button>

              <button
                id="finish-speaking-chat-btn"
                type="button"
                disabled={userTurnCount === 0 || finishing}
                onClick={() => void handleFinishConversation()}
                className="h-8 px-3.5 rounded-lg bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-40 text-[#14101A] font-semibold text-[11px] inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
              >
                <Award className="w-3.5 h-3.5" />
                <span>
                  {finishing ? "Scoring..." : "Finish & Full Report"}
                </span>
              </button>
            </div>
          </div>

          {/* Chat Thread */}
          <div className="p-5 sm:p-6 space-y-5 max-h-[460px] overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                } space-y-2`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed ${
                    msg.role === "tutor"
                      ? "bg-[#251C31] border border-[#A882DD]/30 text-[#F5EFF2]"
                      : "bg-[#E091A6]/18 border border-[#E091A6]/40 text-[#F5EFF2]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E091A6]">
                      {msg.role === "tutor" ? "Camille · AI Tutor" : "You"}
                    </span>
                    {msg.role === "tutor" && (
                      <button
                        type="button"
                        onClick={() => speakFrench(msg.text)}
                        className="text-[11px] text-[#A882DD] hover:text-[#F5EFF2] inline-flex items-center gap-1 cursor-pointer"
                        title="Listen to French pronunciation"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Listen</span>
                      </button>
                    )}
                  </div>
                  <p className="font-editorial text-[15px]">{msg.text}</p>
                  {msg.translationEn && (
                    <p className="text-[11px] text-[#F5EFF2]/50 mt-1.5">
                      {msg.translationEn}
                    </p>
                  )}
                </div>

                {/* Live Per-Turn Accent, Naturalness & Structure Coaching */}
                {msg.coaching && (
                  <div className="max-w-[88%] w-full rounded-xl bg-[#14101A]/90 border border-[#F5EFF2]/10 p-3.5 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#E091A6]/15 text-[#E091A6] font-semibold tabular-nums">
                        Accent {msg.coaching.accentScore}%
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#A882DD]/18 text-[#A882DD] font-semibold tabular-nums">
                        Natural {msg.coaching.naturalnessScore}%
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F5EFF2]/8 text-[#F5EFF2]/85 font-semibold tabular-nums">
                        Structure {msg.coaching.structureScore}%
                      </span>
                      {msg.coaching.usedLiveAudioAI && (
                        <span className="text-[10px] text-[#E091A6]">
                          · Live Audio Analyzed
                        </span>
                      )}
                    </div>

                    <p className="text-[#F5EFF2]/80">
                      <strong className="text-[#E091A6]">Natural French:</strong>{" "}
                      <span className="italic">« {msg.coaching.naturalRewrite} »</span>
                    </p>
                    <p className="text-[#F5EFF2]/65">
                      <strong className="text-[#A882DD]">Accent tip:</strong>{" "}
                      {msg.coaching.accentTip}
                    </p>
                    <p className="text-[#F5EFF2]/65">
                      <strong className="text-[#F5EFF2]/85">Structure:</strong>{" "}
                      {msg.coaching.structureTip}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Voice + Input Composer */}
          <div className="p-4 sm:p-5 border-t border-[#F5EFF2]/10 bg-[#14101A]/75 space-y-3">
            {speechNotice && (
              <p className="text-xs text-[#A882DD]">{speechNotice}</p>
            )}
            {error && (
              <p role="alert" className="text-xs text-[#E091A6]">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                id="speaking-mic-btn"
                type="button"
                onClick={() => void toggleMicRecording()}
                className={`h-11 px-4 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 ${
                  recording
                    ? "bg-[#E091A6] text-[#14101A]"
                    : "bg-[#271F32] hover:bg-[#322742] text-[#F5EFF2] border border-[#E091A6]/45"
                }`}
              >
                {recording ? (
                  <>
                    <MicOff className="w-4 h-4" />
                    <span>Stop Mic</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 text-[#E091A6]" />
                    <span>Speak French</span>
                  </>
                )}
              </button>

              <input
                id="speaking-transcript-input"
                type="text"
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void handleSendTurn();
                  }
                }}
                placeholder={
                  recording
                    ? "Listening in French (fr-FR)..."
                    : "Speak with mic or type your French reply..."
                }
                className="flex-1 h-11 px-4 rounded-xl bg-[#1E1726] border border-[#F5EFF2]/12 text-sm text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6]"
              />

              <button
                id="send-speaking-turn-btn"
                type="button"
                disabled={sendingTurn || (!draftText.trim() && !recording)}
                onClick={() => void handleSendTurn()}
                className="h-11 px-5 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-45 text-[#14101A] font-semibold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sendingTurn ? "Listening..." : "Send"}</span>
              </button>
            </div>

            {!geminiAudioEnabled && (
              <p className="text-[11px] text-[#F5EFF2]/40">
                Tip: Add <code className="text-[#A882DD]">GEMINI_API_KEY</code> in Vercel Environment Variables to enable real-time Gemini multimodal audio listening for direct accent analysis.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Full Conversation DELF Report */}
      {report && (
        <section
          aria-label="DELF Speaking Full Report"
          className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/40 p-6 sm:p-8 space-y-6 animate-atelier-in"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#F5EFF2]/10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Conversation Evaluated &amp; Logged to Firestore
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-[#F5EFF2] mt-1">
                Estimated Level: {report.levelEstimate}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-3.5 py-2 rounded-xl bg-[#14101A] border border-[#F5EFF2]/10 text-center">
                <p className="text-[10px] text-[#F5EFF2]/45">Accent</p>
                <p className="font-editorial text-lg font-semibold text-[#E091A6] tabular-nums">
                  {report.accentScore}/25
                </p>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-[#14101A] border border-[#F5EFF2]/10 text-center">
                <p className="text-[10px] text-[#F5EFF2]/45">Naturalness</p>
                <p className="font-editorial text-lg font-semibold text-[#A882DD] tabular-nums">
                  {report.naturalnessScore}/25
                </p>
              </div>
              <div className="px-4 py-2 rounded-xl bg-[#14101A] border border-[#E091A6]/35 text-center">
                <p className="text-[10px] text-[#F5EFF2]/50">DELF Overall</p>
                <p className="font-editorial text-xl font-semibold text-[#F5EFF2] tabular-nums">
                  {report.overallScore}/25
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {report.criteria.map((c) => (
              <div
                key={c.name}
                className="rounded-xl bg-[#14101A]/85 border border-[#F5EFF2]/8 p-4 space-y-2"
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
                  <span className="text-sm font-semibold text-[#E091A6] tabular-nums">
                    {c.score}/25
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#F5EFF2]/75">
                  {c.feedback}
                </p>
              </div>
            ))}
          </div>

          {/* Natural Parisian Phrasing Upgrades */}
          <div className="space-y-2.5">
            <h4 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
              More Natural French Phrasing
            </h4>
            {report.phrasingUpgrades.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#14101A]/80 border border-[#F5EFF2]/8 p-4 space-y-1"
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
        </section>
      )}
    </div>
  );
}
