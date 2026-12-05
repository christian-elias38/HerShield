"use client";

import { useState } from "react";
import Link from "next/link";
import { Lightbulb, Volume2, VolumeX, Users, User, Trophy, RotateCcw, Star, BarChart3 } from "lucide-react";
import { CHOOSE_RESPECT_LEVELS, RespectChoice } from "@/lib/games/choose-respect";
import ChooseRespectBoard from "@/components/ChooseRespectBoard";

function playChime(good: boolean, muted: boolean) {
  if (muted || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(good ? 523.25 : 329.63, ctx.currentTime);
    if (good) osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    /* ignore audio errors */
  }
}

export default function ChooseRespectGame() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0); // 0..4
  const [isTwoPlayer, setIsTwoPlayer] = useState(false);
  const [activePlayer, setActivePlayer] = useState<1 | 2>(1);
  const [p1Pos, setP1Pos] = useState(0);
  const [p2Pos, setP2Pos] = useState(0);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<RespectChoice | null>(null);
  const [submittedChoice, setSubmittedChoice] = useState<RespectChoice | null>(null);
  const [skillRecords, setSkillRecords] = useState<{ skill: string; earned: number; possible: number }[]>([]);
  const [finished, setFinished] = useState(false);
  const [muted, setMuted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const level = CHOOSE_RESPECT_LEVELS[levelIdx];
  const situation = level.situations[stepIdx];

  const resetLevel = (nextLevelIdx = levelIdx) => {
    setLevelIdx(nextLevelIdx);
    setStepIdx(0);
    setActivePlayer(1);
    setP1Pos(0);
    setP2Pos(0);
    setP1Score(0);
    setP2Score(0);
    setSelectedChoice(null);
    setSubmittedChoice(null);
    setSkillRecords([]);
    setFinished(false);
    setSaveError(null);
  };

  const handleSubmit = () => {
    if (!selectedChoice || submittedChoice) return;
    setSubmittedChoice(selectedChoice);
    playChime(selectedChoice.quality === "best", muted);

    const earnedSkill = selectedChoice.quality === "best" ? 3 : selectedChoice.quality === "okay" ? 1 : 0;
    setSkillRecords((prev) => [...prev, { skill: situation.skill, earned: earnedSkill, possible: 3 }]);

    if (activePlayer === 1) {
      setP1Score((s) => s + selectedChoice.points);
      setP1Pos((pos) => Math.min(5, pos + (selectedChoice.quality === "harmful" ? 0 : 1)));
    } else {
      setP2Score((s) => s + selectedChoice.points);
      setP2Pos((pos) => Math.min(5, pos + (selectedChoice.quality === "harmful" ? 0 : 1)));
    }
  };

  const handleNext = async () => {
    if (stepIdx + 1 < level.situations.length) {
      setStepIdx((i) => i + 1);
      setSelectedChoice(null);
      setSubmittedChoice(null);
      if (isTwoPlayer) {
        setActivePlayer((p) => (p === 1 ? 2 : 1));
      }
      return;
    }

    // Completed level -> persist to SQLite via /api/progress
    setP1Pos(5);
    if (isTwoPlayer) setP2Pos(5);
    setFinished(true);
    setSaving(true);
    setSaveError(null);

    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "choose_respect",
          category: level.id,
          points: p1Score + (isTwoPlayer ? p2Score : 0),
          skills: skillRecords,
          metadata: { level: level.number, twoPlayer: isTwoPlayer },
        }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Unable to save progress");
      }
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Could not save progress to server.");
    } finally {
      setSaving(false);
    }
  };

  const totalScore = p1Score + (isTwoPlayer ? p2Score : 0);

  return (
    <div className="space-y-5">
      {/* Top Level & Mode Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6dcd2] bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {CHOOSE_RESPECT_LEVELS.map((lv, idx) => (
            <button
              key={lv.id}
              type="button"
              onClick={() => resetLevel(idx)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                idx === levelIdx
                  ? "bg-plum text-cream shadow-sm"
                  : "bg-[#f8f3ec] text-plum-deep hover:bg-cream-deep"
              }`}
            >
              Level {lv.number}: {lv.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsTwoPlayer((v) => !v);
              resetLevel(levelIdx);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d6c9bd] bg-white px-3.5 py-1.5 text-xs font-semibold text-plum-deep hover:bg-cream"
          >
            {isTwoPlayer ? <Users className="h-3.5 w-3.5 text-plum" /> : <User className="h-3.5 w-3.5 text-plum" />}
            <span>{isTwoPlayer ? "2-Player Mode" : "Solo Mode"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className="rounded-full border border-[#d6c9bd] bg-white p-2 text-plum-deep hover:bg-cream"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {!finished ? (
        <>
          {/* Main 3-Column Scenic Game Layout inspired by Reference Image */}
          <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
            {/* Left Sidebar Card */}
            <aside className="flex flex-col justify-between rounded-3xl border border-[#e6dcd2] bg-gradient-to-b from-[#f3ecf6] via-[#f8f1eb] to-[#eadce8] p-5 shadow-sm lg:col-span-3">
              <div>
                <h2 className="font-serif text-3xl leading-tight text-plum-deep">
                  Choose
                  <br />
                  <span className="text-plum">Respect</span>
                </h2>
                <p className="mt-1 text-xs font-medium text-plum-soft">Learn • Decide • Prevent</p>

                {/* Points Pill */}
                <div className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-2.5 text-base font-bold text-plum-deep shadow-sm">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                  <span>{totalScore} pts</span>
                </div>

                {/* Players */}
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-plum-soft">Players</p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <div
                    className={`rounded-2xl border p-3 text-center transition ${
                      activePlayer === 1 ? "border-plum bg-white shadow-sm" : "border-transparent bg-white/60"
                    }`}
                  >
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-peach text-xs font-bold text-plum-deep">
                      You
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-plum-deep">You</p>
                    <p className="text-[10px] text-plum-soft">{p1Score} pts</p>
                  </div>

                  <div
                    className={`rounded-2xl border p-3 text-center transition ${
                      isTwoPlayer && activePlayer === 2
                        ? "border-plum bg-white shadow-sm"
                        : "border-transparent bg-white/60"
                    }`}
                  >
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-sage-soft text-xs font-bold text-sage-deep">
                      {isTwoPlayer ? "P2" : "Ally"}
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-plum-deep">
                      {isTwoPlayer ? "Player 2" : "Peer Ally"}
                    </p>
                    <p className="text-[10px] text-plum-soft">
                      {isTwoPlayer ? `${p2Score} pts` : "Co-learner"}
                    </p>
                  </div>
                </div>

                {/* Level Card */}
                <div className="mt-4 rounded-2xl bg-white/90 p-3.5 shadow-sm">
                  <p className="text-xs font-bold text-plum-deep">Level {level.number}</p>
                  <p className="text-xs text-plum-soft">{level.title}</p>
                </div>
              </div>

              <p className="mt-5 font-serif text-xs italic text-plum-soft">
                &ldquo;Respect builds a safer, kinder world.&rdquo;
              </p>
            </aside>

            {/* Center Winding Scenic Board */}
            <div className="lg:col-span-5">
              <ChooseRespectBoard
                situations={level.situations}
                currentStep={stepIdx + 1}
                p1Pos={p1Pos}
                p2Pos={p2Pos}
                isTwoPlayer={isTwoPlayer}
                activePlayer={activePlayer}
              />
            </div>

            {/* Right Interactive Situation Card */}
            <section className="flex flex-col justify-between rounded-3xl border border-[#e6dcd2] bg-white p-5 shadow-sm lg:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#f3ecf6] px-3 py-1 text-[11px] font-semibold text-plum">
                    Situation {stepIdx + 1} / {level.situations.length}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-sage-deep">
                    {situation.skill}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl leading-snug text-plum-deep">
                  {situation.question}
                </h3>

                <div className="mt-4 space-y-2.5">
                  {situation.choices.map((c) => {
                    const isSelected = selectedChoice?.key === c.key;
                    const isSubmitted = submittedChoice?.key === c.key;
                    let cls = "border-[#e5dad0] bg-white hover:border-plum/50";
                    if (isSubmitted) {
                      cls =
                        c.quality === "best"
                          ? "border-sage-deep bg-sage-soft"
                          : c.quality === "okay"
                            ? "border-amber-400 bg-amber-50"
                            : "border-red-300 bg-red-50";
                    } else if (isSelected) {
                      cls = "border-plum bg-[#f9f3f7] shadow-sm";
                    }

                    return (
                      <button
                        key={c.key}
                        type="button"
                        disabled={!!submittedChoice}
                        onClick={() => setSelectedChoice(c)}
                        className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left text-sm transition ${cls}`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            isSelected || isSubmitted
                              ? "bg-plum text-cream"
                              : "bg-[#f8f3ec] text-plum-deep"
                          }`}
                        >
                          {c.key}
                        </span>
                        <span className="flex-1 text-plum-deep">{c.text}</span>
                      </button>
                    );
                  })}
                </div>

                {submittedChoice && (
                  <div className="mt-4 rounded-2xl bg-[#f8f3ec] p-3.5 text-xs leading-relaxed text-plum-deep">
                    <p className="font-bold text-plum">
                      +{submittedChoice.points} pts •{" "}
                      {submittedChoice.quality === "best"
                        ? "Respectful & Safe!"
                        : submittedChoice.quality === "okay"
                          ? "Safe, can do more"
                          : "Could cause harm"}
                    </p>
                    <p className="mt-1">{submittedChoice.feedback}</p>
                  </div>
                )}
              </div>

              <div className="mt-5">
                {!submittedChoice ? (
                  <button
                    type="button"
                    disabled={!selectedChoice}
                    onClick={handleSubmit}
                    className="w-full rounded-full bg-plum py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-plum-soft disabled:opacity-45"
                  >
                    Submit →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full rounded-full bg-sage-deep py-3 text-sm font-semibold text-cream shadow-sm transition hover:opacity-95"
                  >
                    {stepIdx + 1 < level.situations.length ? "Next Step →" : "Finish Level ★"}
                  </button>
                )}
              </div>
            </section>
          </div>

          {/* Bottom Educational Insight Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6dcd2] bg-white px-5 py-3.5 shadow-sm">
            <div className="flex items-center gap-2.5 text-xs text-plum-deep sm:text-sm">
              <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
              <span>{situation.takeaway}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-plum-soft">
                {stepIdx + 1} / {level.situations.length}
              </span>
              <div className="flex gap-1.5">
                {level.situations.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2.5 w-2.5 rounded-full ${
                      idx <= stepIdx ? "bg-plum" : "bg-[#e5dad0]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Victory & Progression Screen */
        <section className="rounded-3xl border border-[#e6dcd2] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <Trophy className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-serif text-3xl text-plum-deep">
            Level {level.number} Complete: {level.title}!
          </h2>
          <p className="mt-2 text-sm text-plum-soft">
            {isTwoPlayer
              ? `You: ${p1Score} pts • Player 2: ${p2Score} pts`
              : `You earned ${p1Score} learning points and unlocked the Choose Respect badge!`}
          </p>

          {saving && <p className="mt-3 text-xs text-plum-soft">Saving your progress to HerShield...</p>}
          {saveError && <p className="mt-3 text-xs text-red-700">{saveError}</p>}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {levelIdx + 1 < CHOOSE_RESPECT_LEVELS.length && (
              <button
                type="button"
                onClick={() => resetLevel(levelIdx + 1)}
                className="rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream hover:bg-plum-soft"
              >
                Play Level {levelIdx + 2} →
              </button>
            )}
            <button
              type="button"
              onClick={() => resetLevel(levelIdx)}
              className="inline-flex items-center gap-1.5 rounded-full border border-plum px-5 py-2.5 text-sm font-semibold text-plum hover:bg-cream"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Replay Level</span>
            </button>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-5 py-2.5 text-sm font-semibold text-sage-deep hover:opacity-90"
            >
              <BarChart3 className="h-4 w-4" />
              <span>View Real Progress</span>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
