"use client";

import { useState } from "react";
import type { CefrLevel } from "@/lib/types";

export interface LineChartPoint {
  label: string;
  date: string;
  level: CefrLevel;
  value: number;
}

export interface MultiLineSeries {
  id: string;
  label: string;
  color: string;
  values: number[];
}

interface ScoreLineChartProps {
  title: string;
  subtitle?: string;
  maxValue: number;
  passThreshold: number;
  passLabel: string;
  points: LineChartPoint[];
  multiSeries?: MultiLineSeries[];
  accentColor?: string;
}

export default function ScoreLineChart({
  title,
  subtitle,
  maxValue,
  passThreshold,
  passLabel,
  points,
  multiSeries,
  accentColor = "#E091A6",
}: ScoreLineChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (points.length === 0) {
    return (
      <div className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 p-8 text-center">
        <p className="font-editorial text-lg text-[#F5EFF2]">
          No DELF exams logged yet
        </p>
        <p className="text-xs text-[#F5EFF2]/55 mt-1">
          Complete your first auto-graded DELF exam to plot your score trajectory.
        </p>
      </div>
    );
  }

  const width = 680;
  const height = 250;
  const padLeft = 46;
  const padRight = 32;
  const padTop = 24;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const innerInsetX = points.length > 1 ? 26 : 0;

  const xForIndex = (idx: number): number => {
    if (points.length === 1) return padLeft + plotW / 2;
    return (
      padLeft +
      innerInsetX +
      (idx / (points.length - 1)) * (plotW - innerInsetX * 2)
    );
  };

  const yForValue = (val: number): number => {
    const clamped = Math.max(0, Math.min(maxValue, val));
    return padTop + plotH - (clamped / maxValue) * plotH;
  };

  const gridTicks =
    maxValue === 100 ? [0, 25, 50, 75, 100] : [0, 5, 10, 15, 20, 25];

  const activeIdx =
    hoveredIdx !== null && hoveredIdx < points.length
      ? hoveredIdx
      : points.length - 1;
  const activePoint = points[activeIdx];
  const prevPoint = activeIdx > 0 ? points[activeIdx - 1] : null;
  const activeDelta = prevPoint
    ? Number((activePoint.value - prevPoint.value).toFixed(1))
    : null;

  const mainPathD = points
    .map(
      (pt, i) =>
        `${i === 0 ? "M" : "L"} ${xForIndex(i).toFixed(1)} ${yForValue(pt.value).toFixed(1)}`
    )
    .join(" ");

  const areaPathD = `${mainPathD} L ${xForIndex(points.length - 1).toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${xForIndex(0).toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const passY = yForValue(passThreshold);

  return (
    <section
      aria-label={`${title} line graph`}
      className="rounded-2xl bg-[#1E1726] border border-[#F5EFF2]/10 p-5 sm:p-6 space-y-4 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)]"
    >
      {/* Header + Selected Point Telemetry */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h2 className="font-editorial text-xl font-semibold text-[#F5EFF2]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-[#F5EFF2]/55 mt-0.5">{subtitle}</p>
          )}
        </div>

        {/* Active / Hovered Point Readout */}
        <div className="rounded-xl bg-[#14101A] border border-[#F5EFF2]/10 px-3.5 py-2 flex items-center gap-3 shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#F5EFF2]/85 truncate max-w-[200px]">
              {activePoint.label}
            </p>
            <p className="text-[10px] text-[#F5EFF2]/45">
              {activePoint.date} · DELF {activePoint.level}
            </p>
          </div>
          {!multiSeries && (
            <div className="text-right pl-3 border-l border-[#F5EFF2]/10">
              <p
                className="font-editorial text-lg font-semibold tabular-nums leading-none"
                style={{ color: accentColor }}
              >
                {activePoint.value}
                <span className="text-[11px] text-[#F5EFF2]/45">
                  /{maxValue}
                </span>
              </p>
              {activeDelta !== null && (
                <p
                  className={`text-[10px] font-semibold mt-0.5 ${
                    activeDelta > 0
                      ? "text-[#E091A6]"
                      : activeDelta < 0
                        ? "text-[#A882DD]"
                        : "text-[#F5EFF2]/45"
                  }`}
                >
                  {activeDelta > 0
                    ? `↗ +${activeDelta}`
                    : activeDelta < 0
                      ? `↘ ${activeDelta}`
                      : "→ 0"}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Multi-series legend when comparing all 4 skills */}
      {multiSeries && multiSeries.length > 0 && (
        <div className="flex flex-wrap items-center gap-4 text-xs">
          {multiSeries.map((series) => (
            <div key={series.id} className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: series.color }}
              />
              <span className="text-[#F5EFF2]/75">{series.label}</span>
              <span className="text-[#F5EFF2]/45 tabular-nums">
                ({series.values[activeIdx] ?? "—"}/{maxValue})
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Responsive SVG Line Graph */}
      <div className="w-full overflow-x-auto">
        <svg
          id="delf-score-line-graph"
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[420px] h-auto select-none"
          role="img"
          aria-label={`${title} line chart across ${points.length} DELF mock tests`}
        >
          <defs>
            <linearGradient id="roseAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.28" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Y-Axis Gridlines */}
          {gridTicks.map((tick) => {
            const y = yForValue(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="rgba(245, 239, 242, 0.08)"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="rgba(245, 239, 242, 0.42)"
                  fontSize="10"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* DELF Pass Threshold Dashed Line */}
          <line
            x1={padLeft}
            y1={passY}
            x2={width - padRight}
            y2={passY}
            stroke="rgba(168, 130, 221, 0.48)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <text
            x={padLeft + 6}
            y={passY + 12}
            textAnchor="start"
            fill="rgba(168, 130, 221, 0.78)"
            fontSize="9.5"
          >
            {passLabel}
          </text>

          {/* Active vertical guide line */}
          <line
            x1={xForIndex(activeIdx)}
            y1={padTop}
            x2={xForIndex(activeIdx)}
            y2={padTop + plotH}
            stroke="rgba(224, 145, 166, 0.25)"
            strokeWidth="1"
            strokeDasharray="2 3"
          />

          {/* Single-series Area + Line OR Multi-series Lines */}
          {multiSeries && multiSeries.length > 0 ? (
            multiSeries.map((series) => {
              const pathD = series.values
                .map(
                  (v, i) =>
                    `${i === 0 ? "M" : "L"} ${xForIndex(i).toFixed(1)} ${yForValue(v).toFixed(1)}`
                )
                .join(" ");
              return (
                <g key={series.id}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={series.color}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {series.values.map((v, i) => (
                    <circle
                      key={`${series.id}-${i}`}
                      cx={xForIndex(i)}
                      cy={yForValue(v)}
                      r={i === activeIdx ? 4.5 : 3}
                      fill="#14101A"
                      stroke={series.color}
                      strokeWidth="2"
                      className="cursor-pointer transition-all"
                      onMouseEnter={() => setHoveredIdx(i)}
                      onClick={() => setHoveredIdx(i)}
                    />
                  ))}
                </g>
              );
            })
          ) : (
            <>
              {points.length > 1 && (
                <path d={areaPathD} fill="url(#roseAreaGrad)" />
              )}
              <path
                d={mainPathD}
                fill="none"
                stroke={accentColor}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {points.map((pt, i) => {
                const cx = xForIndex(i);
                const cy = yForValue(pt.value);
                const isSelected = i === activeIdx;
                return (
                  <g
                    key={`${pt.date}-${i}`}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(i)}
                    onClick={() => setHoveredIdx(i)}
                  >
                    {isSelected && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="9"
                        fill={accentColor}
                        fillOpacity="0.18"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 5 : 3.8}
                      fill="#14101A"
                      stroke={accentColor}
                      strokeWidth="2.3"
                    />
                    <text
                      x={cx}
                      y={cy - 11}
                      textAnchor="middle"
                      fill={isSelected ? "#F5EFF2" : "rgba(245, 239, 242, 0.65)"}
                      fontSize="10.5"
                      fontWeight={isSelected ? "600" : "500"}
                    >
                      {pt.value}
                    </text>
                  </g>
                );
              })}
            </>
          )}

          {/* X-Axis Labels */}
          {points.map((pt, i) => (
            <text
              key={`x-${pt.date}-${i}`}
              x={xForIndex(i)}
              y={height - 14}
              textAnchor="middle"
              fill={
                i === activeIdx
                  ? "#E091A6"
                  : "rgba(245, 239, 242, 0.48)"
              }
              fontSize="10"
              className="cursor-pointer"
              onClick={() => setHoveredIdx(i)}
            >
              {pt.date.slice(5)} · {pt.level}
            </text>
          ))}
        </svg>
      </div>
    </section>
  );
}
