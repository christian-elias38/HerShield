"use client";

import { useState } from "react";

interface DataPoint {
  label: string;
  primary: number;
  secondary: number;
  note: string;
}

const WEEKLY_DATA: DataPoint[] = [
  { label: "S", primary: 42, secondary: 28, note: "Sunday • 42 safe choices" },
  { label: "M", primary: 58, secondary: 36, note: "Monday • 58 safe choices" },
  { label: "T", primary: 79, secondary: 52, note: "Tuesday • Peak 79% confidence" },
  { label: "W", primary: 74, secondary: 61, note: "Wednesday • 74% bystander readiness" },
  { label: "T", primary: 65, secondary: 49, note: "Thursday • 65 safe choices" },
  { label: "F", primary: 84, secondary: 68, note: "Friday • 84% empathy score" },
  { label: "S", primary: 71, secondary: 55, note: "Saturday • 71 safe choices" },
];

const SKILL_DATA: DataPoint[] = [
  { label: "Consent", primary: 88, secondary: 64, note: "Consent • 88% mastery" },
  { label: "Empathy", primary: 92, secondary: 71, note: "Empathy • 92% mastery" },
  { label: "Calm", primary: 76, secondary: 58, note: "Non-escalation • 76% mastery" },
  { label: "Digital", primary: 85, secondary: 62, note: "Digital safety • 85% mastery" },
  { label: "Support", primary: 79, secondary: 54, note: "Safe support • 79% mastery" },
  { label: "Account.", primary: 81, secondary: 60, note: "Accountability • 81% mastery" },
];

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (points.length === 0) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function AreaAnalyticsChart() {
  const [mode, setMode] = useState<"weekly" | "skills">("weekly");
  const [hoveredIdx, setHoveredIdx] = useState<number>(2);

  const data = mode === "weekly" ? WEEKLY_DATA : SKILL_DATA;
  const width = 460;
  const height = 185;
  const padX = 24;
  const padTop = 26;
  const padBottom = 26;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;

  const toCoords = (key: "primary" | "secondary") =>
    data.map((d, i) => ({
      x: padX + (i / (data.length - 1)) * innerW,
      y: padTop + innerH - (d[key] / 100) * innerH,
    }));

  const primaryPts = toCoords("primary");
  const secondaryPts = toCoords("secondary");

  const primaryLine = buildSmoothPath(primaryPts);
  const secondaryLine = buildSmoothPath(secondaryPts);

  const primaryArea = `${primaryLine} L ${primaryPts[primaryPts.length - 1].x} ${padTop + innerH} L ${primaryPts[0].x} ${padTop + innerH} Z`;
  const secondaryArea = `${secondaryLine} L ${secondaryPts[secondaryPts.length - 1].x} ${padTop + innerH} L ${secondaryPts[0].x} ${padTop + innerH} Z`;

  const activePoint = data[hoveredIdx] ?? data[2];
  const activeCoord = primaryPts[hoveredIdx] ?? primaryPts[2];

  return (
    <div className="flex h-full flex-col justify-between rounded-3xl border border-[#efe6dd] bg-white p-5 shadow-[0_8px_30px_rgba(45,17,36,0.04)]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8d7684]">
            {mode === "weekly" ? "THIS WEEK" : "SKILL GROWTH"}
          </p>
          <h2 className="mt-0.5 font-serif text-lg font-medium text-plum-deep">
            Prevention analytics
          </h2>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-[#f8f1e7] p-1 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => {
              setMode("weekly");
              setHoveredIdx(2);
            }}
            className={`rounded-full px-2.5 py-1 transition ${
              mode === "weekly" ? "bg-plum text-cream shadow-sm" : "text-plum-soft hover:text-plum-deep"
            }`}
          >
            Weekly
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("skills");
              setHoveredIdx(1);
            }}
            className={`rounded-full px-2.5 py-1 transition ${
              mode === "skills" ? "bg-plum text-cream shadow-sm" : "text-plum-soft hover:text-plum-deep"
            }`}
          >
            Skills
          </button>
        </div>
      </div>

      <div className="relative mt-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-44 w-full overflow-visible"
          role="img"
          aria-label="Prevention analytics area chart"
        >
          <defs>
            <linearGradient id="plumAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5a2347" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#5a2347" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="peachAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f0a98a" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f0a98a" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {/* Horizontal subtle grid lines */}
          {[0.25, 0.5, 0.75, 1].map((t) => {
            const y = padTop + innerH * (1 - t);
            return (
              <line
                key={t}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="#f2e9e1"
                strokeDasharray="3 4"
                strokeWidth="1"
              />
            );
          })}

          {/* Secondary Area (Peach) */}
          <path d={secondaryArea} fill="url(#peachAreaGrad)" />
          <path d={secondaryLine} fill="none" stroke="#f0a98a" strokeWidth="2.5" strokeLinecap="round" />

          {/* Primary Area (Plum) */}
          <path d={primaryArea} fill="url(#plumAreaGrad)" />
          <path d={primaryLine} fill="none" stroke="#5a2347" strokeWidth="3" strokeLinecap="round" />

          {/* Vertical guide line for active point */}
          <line
            x1={activeCoord.x}
            y1={padTop}
            x2={activeCoord.x}
            y2={padTop + innerH}
            stroke="#5a2347"
            strokeOpacity="0.2"
            strokeDasharray="3 3"
          />

          {/* Interactive points */}
          {primaryPts.map((pt, i) => {
            const isActive = i === hoveredIdx;
            return (
              <g key={i} className="cursor-pointer" onMouseEnter={() => setHoveredIdx(i)} onClick={() => setHoveredIdx(i)}>
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 5.5 : 3.5}
                  fill={isActive ? "#5a2347" : "#ffffff"}
                  stroke="#5a2347"
                  strokeWidth="2.5"
                />
                <text
                  x={pt.x}
                  y={height - 6}
                  textAnchor="middle"
                  className={`text-[10px] ${isActive ? "fill-plum-deep font-semibold" : "fill-[#8d7684]"}`}
                >
                  {data[i].label}
                </text>
              </g>
            );
          })}

          {/* Floating pill badge above active point (like "74%" in reference) */}
          <g transform={`translate(${Math.min(Math.max(activeCoord.x - 18, 8), width - 44)}, ${Math.max(activeCoord.y - 28, 2)})`}>
            <rect width="38" height="20" rx="10" fill="#2d1124" />
            <text x="19" y="13.5" textAnchor="middle" className="fill-cream text-[10px] font-semibold">
              {activePoint.primary}%
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#f3ebe3] pt-3 text-[11px] text-[#7c6674]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-plum" />
            Safe choices ({activePoint.primary}%)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-peach" />
            Peer support ({activePoint.secondary}%)
          </span>
        </div>
        <span className="font-medium text-plum-deep">{activePoint.note}</span>
      </div>
    </div>
  );
}
