"use client";

import { useState } from "react";
import { BarChart3, CheckCircle2, Plus, Sparkles } from "lucide-react";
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
  onSnapshotUpdated: (snapshot: StudioSnapshot) => void;
}

type AnalyticsTab = "overview" | DelfSkillKey;

export default function MockTestsAnalytics({
  mockTests,
  skillTrends,
  onSnapshotUpdated,
}: MockTestsAnalyticsProps) {
  const [activeTab, setActiveTab] = useState<AnalyticsTab>("overview");
  const [showForm, setShowForm] = useState(false);

  const [testName, setTestName] = useState("ABC DELF B1 — Examen Blanc #3");
  const [level, setLevel] = useState<CefrLevel>("B1");
  const [listening, setListening] = useState(17);
  const [reading, setReading] = useState(20);
  const [writing, setWriting] = useState(16.5);
  const [speaking, setSpeaking] = useState(18);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formTotal = Number(
    (listening + reading + writing + speaking).toFixed(1)
  );

  const selectedTrend =
    activeTab === "overview"
      ? null
      : (skillTrends.find((t) => t.skill === activeTab) ?? null);

  async function handleLogTest(e: React.FormEvent) {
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
      setShowForm(false);
      setNotes("");
      setTestName(`ABC DELF ${level} — Examen Blanc #${mockTests.length + 2}`);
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
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6] mb-1">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>DELF B1 / B2 Exam Telemetry</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5EFF2]">
            Mock Tests Analytics
          </h1>
          <p className="text-xs text-[#F5EFF2]/60 mt-1">
            Four official sections scored out of 25 each (pass ≥ 50/100, ≥ 5/25 per skill).
          </p>
        </div>

        <button
          id="toggle-log-mock-btn"
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="h-10 px-4 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{showForm ? "Close Form" : "Log Full DELF Exam"}</span>
        </button>
      </div>

      {/* Log Full DELF Exam Form */}
      {showForm && (
        <form
          onSubmit={(e) => void handleLogTest(e)}
          className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/35 p-6 space-y-5 animate-atelier-in"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F5EFF2]/8">
            <h2 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
              Record Full DELF Simulation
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

          {/* 4 Section Scores /25 */}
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
              onClick={() => setShowForm(false)}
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
              {submitting ? "Saving & Syncing..." : "Save Exam to Firestore"}
            </button>
          </div>
        </form>
      )}

      {/* Per-Skill Interactive Tabs with ↗ / ↘ Trend Indicators */}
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
          All 4 Skills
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

      {/* Overview Grid OR Single Skill Deep Dive */}
      {activeTab === "overview" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skillTrends.map((t) => {
            const pct = t.latestScore !== null ? Math.round((t.latestScore / 25) * 100) : 0;
            return (
              <div
                key={t.skill}
                onClick={() => setActiveTab(t.skill)}
                className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 hover:border-[#E091A6]/35 p-5 space-y-3 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-editorial text-lg font-semibold text-[#F5EFF2]">
                      {t.label}
                    </p>
                    <p className="text-[11px] text-[#F5EFF2]/45">{t.frenchLabel}</p>
                  </div>
                  {renderTrendArrow(t.trend, t.delta)}
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="font-editorial text-2xl font-semibold text-[#F5EFF2] tabular-nums">
                    {t.latestScore !== null ? t.latestScore : "—"}
                    <span className="text-xs text-[#F5EFF2]/45"> / 25</span>
                  </span>
                  {t.previousScore !== null && (
                    <span className="text-[11px] text-[#F5EFF2]/45">
                      Prev: {t.previousScore}/25
                    </span>
                  )}
                </div>

                <div className="h-1.5 rounded-full bg-[#14101A] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      background:
                        t.trend === "down"
                          ? "#A882DD"
                          : "linear-gradient(90deg, #A882DD 0%, #E091A6 100%)",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : selectedTrend ? (
        <section className="rounded-2xl bg-[#1E1726] border border-[#E091A6]/30 p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F5EFF2]/8">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#F5EFF2]">
                {selectedTrend.label} ·{" "}
                <span className="text-[#E091A6]">
                  {selectedTrend.latestScore ?? "—"}/25
                </span>
              </h2>
              <p className="text-xs text-[#F5EFF2]/55">
                {selectedTrend.frenchLabel} progression across logged DELF simulations
              </p>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-[#14101A] border border-[#F5EFF2]/10">
              {renderTrendArrow(selectedTrend.trend, selectedTrend.delta)}
            </div>
          </div>

          {/* Minimal Bar Progression Chart */}
          <div className="space-y-3">
            {selectedTrend.history.map((point, idx) => {
              const widthPct = Math.round((point.score / 25) * 100);
              return (
                <div key={`${point.testName}-${idx}`} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#F5EFF2]/80 font-medium">
                      {point.testName}{" "}
                      <span className="text-[#F5EFF2]/40">({point.date})</span>
                    </span>
                    <span className="font-semibold text-[#E091A6] tabular-nums">
                      {point.score} / 25
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#14101A] overflow-hidden border border-[#F5EFF2]/6">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${widthPct}%`,
                        background:
                          "linear-gradient(90deg, #A882DD 0%, #E091A6 100%)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Full Exam History Table */}
      <section className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 overflow-hidden">
        <div className="px-6 py-4 border-b border-[#F5EFF2]/8 flex items-center justify-between">
          <h3 className="font-editorial text-lg font-semibold text-[#F5EFF2]">
            Logged DELF Mock Exams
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
          Every logged DELF exam automatically updates your weak areas in Focus Studio, Adaptive Workbook targeting, and Auto CEFR Pathway milestones.
        </span>
      </div>
    </div>
  );
}
