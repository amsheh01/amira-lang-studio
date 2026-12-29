"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  FileText,
  PlayCircle,
  Plus,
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

interface OfficialPastPaper {
  level: string;
  title: string;
  url: string;
  note: string;
}

interface MockTestsAnalyticsProps {
  mockTests: MockTestDoc[];
  skillTrends: SkillTrend[];
  onSnapshotUpdated: (snapshot: StudioSnapshot) => void;
}

type AnalyticsTab = "overview" | DelfSkillKey;
type OverviewChartMode = "total" | "skills";

const SKILL_COLORS: Record<DelfSkillKey, string> = {
  listening: "#E091A6",
  reading: "#A882DD",
  writing: "#E8C297",
  speaking: "#84C9C0",
};

export default function MockTestsAnalytics({
  mockTests,
  skillTrends,
  onSnapshotUpdated,
}: MockTestsAnalyticsProps) {
  const [activeTab, setActiveTab] = useState<AnalyticsTab>("overview");
  const [overviewMode, setOverviewMode] = useState<OverviewChartMode>("total");
  const [showExamRunner, setShowExamRunner] = useState(false);
  const [showManualForm, setShowManualForm] = useState(false);

  const [exams, setExams] = useState<SafeDelfExam[]>([]);
  const [officialPapers, setOfficialPapers] = useState<OfficialPastPaper[]>([]);

  // Optional manual paper-score entry state
  const [testName, setTestName] = useState("DELF B1 Sample Paper #4 (New Format)");
  const [level, setLevel] = useState<CefrLevel>("B1");
  const [listening, setListening] = useState(17);
  const [reading, setReading] = useState(20);
  const [writing, setWriting] = useState(16.5);
  const [speaking, setSpeaking] = useState(18);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadExams() {
      const res = await fetch("/api/mock-tests/grade", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (active) {
        if (Array.isArray(data.exams)) setExams(data.exams);
        if (Array.isArray(data.officialPastPapers)) {
          setOfficialPapers(data.officialPastPapers);
        }
      }
    }
    void loadExams();
    return () => {
      active = false;
    };
  }, []);

  const formTotal = Number(
    (listening + reading + writing + speaking).toFixed(1)
  );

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

  async function handleLogManualTest(e: React.FormEvent) {
    e.preventDefault();
    if (!testName.trim() || submitting) return;

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/mock-tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          languageId: "fr",
          testName,
          level,
          scores: { listening, reading, writing, speaking },
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to log DELF mock test.");
        return;
      }
      if (data.snapshot) {
        onSnapshotUpdated(data.snapshot as StudioSnapshot);
      }
      setShowManualForm(false);
      setNotes("");
    } catch {
      setError("Network error while saving mock test.");
    } finally {
      setSubmitting(false);
    }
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
    <div className="space-y-6 animate-atelier-in">
      {/* Header & Primary Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] mb-1">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>DELF B1 / B2 Auto-Graded Exam &amp; Line Graph</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2]">
            Mock Tests Analytics
          </h1>
          <p className="text-xs text-[#F5EFF2]/60 mt-1">
            Take a full auto-graded DELF exam inside the studio — scores record automatically to Firestore and plot on your Line Graph.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            id="take-full-delf-exam-btn"
            type="button"
            onClick={() => {
              setShowManualForm(false);
              setShowExamRunner((s) => !s);
            }}
            className="h-10 px-4 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <PlayCircle className="w-4 h-4" />
            <span>
              {showExamRunner ? "Hide Exam Runner" : "Take Full DELF Exam"}
            </span>
          </button>

          <button
            id="toggle-log-mock-btn"
            type="button"
            onClick={() => {
              setShowExamRunner(false);
              setShowManualForm((s) => !s);
            }}
            className="h-10 px-3.5 rounded-xl bg-[#1E1726] hover:bg-[#271F32] border border-[#F5EFF2]/12 text-[#F5EFF2]/80 font-medium text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Log Paper Score</span>
          </button>
        </div>
      </div>

      {/* Interactive 4-Section Auto-Graded DELF Exam Runner */}
      {showExamRunner && exams.length > 0 && (
        <DelfExamRunner
          exams={exams}
          onClose={() => setShowExamRunner(false)}
          onExamGraded={(nextSnap) => onSnapshotUpdated(nextSnap)}
        />
      )}

      {/* Optional Manual Log Form (for offline PDF past papers) */}
      {showManualForm && (
        <form
          onSubmit={(e) => void handleLogManualTest(e)}
          className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/35 p-6 space-y-5 animate-atelier-in"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F5EFF2]/8">
            <h2 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
              Log Offline Past-Paper Score
            </h2>
            <span className="text-sm font-semibold text-[#E091A6] tabular-nums">
              Total: {formTotal} / 100
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_130px] gap-4">
            <div>
              <label
                htmlFor="mock-test-name"
                className="block text-[11px] uppercase tracking-[0.1em] text-[#F5EFF2]/55 mb-1.5"
              >
                Exam Title
              </label>
              <input
                id="mock-test-name"
                type="text"
                required
                value={testName}
                onChange={(e) => setTestName(e.target.value)}
                className="w-full h-10 px-3.5 rounded-lg bg-[#14101A] border border-[#F5EFF2]/12 text-sm text-[#F5EFF2]"
              />
            </div>
            <div>
              <label
                htmlFor="mock-test-level"
                className="block text-[11px] uppercase tracking-[0.1em] text-[#F5EFF2]/55 mb-1.5"
              >
                CEFR Level
              </label>
              <select
                id="mock-test-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as CefrLevel)}
                className="w-full h-10 px-3 rounded-lg bg-[#14101A] border border-[#F5EFF2]/12 text-sm text-[#F5EFF2]"
              >
                <option value="A2">DELF A2</option>
                <option value="B1">DELF B1</option>
                <option value="B2">DELF B2</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(
              [
                { id: "score-listening", label: "Listening (/25)", val: listening, set: setListening },
                { id: "score-reading", label: "Reading (/25)", val: reading, set: setReading },
                { id: "score-writing", label: "Writing (/25)", val: writing, set: setWriting },
                { id: "score-speaking", label: "Speaking (/25)", val: speaking, set: setSpeaking },
              ] as const
            ).map((field) => (
              <div key={field.id}>
                <label
                  htmlFor={field.id}
                  className="block text-[11px] text-[#F5EFF2]/60 mb-1.5"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type="number"
                  min={0}
                  max={25}
                  step={0.5}
                  value={field.val}
                  onChange={(e) => field.set(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg bg-[#14101A] border border-[#F5EFF2]/12 text-sm text-[#F5EFF2] tabular-nums"
                />
              </div>
            ))}
          </div>

          <div>
            <label
              htmlFor="mock-test-notes"
              className="block text-[11px] uppercase tracking-[0.1em] text-[#F5EFF2]/55 mb-1.5"
            >
              Exam Notes (optional)
            </label>
            <input
              id="mock-test-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Pacing notes, tricky listening section, or grammar focus..."
              className="w-full h-10 px-3.5 rounded-lg bg-[#14101A] border border-[#F5EFF2]/12 text-sm text-[#F5EFF2] placeholder:text-[#F5EFF2]/35"
            />
          </div>

          {error && <p className="text-xs text-[#E091A6]">{error}</p>}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowManualForm(false)}
              className="h-10 px-4 rounded-xl bg-[#14101A] text-xs text-[#F5EFF2]/70 hover:text-[#F5EFF2] cursor-pointer"
            >
              Cancel
            </button>
            <button
              id="submit-mock-test-btn"
              type="submit"
              disabled={submitting}
              className="h-10 px-5 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-50 text-[#14101A] font-semibold text-xs cursor-pointer"
            >
              {submitting ? "Saving..." : "Save to Firestore"}
            </button>
          </div>
        </form>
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
            subtitle="Hover or click any point to inspect exam score & delta"
            maxValue={100}
            passThreshold={50}
            passLabel="DELF Pass (50/100)"
            points={totalPoints}
            accentColor="#E091A6"
          />
        ) : (
          <ScoreLineChart
            title="Four-Skill Comparison (/25)"
            subtitle="Listening, Reading, Writing & Speaking side-by-side"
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

      {/* Logged DELF Exam History */}
      <section className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 overflow-hidden">
        <div className="px-6 py-4 border-b border-[#F5EFF2]/8 flex items-center justify-between">
          <h3 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
            Recorded DELF Exams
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

      {/* Official CIEP Past Papers Library (delfdalf.fr) */}
      {officialPapers.length > 0 && (
        <section className="rounded-2xl bg-[#1E1726]/85 border border-[#F5EFF2]/10 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#A882DD]" />
            <h3 className="font-editorial text-base font-semibold text-[#F5EFF2]">
              Official CIEP Past Papers Library (delfdalf.fr)
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {officialPapers.map((paper) => (
              <a
                key={paper.url}
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#14101A]/80 hover:bg-[#241B2F] border border-[#F5EFF2]/8 hover:border-[#E091A6]/40 p-3.5 transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E091A6]">
                    {paper.level}
                  </span>
                  <p className="text-xs font-medium text-[#F5EFF2] mt-1">
                    {paper.title}
                  </p>
                  <p className="text-[11px] text-[#F5EFF2]/50 mt-1 leading-relaxed">
                    {paper.note}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A882DD]">
                  <span>Open PDFs &amp; Audio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="flex items-center gap-2 text-[11px] text-[#F5EFF2]/45">
        <Sparkles className="w-3.5 h-3.5 text-[#A882DD]" />
        <span>
          Auto-graded DELF exams automatically save to Firestore, update your Line Graph, adjust weak areas in Focus Studio, and unlock CEFR milestones.
        </span>
      </div>
    </div>
  );
}
