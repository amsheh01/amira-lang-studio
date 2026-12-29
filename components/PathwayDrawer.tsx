"use client";

import { Award, CheckCircle2, Circle, Sparkles, X } from "lucide-react";
import type { CefrLevel, PathwayMilestoneDoc } from "@/lib/types";

interface PathwayDrawerProps {
  open: boolean;
  onClose: () => void;
  milestones: PathwayMilestoneDoc[];
  completedCount: number;
  averageQuizScore: number | null;
}

const LEVELS: CefrLevel[] = ["A2", "B1", "B2"];

const LEVEL_SUBTITLES: Record<CefrLevel, string> = {
  A2: "Foundation Consolidation",
  B1: "DELF B1 Independence",
  B2: "DELF B2 Mastery & Nuance",
};

export default function PathwayDrawer({
  open,
  onClose,
  milestones,
  completedCount,
  averageQuizScore,
}: PathwayDrawerProps) {
  const totalCompleted = milestones.filter((m) => m.completed).length;
  const totalMilestones = milestones.length || 1;
  const overallPercent = Math.round((totalCompleted / totalMilestones) * 100);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-[#0A070F]/70 backdrop-blur-[3px] transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Sliding Right Drawer */}
      <aside
        id="pathway-progress-drawer"
        aria-label="Auto CEFR Progress and Pathway"
        aria-hidden={!open}
        className={`fixed top-0 right-0 bottom-0 z-50 w-[410px] max-w-[92vw] bg-[#191321] border-l border-[#F5EFF2]/10 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="px-6 py-5 border-b border-[#F5EFF2]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Award className="w-4 h-4 text-[#E091A6]" />
            <h2 className="font-editorial text-lg font-semibold tracking-tight text-[#F5EFF2]">
              Progress &amp; CEFR Pathway
            </h2>
          </div>
          <button
            id="close-pathway-drawer-btn"
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#F5EFF2]/60 hover:text-[#F5EFF2] hover:bg-[#F5EFF2]/8 transition-colors cursor-pointer"
            aria-label="Close pathway drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Overall Readiness Header */}
        <div className="px-6 py-5 border-b border-[#F5EFF2]/10 bg-[#1E1726]/70">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-xs font-medium text-[#F5EFF2]/75 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E091A6]" />
              Auto-Synced French Pathway (A2 → B2)
            </span>
            <span className="text-sm font-semibold text-[#E091A6] tabular-nums">
              {totalCompleted}/{milestones.length} ({overallPercent}%)
            </span>
          </div>

          <div className="h-2 rounded-full bg-[#14101A] overflow-hidden border border-[#F5EFF2]/8">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${overallPercent}%`,
                background: "linear-gradient(90deg, #A882DD 0%, #E091A6 100%)",
              }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-[#F5EFF2]/55">
            <span>{completedCount} sessions logged</span>
            <span>
              Avg quiz score:{" "}
              <strong className="text-[#F5EFF2]/85">
                {averageQuizScore !== null ? `${averageQuizScore}%` : "—"}
              </strong>
            </span>
          </div>
        </div>

        {/* A2 / B1 / B2 Milestone Sections */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {LEVELS.map((level) => {
            const tierItems = milestones.filter((m) => m.level === level);
            const tierDone = tierItems.filter((m) => m.completed).length;

            return (
              <section key={level} className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2.5">
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-[#E091A6]/16 text-[#E091A6] border border-[#E091A6]/28">
                      {level}
                    </span>
                    <h3 className="font-editorial text-base font-semibold text-[#F5EFF2]">
                      {LEVEL_SUBTITLES[level]}
                    </h3>
                  </div>
                  <span className="text-xs text-[#F5EFF2]/50 tabular-nums">
                    {tierDone}/{tierItems.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {tierItems.map((milestone) => (
                    <div
                      key={milestone.id}
                      className={`rounded-xl p-3.5 border transition-colors ${
                        milestone.completed
                          ? "bg-[#231B2E] border-[#E091A6]/32"
                          : "bg-[#1E1726]/65 border-[#F5EFF2]/8"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {milestone.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-[#E091A6] shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#F5EFF2]/25 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={`text-sm font-medium leading-snug ${
                                milestone.completed
                                  ? "text-[#F5EFF2]"
                                  : "text-[#F5EFF2]/80"
                              }`}
                            >
                              {milestone.title}
                            </p>
                          </div>
                          <p className="text-xs text-[#F5EFF2]/55 mt-1 leading-relaxed">
                            {milestone.description}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px]">
                            <span className="px-1.5 py-0.5 rounded bg-[#14101A] text-[#A882DD] border border-[#A882DD]/25 uppercase tracking-wider font-medium">
                              {milestone.skill}
                            </span>
                            <span className="text-[#F5EFF2]/45">
                              {milestone.criteriaLabel}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="px-6 py-3.5 border-t border-[#F5EFF2]/10 bg-[#14101A]/75 text-[11px] text-[#F5EFF2]/50">
          Milestones check off automatically in Firestore as you complete Focus Studio sessions, Adaptive Workbook drills, and DELF exams.
        </div>
      </aside>
    </>
  );
}
