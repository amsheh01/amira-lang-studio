"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Award,
  BarChart3,
  BookOpenCheck,
  Compass,
  Flame,
  Menu,
  Mic,
  Sparkles,
  Target,
} from "lucide-react";
import AdaptiveWorkbook from "./AdaptiveWorkbook";
import ClassicalEngravings from "./ClassicalEngravings";
import FocusStudio from "./FocusStudio";
import LanguageDrawer from "./LanguageDrawer";
import MockTestsAnalytics from "./MockTestsAnalytics";
import PathwayDrawer from "./PathwayDrawer";
import PathwayMap from "./PathwayMap";
import SpeakingPartner from "./SpeakingPartner";
import type { StudioSnapshot } from "@/lib/types";

type StudioTab = "pathway" | "focus" | "workbook" | "speaking" | "mocks";

const NAV_TABS: Array<{
  id: StudioTab;
  label: string;
  icon: typeof Target;
}> = [
  { id: "pathway", label: "Pathway", icon: Compass },
  { id: "focus", label: "Focus Studio", icon: Target },
  { id: "workbook", label: "Adaptive Workbook", icon: BookOpenCheck },
  { id: "speaking", label: "Speaking Partner", icon: Mic },
  { id: "mocks", label: "Mock Tests", icon: BarChart3 },
];

export default function StudioShell() {
  const [snapshot, setSnapshot] = useState<StudioSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<StudioTab>("pathway");
  const [preselectedExamId, setPreselectedExamId] = useState<string | null>(null);
  const [languageDrawerOpen, setLanguageDrawerOpen] = useState(false);
  const [pathwayDrawerOpen, setPathwayDrawerOpen] = useState(false);
  const [submittingMission, setSubmittingMission] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const refreshStudio = useCallback(async () => {
    const res = await fetch("/api/studio?lang=fr", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as StudioSnapshot;
      setSnapshot(data);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const res = await fetch("/api/studio?lang=fr", { cache: "no-store" });
        if (active && res.ok) {
          const data = (await res.json()) as StudioSnapshot;
          setSnapshot(data);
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

  const handleCompleteMission = async (payload: {
    durationMin: number;
    notes: string;
  }) => {
    if (!snapshot?.mission || submittingMission) return;
    setSubmittingMission(true);
    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          languageId: snapshot.activeLanguage.id,
          resourceId: snapshot.mission.resourceId,
          resourceTitle: snapshot.mission.resourceTitle,
          track: snapshot.mission.track,
          skill: snapshot.mission.targetSkill,
          level: snapshot.mission.level,
          durationMin: payload.durationMin,
          notes: payload.notes,
        }),
      });
      const data = await res.json();
      if (res.ok && data.snapshot) {
        const nextSnap = data.snapshot as StudioSnapshot;
        setSnapshot(nextSnap);
        const unlocked = nextSnap.newlyUnlockedMilestones;
        setToast(
          unlocked && unlocked.length > 0
            ? `Session logged · Unlocked CEFR milestone: ${unlocked[0]}`
            : `Completed ${snapshot.mission.targetSkill} (${payload.durationMin}m) — next mission ready.`
        );
      }
    } finally {
      setSubmittingMission(false);
    }
  };

  const handleProgressUpdated = async (unlockedMilestones: string[]) => {
    await refreshStudio();
    if (unlockedMilestones.length > 0) {
      setToast(`CEFR Pathway updated — unlocked ${unlockedMilestones[0]}`);
    }
  };

  const completedStages = snapshot?.pathway.completedStageCount ?? 0;
  const totalStages = snapshot?.pathway.totalStageCount ?? 21;
  const currentLevel = snapshot?.pathway.currentLevel ?? "A2";

  return (
    <div className="relative min-h-screen flex flex-col bg-[#14101A] text-[#F5EFF2]">
      <ClassicalEngravings />

      {/* Top Editorial Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#F5EFF2]/8 bg-[#14101A]/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Top-Left Sliding Language Sidebar Trigger */}
          <button
            id="open-language-drawer-btn"
            type="button"
            onClick={() => setLanguageDrawerOpen(true)}
            className="h-10 px-3 rounded-xl bg-[#1E1726] hover:bg-[#271F32] border border-[#F5EFF2]/10 flex items-center gap-2.5 transition-colors cursor-pointer"
            aria-label="Open language sidebar"
          >
            <Menu className="w-4 h-4 text-[#E091A6]" />
            <div className="text-left hidden sm:block">
              <span className="block text-xs font-semibold text-[#F5EFF2] leading-none">
                {snapshot?.activeLanguage.name ?? "French"} · {currentLevel}
              </span>
              <span className="block text-[10px] text-[#E091A6] mt-0.5 leading-none">
                A2 → B1 → B2
              </span>
            </div>
          </button>

          {/* Center Brand */}
          <div className="text-center">
            <span className="font-editorial text-lg sm:text-xl font-semibold tracking-tight text-[#F5EFF2]">
              Amira{" "}
              <span className="italic text-[#E091A6] font-medium">
                Lang Studio
              </span>
            </span>
          </div>

          {/* Right Controls: Streak + Auto CEFR Pathway Drawer */}
          <div className="flex items-center gap-2.5">
            {snapshot && (
              <div
                className="hidden md:flex items-center gap-1.5 px-3 h-10 rounded-xl bg-[#1E1726] border border-[#F5EFF2]/8 text-xs tabular-nums"
                title="Current study streak"
              >
                <Flame className="w-3.5 h-3.5 text-[#E091A6]" />
                <span className="font-semibold text-[#F5EFF2]">
                  {snapshot.streak}d
                </span>
              </div>
            )}

            <button
              id="open-pathway-drawer-btn"
              type="button"
              onClick={() => setPathwayDrawerOpen(true)}
              className="h-10 px-3.5 rounded-xl bg-[#1E1726] hover:bg-[#271F32] border border-[#E091A6]/30 flex items-center gap-2 text-xs font-medium text-[#F5EFF2] transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#E091A6]" />
              <span className="hidden sm:inline">Stages</span>
              <span className="px-1.5 py-0.5 rounded bg-[#E091A6]/18 text-[#E091A6] text-[10px] font-semibold tabular-nums">
                {completedStages}/{totalStages}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-7">
        {/* Toast Notification */}
        {toast && (
          <div
            role="status"
            className="rounded-xl bg-[#241B2F] border border-[#E091A6]/45 px-4 py-3 flex items-center justify-between gap-4 text-sm animate-atelier-in"
          >
            <div className="flex items-center gap-2.5 text-[#F5EFF2]">
              <Sparkles className="w-4 h-4 text-[#E091A6] shrink-0" />
              <span>{toast}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-xs text-[#F5EFF2]/55 hover:text-[#F5EFF2] cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Studio Workspace Navigation Tabs */}
        <nav
          aria-label="Studio Sections"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`studio-tab-${tab.id}`}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`h-10 px-4 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#E091A6] text-[#14101A] font-semibold shadow-sm"
                    : "bg-[#1E1726]/85 text-[#F5EFF2]/75 border border-[#F5EFF2]/10 hover:border-[#E091A6]/35 hover:text-[#F5EFF2]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Section Body */}
        {loading || !snapshot ? (
          <div className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 p-10 animate-pulse space-y-5">
            <div className="h-4 w-44 bg-[#2A2036] rounded" />
            <div className="h-9 w-2/3 bg-[#2A2036] rounded" />
            <div className="h-24 w-full bg-[#2A2036] rounded-xl" />
          </div>
        ) : (
          <>
            {activeTab === "pathway" && (
              <PathwayMap
                pathway={snapshot.pathway}
                unitProgress={snapshot.unitProgress}
                b1Readiness={snapshot.b1Readiness}
                onSnapshotUpdated={(nextSnap, msg) => {
                  setSnapshot(nextSnap);
                  if (msg) setToast(msg);
                }}
                onLaunchExamStage={(examPaperId) => {
                  setPreselectedExamId(examPaperId);
                  setActiveTab("mocks");
                }}
              />
            )}

            {activeTab === "focus" && (
              <FocusStudio
                key={snapshot.mission?.resourceId ?? "none"}
                mission={snapshot.mission}
                resources={snapshot.resources}
                weakAreas={snapshot.weakAreas}
                recentSkills={snapshot.recentSkills}
                completedTodayCount={snapshot.completedTodayCount}
                submitting={submittingMission}
                onCompleteMission={handleCompleteMission}
              />
            )}

            {activeTab === "workbook" && (
              <AdaptiveWorkbook
                weakAreas={snapshot.weakAreas}
                unlockedLevels={snapshot.pathway.unlockedLevels}
                currentLevel={snapshot.pathway.currentLevel}
                onOpenSpeakingStudio={() => setActiveTab("speaking")}
                onProgressUpdated={handleProgressUpdated}
              />
            )}

            {activeTab === "speaking" && (
              <SpeakingPartner
                unlockedLevels={snapshot.pathway.unlockedLevels}
                onProgressUpdated={handleProgressUpdated}
              />
            )}

            {activeTab === "mocks" && (
              <MockTestsAnalytics
                mockTests={snapshot.mockTests}
                skillTrends={snapshot.skillTrends}
                unlockedLevels={snapshot.pathway.unlockedLevels}
                preselectedExamId={preselectedExamId}
                onClearPreselectedExam={() => setPreselectedExamId(null)}
                onSnapshotUpdated={(nextSnap) => {
                  setSnapshot(nextSnap);
                  const unlocked = nextSnap.newlyUnlockedMilestones;
                  setToast(
                    unlocked && unlocked.length > 0
                      ? `DELF exam saved · Unlocked CEFR milestone: ${unlocked[0]}`
                      : "DELF exam saved — Line Graph & Pathway updated automatically."
                  );
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Slide-Over Drawers */}
      <LanguageDrawer
        open={languageDrawerOpen}
        onClose={() => setLanguageDrawerOpen(false)}
        languages={snapshot?.languages ?? []}
        activeLanguageId={snapshot?.activeLanguage.id ?? "fr"}
        resources={snapshot?.resources ?? []}
        storageMode={snapshot?.storageMode ?? "preview"}
      />

      <PathwayDrawer
        open={pathwayDrawerOpen}
        onClose={() => setPathwayDrawerOpen(false)}
        milestones={snapshot?.milestones ?? []}
        completedCount={snapshot?.completedCount ?? 0}
        averageQuizScore={snapshot?.averageQuizScore ?? null}
      />
    </div>
  );
}
