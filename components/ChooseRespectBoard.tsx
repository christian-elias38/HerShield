"use client";

import { BookOpen, Heart, Scale, Shield, Sparkles, Star } from "lucide-react";
import type { RespectSituation } from "@/lib/games/choose-respect";

const NODE_COORDS = [
  { x: 20, y: 84 }, // Start
  { x: 35, y: 69 }, // Step 1
  { x: 64, y: 56 }, // Step 2
  { x: 34, y: 41 }, // Step 3
  { x: 58, y: 27 }, // Step 4
  { x: 56, y: 12 }, // Finish (Step 5)
];

function NodeIcon({ icon, className }: { icon: RespectSituation["icon"]; className?: string }) {
  if (icon === "heart") return <Heart className={className} />;
  if (icon === "scale") return <Scale className={className} />;
  if (icon === "shield") return <Shield className={className} />;
  if (icon === "sparkles") return <Sparkles className={className} />;
  return <BookOpen className={className} />;
}

export default function ChooseRespectBoard({
  situations,
  currentStep,
  p1Pos,
  p2Pos,
  isTwoPlayer,
  activePlayer,
}: {
  situations: RespectSituation[];
  currentStep: number;
  p1Pos: number;
  p2Pos: number;
  isTwoPlayer: boolean;
  activePlayer: 1 | 2;
}) {
  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-3xl border border-[#e6dcd2] bg-gradient-to-b from-[#cbb4d4] via-[#d8b8c8] to-[#5a2347] shadow-inner sm:h-[460px]">
      {/* Scenic twilight mountains & winding road SVG */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dfd5eb" />
            <stop offset="48%" stopColor="#f2cfc2" />
            <stop offset="100%" stopColor="#4c2347" />
          </linearGradient>
          <linearGradient id="pathGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#fff3ea" />
            <stop offset="50%" stopColor="#fde4d2" />
            <stop offset="100%" stopColor="#fff8dc" />
          </linearGradient>
        </defs>

        <rect width="100" height="100" fill="url(#skyGrad)" />

        {/* Glowing Sun / Moon */}
        <circle cx="38" cy="18" r="10" fill="#fff4d6" opacity="0.85" />

        {/* Distant & Mid Mountains */}
        <path d="M0 42 L18 24 L36 38 L58 18 L82 36 L100 22 L100 55 L0 55 Z" fill="#8b6b8e" opacity="0.5" />
        <path d="M0 55 Q25 42 50 52 T100 48 L100 100 L0 100 Z" fill="#3c1b3a" opacity="0.72" />

        {/* Lake accents */}
        <ellipse cx="78" cy="60" rx="18" ry="6" fill="#9fb5cc" opacity="0.55" />
        <ellipse cx="18" cy="74" rx="14" ry="5" fill="#9fb5cc" opacity="0.4" />

        {/* Winding glowing path */}
        <path
          d="M 18 92 C 26 78, 38 74, 35 69 C 32 63, 66 62, 64 56 C 62 49, 32 47, 34 41 C 36 34, 60 33, 58 27 C 56 20, 56 16, 56 12"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 18 92 C 26 78, 38 74, 35 69 C 32 63, 66 62, 64 56 C 62 49, 32 47, 34 41 C 36 34, 60 33, 58 27 C 56 20, 56 16, 56 12"
          fill="none"
          stroke="url(#pathGrad)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>

      {/* Interactive Path Nodes */}
      {NODE_COORDS.map((pt, idx) => {
        const isFinish = idx === NODE_COORDS.length - 1;
        const isDone = idx < currentStep;
        const isCurrent = idx === currentStep;
        const sit = idx > 0 && idx <= situations.length ? situations[idx - 1] : null;

        return (
          <div
            key={idx}
            style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {isFinish ? (
              <div className="flex items-center gap-1.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-amber-300 text-plum-deep shadow-[0_0_22px_rgba(253,224,71,0.85)]">
                  <Star className="h-5 w-5 fill-current" />
                </span>
                <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-plum-deep shadow">
                  Finish!
                </span>
              </div>
            ) : (
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  isCurrent
                    ? "scale-110 border-white bg-plum text-cream shadow-[0_0_16px_rgba(90,35,71,0.7)]"
                    : isDone
                      ? "border-white bg-sage-deep text-cream"
                      : "border-white/80 bg-white/90 text-plum-deep"
                }`}
              >
                {sit ? <NodeIcon icon={sit.icon} className="h-4 w-4" /> : <span className="text-[10px] font-bold">Start</span>}
              </div>
            )}
          </div>
        );
      })}

      {/* Player 1 Token (You) */}
      <div
        style={{
          left: `${NODE_COORDS[Math.min(p1Pos, NODE_COORDS.length - 1)].x - (isTwoPlayer ? 3 : 0)}%`,
          top: `${NODE_COORDS[Math.min(p1Pos, NODE_COORDS.length - 1)].y - 5}%`,
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
      >
        {activePlayer === 1 && (
          <div className="mb-1 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-plum-deep shadow">
            Your turn!
          </div>
        )}
        <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-peach text-xs font-bold text-plum-deep shadow-lg">
          You
        </div>
      </div>

      {/* Player 2 Token (Ally / P2) when in 2-Player mode */}
      {isTwoPlayer && (
        <div
          style={{
            left: `${NODE_COORDS[Math.min(p2Pos, NODE_COORDS.length - 1)].x + 4}%`,
            top: `${NODE_COORDS[Math.min(p2Pos, NODE_COORDS.length - 1)].y - 5}%`,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
        >
          {activePlayer === 2 && (
            <div className="mb-1 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-plum-deep shadow">
              P2 turn!
            </div>
          )}
          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-sky-400 text-xs font-bold text-slate-950 shadow-lg">
            P2
          </div>
        </div>
      )}
    </div>
  );
}
