"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookMarked,
  Check,
  Clock,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { DailyMission, ResourceDoc, Skill } from "@/lib/types";

interface FocusStudioProps {
  mission: DailyMission | null;
  resources: ResourceDoc[];
  weakAreas: Skill[];
  recentSkills: Skill[];
  completedTodayCount: number;
  submitting: boolean;
  onCompleteMission: (payload: {
    durationMin: number;
    notes: string;
  }) => Promise<void>;
}

const TIMER_PRESETS = [15, 25, 30, 45];

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function FocusStudio({
  mission,
  resources,
  weakAreas,
  recentSkills,
  completedTodayCount,
  submitting,
  onCompleteMission,
}: FocusStudioProps) {
  const defaultMinutes = mission?.suggestedDurationMin ?? 25;
  const [selectedMinutes, setSelectedMinutes] = useState(defaultMinutes);
  const [secondsLeft, setSecondsLeft] = useState(defaultMinutes * 60);
  const [running, setRunning] = useState(false);
  const [notes, setNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);

  // Countdown tick
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const totalSeconds = selectedMinutes * 60;
  const elapsedSeconds = Math.max(0, totalSeconds - secondsLeft);
  const progressRatio = totalSeconds > 0 ? elapsedSeconds / totalSeconds : 0;

  const ringRadius = 52;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - progressRatio);

  const handleSelectPreset = (mins: number) => {
    setRunning(false);
    setSelectedMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const handleResetTimer = () => {
    setRunning(false);
    setSecondsLeft(selectedMinutes * 60);
  };

  const handleComplete = async () => {
    const studiedMin =
      elapsedSeconds >= 60
        ? Math.max(1, Math.round(elapsedSeconds / 60))
        : selectedMinutes;
    setRunning(false);
    await onCompleteMission({ durationMin: studiedMin, notes });
    setNotes("");
    setShowNotes(false);
  };

  const groupedResources = useMemo(() => {
    const order: ResourceDoc["track"][] = [
      "Core Track",
      "Skill Support",
      "Exam Prep",
      "Authentic Media",
    ];
    return order
      .map((track) => ({
        track,
        items: resources.filter((r) => r.track === track),
      }))
      .filter((g) => g.items.length > 0);
  }, [resources]);

  if (!mission) {
    return (
      <section className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 p-8 text-center">
        <h2 className="font-editorial text-2xl text-[#F5EFF2] mb-2">
          All French Resources Completed
        </h2>
        <p className="text-sm text-[#F5EFF2]/65">
          Add new resources in Firestore or seed your studio to generate a new daily mission.
        </p>
      </section>
    );
  }

  return (
    <div className="space-y-8 animate-atelier-in">
      {/* Primary Daily Mission + Focus Timer Split */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-6">
        {/* Daily Mission Card */}
        <article className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 p-7 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)]">
          <div>
            {/* Top Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#F5EFF2]/8">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Auto-Selected Mission</span>
                {completedTodayCount > 0 && (
                  <span className="text-[#A882DD] normal-case tracking-normal font-medium ml-1">
                    · {completedTodayCount} logged today
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#E091A6]/18 text-[#E091A6] border border-[#E091A6]/30">
                  {mission.targetSkill}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#A882DD]/16 text-[#A882DD] border border-[#A882DD]/28">
                  {mission.track} · {mission.level}
                </span>
              </div>
            </div>

            {/* Mission Title & Unit */}
            <div className="py-6">
              <h1
                id="focus-mission-title"
                className="font-editorial text-2xl sm:text-[31px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#F5EFF2] mb-2.5"
              >
                {mission.resourceTitle}
              </h1>
              <p className="text-sm text-[#F5EFF2]/65 mb-5">
                {mission.currentUnit} ·{" "}
                <span className="text-[#F5EFF2]/45">{mission.subtitle}</span>
              </p>

              {/* Automated Decision Rationale */}
              <div className="pl-4 border-l-2 border-[#E091A6]/75 py-0.5 text-sm leading-relaxed text-[#F5EFF2]/80">
                {mission.reason}
              </div>

              {/* Optional Session Notes */}
              <div className="mt-5">
                {!showNotes ? (
                  <button
                    type="button"
                    onClick={() => setShowNotes(true)}
                    className="text-xs text-[#F5EFF2]/50 hover:text-[#E091A6] transition-colors cursor-pointer"
                  >
                    + Add lesson reflection note
                  </button>
                ) : (
                  <input
                    id="focus-session-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Vocabulary learned, tricky grammar point, or page reached..."
                    className="w-full h-10 px-3.5 rounded-lg bg-[#14101A] border border-[#F5EFF2]/12 text-sm text-[#F5EFF2] placeholder:text-[#F5EFF2]/35 focus:border-[#E091A6]"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Primary Actions: NotebookLM Study Guide + Complete */}
          <div className="pt-4 border-t border-[#F5EFF2]/8 flex flex-col sm:flex-row gap-3">
            <a
              id="open-notebooklm-btn"
              href={mission.notebookLmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-12 px-5 rounded-xl bg-[#271F32] hover:bg-[#312640] border border-[#A882DD]/35 text-[#F5EFF2] font-medium text-sm transition-all flex items-center justify-center gap-2"
            >
              <BookMarked className="w-4 h-4 text-[#A882DD]" />
              <span>Open NotebookLM Study Guide</span>
              <ArrowUpRight className="w-4 h-4 text-[#E091A6]" />
            </a>

            <button
              id="complete-mission-btn"
              type="button"
              disabled={submitting}
              onClick={() => void handleComplete()}
              className="flex-1 h-12 px-5 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-60 text-[#14101A] font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:cursor-wait"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>{submitting ? "Saving to Firestore..." : "Mark Complete & Next"}</span>
            </button>
          </div>

          {/* Quiet external source link */}
          <div className="mt-3 flex items-center justify-between text-xs text-[#F5EFF2]/45">
            <a
              href={mission.resourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#E091A6] transition-colors"
            >
              <span>Open publisher / media resource</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            {weakAreas.length > 0 && (
              <span>
                Weak-area focus:{" "}
                <strong className="text-[#E091A6]/90 font-medium">
                  {weakAreas.join(" & ")}
                </strong>
              </span>
            )}
          </div>
        </article>

        {/* Focus Timer Card */}
        <aside
          aria-label="Focus Studio Timer"
          className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 p-6 flex flex-col items-center justify-between shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)]"
        >
          <div className="w-full flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5EFF2]/55 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#E091A6]" />
              Focus Timer
            </span>
            <span className="text-[11px] text-[#A882DD]">
              {running ? "In Session" : secondsLeft === 0 ? "Complete" : "Ready"}
            </span>
          </div>

          {/* Circular Progress Dial */}
          <div className="relative my-5 flex items-center justify-center">
            <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r={ringRadius}
                stroke="rgba(245, 239, 242, 0.08)"
                strokeWidth="4.5"
                fill="none"
              />
              <circle
                cx="60"
                cy="60"
                r={ringRadius}
                stroke="#E091A6"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                id="focus-timer-display"
                className="font-editorial text-3xl font-semibold tabular-nums text-[#F5EFF2]"
              >
                {formatTimer(secondsLeft)}
              </span>
              <span className="text-[11px] text-[#F5EFF2]/45 mt-0.5">
                {selectedMinutes} min target
              </span>
            </div>
          </div>

          {/* Presets */}
          <div className="grid grid-cols-4 gap-1.5 w-full mb-4">
            {TIMER_PRESETS.map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => handleSelectPreset(mins)}
                className={`py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  selectedMinutes === mins
                    ? "bg-[#E091A6]/20 text-[#E091A6] border border-[#E091A6]/40"
                    : "bg-[#14101A] text-[#F5EFF2]/60 border border-[#F5EFF2]/8 hover:text-[#F5EFF2]"
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="grid grid-cols-[1fr_auto] gap-2 w-full">
            <button
              id="focus-timer-toggle-btn"
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="h-10 rounded-xl bg-[#A882DD]/22 hover:bg-[#A882DD]/32 border border-[#A882DD]/40 text-[#F5EFF2] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {running ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{elapsedSeconds > 0 ? "Resume" : "Start Focus"}</span>
                </>
              )}
            </button>
            <button
              id="focus-timer-reset-btn"
              type="button"
              onClick={handleResetTimer}
              className="h-10 w-10 rounded-xl bg-[#14101A] hover:bg-[#261E31] border border-[#F5EFF2]/10 text-[#F5EFF2]/65 hover:text-[#F5EFF2] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Reset focus timer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </aside>
      </section>

      {/* Curriculum Books & Study Guides Library */}
      <section aria-labelledby="atelier-library-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="atelier-library-heading"
              className="font-editorial text-xl font-semibold text-[#F5EFF2]"
            >
              French Atelier Curriculum
            </h2>
            <p className="text-xs text-[#F5EFF2]/55 mt-0.5">
              Core Track · Skill Support · Exam Prep · Authentic Media — each paired with a NotebookLM Study Guide.
            </p>
          </div>
          {recentSkills.length > 0 && (
            <span className="text-xs text-[#F5EFF2]/50">
              Recent rotation:{" "}
              <span className="text-[#A882DD]">{recentSkills.join(" → ")}</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {groupedResources.flatMap(({ items }) => items).map((res) => {
            const isCurrent = res.id === mission.resourceId;
            return (
              <div
                key={res.id}
                className={`rounded-xl p-4 border transition-colors flex flex-col justify-between gap-3 ${
                  isCurrent
                    ? "bg-[#241B2F] border-[#E091A6]/40"
                    : "bg-[#1E1726]/85 border-[#F5EFF2]/8 hover:border-[#F5EFF2]/18"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E091A6]">
                      {res.track}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#14101A] text-[#A882DD] border border-[#A882DD]/25 font-medium">
                      {res.level}
                    </span>
                  </div>
                  <h3 className="font-editorial text-base font-semibold text-[#F5EFF2] leading-snug">
                    {res.title}
                  </h3>
                  <p className="text-xs text-[#F5EFF2]/55 mt-1">
                    {res.currentUnit}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F5EFF2]/8">
                  <span className="text-[11px] text-[#F5EFF2]/45 truncate">
                    {res.skills.join(" · ")}
                  </span>
                  <a
                    href={res.notebookLmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#E091A6] hover:text-[#F5EFF2] shrink-0 transition-colors"
                  >
                    <span>NotebookLM</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
