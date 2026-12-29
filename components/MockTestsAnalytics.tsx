"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  GraduationCap,
  Lock,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import DelfExamRunner, { type SafeDelfExam } from "./DelfExamRunner";
import ScoreLineChart, {
  type LineChartPoint,
  type MultiLineSeries,
} from "./ScoreLineChart";
import type {
  CefrLevel,
  DelfSkillKey,
  MockTestDoc,
  SkillTrend,
  StudioSnapshot,
} from "@/lib/types";

interface MockTestsAnalyticsProps {
  mockTests: MockTestDoc[];
  skillTrends: SkillTrend[];
  unlockedLevels: CefrLevel[];
  preselectedExamId?: string | null;
  onClearPreselectedExam?: () => void;
  onSnapshotUpdated: (snapshot: StudioSnapshot) => void;
}

type AnalyticsTab = "overview" | DelfSkillKey;
type OverviewChartMode = "total" | "skills";
type ExamLevelFilter = "ALL" | CefrLevel;

const SKILL_COLORS: Record<DelfSkillKey, string> = {
  listening: "#E091A6",
  reading: "#A882DD",
  writing: "#E8C297",
  speaking: "#84C9C0",
};

export default function MockTestsAnalytics({
  mockTests,
  skillTrends,
  unlockedLevels,
  preselectedExamId,
  onClearPreselectedExam,
  onSnapshotUpdated,
}: MockTestsAnalyticsProps) {
  const [activeTab, setActiveTab] = useState<AnalyticsTab>("overview");
  const [overviewMode, setOverviewMode] = useState<OverviewChartMode>("total");
  const [examFilter, setExamFilter] = useState<ExamLevelFilter>("ALL");
  const [manualActiveExamId, setManualActiveExamId] = useState<string | null>(
    null
  );
  const [exams, setExams] = useState<SafeDelfExam[]>([]);

  const activeExamId = manualActiveExamId ?? preselectedExamId ?? null;
  const closeExamRunner = () => {
    setManualActiveExamId(null);
    onClearPreselectedExam?.();
  };

  useEffect(() => {
    let active = true;
    async function loadExams() {
      const res = await fetch("/api/mock-tests/grade", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (active && Array.isArray(data.exams)) {
        setExams(data.exams);
      }
    }
    void loadExams();
    return () => {
      active = false;
    };
  }, []);

  // Chronological ascending order for the Line Graph (oldest -> newest)
  const ascendingTests = [...mockTests].reverse();

  const totalPoints: LineChartPoint[] = ascendingTests.map((t) => ({
    label: t.testName,
    date: t.date,
    level: t.level,
    value: t.totalScore,
  }));

  const multiSkillSeries: MultiLineSeries[] = skillTrends.map((t) => ({
    id: t.skill,
    label: t.label,
    color: SKILL_COLORS[t.skill],
    values: t.history.map((h) => h.score),
  }));

  const selectedTrend =
    activeTab === "overview"
      ? null
      : (skillTrends.find((t) => t.skill === activeTab) ?? null);

  const selectedSkillPoints: LineChartPoint[] = selectedTrend
    ? selectedTrend.history.map((h) => ({
        label: h.testName,
        date: h.date,
        level: h.level,
        value: h.score,
      }))
    : [];

  const filteredExams =
    examFilter === "ALL"
      ? exams
      : exams.filter((ex) => ex.level === examFilter);

  const firstUnlockedExam =
    exams.find((ex) => unlockedLevels.includes(ex.level)) ?? exams[0];

  function latestResultForExam(exam: SafeDelfExam): MockTestDoc | null {
    return (
      mockTests.find(
        (m) =>
          m.testName === exam.title ||
          m.testName.startsWith(exam.title)
      ) ?? null
    );
  }

  function renderTrendArrow(trend: SkillTrend["trend"], delta: number | null) {
    if (trend === "up" && delta !== null) {
      return (
        <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#E091A6]">
          ↗ +{delta}
        </span>
      );
    }
    if (trend === "down" && delta !== null) {
      return (
        <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#A882DD]">
          ↘ {delta}
        </span>
      );
    }
    return <span className="text-xs text-[#F5EFF2]/45">→ 0</span>;
  }

  return (
    <div className="space-y-7 animate-atelier-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] mb-1">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>On-Site DELF Exam Hall · Unlocked: {unlockedLevels.join(" → ")}</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2]">
            Mock Tests Analytics
          </h1>
          <p className="text-xs text-[#F5EFF2]/60 mt-1">
            Take complete DELF exams for your unlocked Pathway levels directly inside the studio — scores grade, save to Firestore, and plot on your Line Graph automatically.
          </p>
        </div>

        <button
          id="take-full-delf-exam-btn"
          type="button"
          onClick={() =>
            activeExamId
              ? closeExamRunner()
              : setManualActiveExamId(firstUnlockedExam?.id ?? null)
          }
          className="h-10 px-4 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <PlayCircle className="w-4 h-4" />
          <span>{activeExamId ? "Close Exam Hall" : "Start Unlocked Exam"}</span>
        </button>
      </div>

      {/* Active On-Site 4-Section DELF Exam Runner */}
      {activeExamId && exams.length > 0 && (
        <DelfExamRunner
          key={activeExamId}
          exams={exams.filter((ex) => unlockedLevels.includes(ex.level))}
          initialExamId={activeExamId}
          onClose={closeExamRunner}
          onExamGraded={(nextSnap) => onSnapshotUpdated(nextSnap)}
        />
      )}

      {/* Per-Skill Interactive Tabs with ↗ / ↘ Trend Indicators */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="mock-tab-overview"
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === "overview"
                ? "bg-[#E091A6] text-[#14101A]"
                : "bg-[#1E1726] text-[#F5EFF2]/75 border border-[#F5EFF2]/10 hover:border-[#E091A6]/40"
            }`}
          >
            All Skills
          </button>

          {skillTrends.map((t) => {
            const isSelected = activeTab === t.skill;
            const arrow = t.trend === "up" ? "↗" : t.trend === "down" ? "↘" : "→";
            return (
              <button
                key={t.skill}
                id={`mock-tab-${t.skill}`}
                type="button"
                onClick={() => setActiveTab(t.skill)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors inline-flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? "bg-[#271F32] text-[#F5EFF2] border border-[#E091A6]/60"
                    : "bg-[#1E1726] text-[#F5EFF2]/75 border border-[#F5EFF2]/10 hover:border-[#A882DD]/45"
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`text-[11px] font-semibold ${
                    t.trend === "up"
                      ? "text-[#E091A6]"
                      : t.trend === "down"
                        ? "text-[#A882DD]"
                        : "text-[#F5EFF2]/45"
                  }`}
                >
                  {arrow}
                </span>
              </button>
            );
          })}
        </div>

        {/* Toggle Total /100 vs 4-Skill Overlay in Overview tab */}
        {activeTab === "overview" && (
          <div className="inline-flex rounded-xl bg-[#1E1726] border border-[#F5EFF2]/10 p-1 text-[11px]">
            <button
              id="chart-mode-total"
              type="button"
              onClick={() => setOverviewMode("total")}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                overviewMode === "total"
                  ? "bg-[#2A2036] text-[#E091A6] font-semibold"
                  : "text-[#F5EFF2]/60 hover:text-[#F5EFF2]"
              }`}
            >
              Total /100
            </button>
            <button
              id="chart-mode-skills"
              type="button"
              onClick={() => setOverviewMode("skills")}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                overviewMode === "skills"
                  ? "bg-[#2A2036] text-[#E091A6] font-semibold"
                  : "text-[#F5EFF2]/60 hover:text-[#F5EFF2]"
              }`}
            >
              4-Skill Lines
            </button>
          </div>
        )}
      </div>

      {/* INTERACTIVE LINE GRAPH */}
      {activeTab === "overview" ? (
        overviewMode === "total" ? (
          <ScoreLineChart
            title="DELF Total Score Trajectory"
            subtitle="Auto-updated after every on-site exam · hover or click any point for details"
            maxValue={100}
            passThreshold={50}
            passLabel="DELF Pass (50/100)"
            points={totalPoints}
            accentColor="#E091A6"
          />
        ) : (
          <ScoreLineChart
            title="Four-Skill Comparison (/25)"
            subtitle="Listening, Reading, Writing & Speaking plotted together"
            maxValue={25}
            passThreshold={12.5}
            passLabel="Target Baseline (12.5/25)"
            points={totalPoints}
            multiSeries={multiSkillSeries}
          />
        )
      ) : selectedTrend ? (
        <ScoreLineChart
          title={`${selectedTrend.label} Trajectory`}
          subtitle={`${selectedTrend.frenchLabel} · scored out of 25`}
          maxValue={25}
          passThreshold={12.5}
          passLabel="50% Benchmark (12.5/25)"
          points={selectedSkillPoints}
          accentColor={SKILL_COLORS[selectedTrend.skill]}
        />
      ) : null}

      {/* Per-Skill Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {skillTrends.map((t) => {
          const isSelected = activeTab === t.skill;
          return (
            <button
              key={t.skill}
              type="button"
              onClick={() => setActiveTab(t.skill)}
              className={`text-left rounded-2xl p-4 border transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#261D32] border-[#E091A6]/55"
                  : "bg-[#1E1726] border-[#F5EFF2]/10 hover:border-[#E091A6]/35"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-medium text-[#F5EFF2]/75">
                  {t.label}
                </span>
                {renderTrendArrow(t.trend, t.delta)}
              </div>
              <p className="font-editorial text-2xl font-semibold text-[#F5EFF2] tabular-nums">
                {t.latestScore !== null ? t.latestScore : "—"}
                <span className="text-xs text-[#F5EFF2]/45"> / 25</span>
              </p>
            </button>
          );
        })}
      </div>

      {/* ON-SITE DELF EXAM LIBRARY (ZERO EXTERNAL REDIRECTS) */}
      <section aria-labelledby="exam-hall-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#E091A6]" />
              <h2
                id="exam-hall-heading"
                className="font-editorial text-xl font-semibold text-[#F5EFF2]"
              >
                On-Site DELF Exam Library
              </h2>
            </div>
            <p className="text-xs text-[#F5EFF2]/55 mt-0.5">
              Choose any full 4-section exam below to sit right here — audio, grading, Firestore sync, and Line Graph all built in.
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {(["ALL", "A2", "B1", "B2"] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setExamFilter(lvl)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                  examFilter === lvl
                    ? "bg-[#E091A6] text-[#14101A] font-semibold"
                    : "bg-[#1E1726] text-[#F5EFF2]/70 border border-[#F5EFF2]/10 hover:border-[#E091A6]/40"
                }`}
              >
                {lvl === "ALL" ? `All (${exams.length})` : `DELF ${lvl}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredExams.map((exam) => {
            const isUnlocked = unlockedLevels.includes(exam.level);
            const pastAttempt = latestResultForExam(exam);
            const isOpen = activeExamId === exam.id;
            return (
              <div
                key={exam.id}
                className={`rounded-2xl p-5 border transition-colors flex flex-col justify-between gap-4 ${
                  !isUnlocked
                    ? "bg-[#181220]/75 border-[#F5EFF2]/8 opacity-65"
                    : isOpen
                      ? "bg-[#261D32] border-[#E091A6]/55"
                      : "bg-[#1E1726] border-[#F5EFF2]/10 hover:border-[#E091A6]/35"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#A882DD]/18 text-[#A882DD] border border-[#A882DD]/25">
                      DELF {exam.level}
                    </span>

                    {!isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A882DD]">
                        <Lock className="w-3 h-3" />
                        Unlock {exam.level} on Pathway
                      </span>
                    ) : pastAttempt ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E091A6]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Taken · {pastAttempt.totalScore}/100
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#F5EFF2]/45">
                        <Clock className="w-3 h-3" />
                        {exam.estimatedMinutes} min
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
                    {exam.title}
                  </h3>
                  <p className="text-xs text-[#F5EFF2]/60 leading-relaxed">
                    {exam.theme}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#F5EFF2]/8">
                  <span className="text-[11px] text-[#F5EFF2]/45">
                    Listening · Reading · Writing · Speaking
                  </span>
                  {isUnlocked ? (
                    <button
                      id={`start-exam-${exam.id}`}
                      type="button"
                      onClick={() => {
                        setManualActiveExamId(exam.id);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="h-9 px-4 rounded-xl bg-[#E091A6]/18 hover:bg-[#E091A6] text-[#E091A6] hover:text-[#14101A] border border-[#E091A6]/35 font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>{pastAttempt ? "Retake Exam" : "Start Exam"}</span>
                    </button>
                  ) : (
                    <span className="h-9 px-3.5 rounded-xl bg-[#14101A] border border-[#F5EFF2]/10 text-[11px] font-medium text-[#F5EFF2]/40 inline-flex items-center gap-1.5 shrink-0">
                      <Lock className="w-3 h-3" />
                      Locked
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recorded DELF Exam History */}
      <section className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 overflow-hidden">
        <div className="px-6 py-4 border-b border-[#F5EFF2]/8 flex items-center justify-between">
          <h3 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
            Recorded DELF Scores
          </h3>
          <span className="text-xs text-[#F5EFF2]/45 tabular-nums">
            {mockTests.length} total
          </span>
        </div>

        <div className="divide-y divide-[#F5EFF2]/8">
          {mockTests.map((test) => (
            <div
              key={test.id}
              className="px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-sm text-[#F5EFF2]">
                    {test.testName}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#A882DD]/16 text-[#A882DD]">
                    DELF {test.level}
                  </span>
                  {test.passed && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#E091A6]">
                      <CheckCircle2 className="w-3 h-3" />
                      Admis
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#F5EFF2]/45">
                  {test.date}
                  {test.weakAreas.length > 0 && (
                    <>
                      {" "}
                      · Focus next:{" "}
                      <span className="text-[#E091A6]">
                        {test.weakAreas.join(", ")}
                      </span>
                    </>
                  )}
                </p>
                {test.notes && (
                  <p className="text-xs text-[#F5EFF2]/60 italic">{test.notes}</p>
                )}
              </div>

              <div className="flex items-center gap-4 text-xs tabular-nums shrink-0">
                <div className="grid grid-cols-4 gap-2 text-center">
                  {(
                    [
                      ["L", test.scores.listening],
                      ["R", test.scores.reading],
                      ["W", test.scores.writing],
                      ["S", test.scores.speaking],
                    ] as const
                  ).map(([code, sc]) => (
                    <div
                      key={code}
                      className="px-2 py-1 rounded bg-[#14101A] border border-[#F5EFF2]/8"
                    >
                      <span className="block text-[9px] text-[#F5EFF2]/40">
                        {code}
                      </span>
                      <span className="font-semibold text-[#F5EFF2]">{sc}</span>
                    </div>
                  ))}
                </div>

                <div className="pl-3 border-l border-[#F5EFF2]/10 text-right">
                  <span className="font-editorial text-xl font-semibold text-[#E091A6]">
                    {test.totalScore}
                  </span>
                  <span className="text-[11px] text-[#F5EFF2]/45">/100</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex items-center gap-2 text-[11px] text-[#F5EFF2]/45">
        <Sparkles className="w-3.5 h-3.5 text-[#A882DD]" />
        <span>
          100% on-site: every completed exam is auto-graded, saved to Firestore, plotted on your Line Graph, and synced to your CEFR Pathway.
        </span>
      </div>
    </div>
  );
}
