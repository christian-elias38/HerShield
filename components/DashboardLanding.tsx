"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AreaAnalyticsChart from "@/components/AreaAnalyticsChart";
import AiLearningChatbot, { RobotAvatar } from "@/components/AiLearningChatbot";

const missionList = [
  { id: "group-chat", title: "The Group Chat", where: "University Campus", live: true, badge: "GC", color: "bg-[#f3e8ff] text-[#6b21a8]" },
  { id: "fake-account", title: "The Fake Account", where: "Digital Community Center", live: false, badge: "FA", color: "bg-[#dcfce7] text-[#166534]" },
  { id: "the-threat", title: "The Threat", where: "University Campus", live: false, badge: "TT", color: "bg-[#ffedd5] text-[#9a3412]" },
  { id: "peer-pressure", title: "Peer Pressure", where: "Community Cafe", live: false, badge: "PP", color: "bg-[#fae8ff] text-[#86198f]" },
  { id: "supportive-ally", title: "Supportive Ally", where: "Public Park", live: false, badge: "SA", color: "bg-[#e0f2fe] text-[#075985]" },
];

const cycleSteps = [
  { step: "1", title: "Notice harmful behavior", detail: "Spot pressure, rumors, or non-consensual sharing early", status: "COMPLETED", statusCls: "bg-[#e6f4ea] text-[#2e6b40]", avatarCls: "bg-plum text-cream" },
  { step: "2", title: "Pause & check who is affected", detail: "Think about privacy, safety, and emotional impact", status: "IN PROGRESS", statusCls: "bg-[#fff1e6] text-[#b45309]", avatarCls: "bg-peach text-plum-deep" },
  { step: "3", title: "Choose a safe response", detail: "De-escalate calmly without putting anyone at risk", status: "ACTIVE", statusCls: "bg-[#f3e8ff] text-[#6b21a8]", avatarCls: "bg-sage-deep text-cream" },
  { step: "4", title: "Support without taking control", detail: "Ask what help the person wants on their terms", status: "PRACTICE", statusCls: "bg-[#fff1e6] text-[#b45309]", avatarCls: "bg-plum-deep text-cream" },
];

export default function DashboardLanding() {
  const [search, setSearch] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [showPrivacyNote, setShowPrivacyNote] = useState(false);
  const [seconds, setSeconds] = useState(84);
  const [running, setRunning] = useState(true);
  const [savedPoints, setSavedPoints] = useState<number | null>(null);
  const [savedMastery, setSavedMastery] = useState<number | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("hershield.progress");
      if (raw) {
        const parsed = JSON.parse(raw);
        const entries = Object.values(parsed) as { points?: number; mastery?: Record<string, number> }[];
        if (entries.length > 0) {
          const totalPts = entries.reduce((acc, e) => acc + (e.points ?? 0), 0);
          setSavedPoints(totalPts);
          const allMasteries = entries.flatMap((e) => Object.values(e.mastery ?? {}));
          if (allMasteries.length > 0) {
            const avg = Math.round(allMasteries.reduce((a, b) => a + b, 0) / allMasteries.length);
            setSavedMastery(avg);
          }
        }
      }
    } catch {
      /* ignore storage errors */
    }
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const formattedTime = useMemo(() => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  }, [seconds]);

  const filteredMissions = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return missionList;
    return missionList.filter(
      (m) => m.title.toLowerCase().includes(q) || m.where.toLowerCase().includes(q)
    );
  }, [search]);

  const quickExit = () => {
    window.location.replace("https://www.google.com/search?q=weather");
  };

  const progressPct = savedMastery ?? 41;
  const donutCircumference = 2 * Math.PI * 52;
  const donutDash = (progressPct / 100) * donutCircumference;

  return (
    <div className="flex min-h-screen bg-[#faf6f2] text-plum-deep">
      {/* Left Sidebar matching Image 1 */}
      <aside
        className={`${
          mobileNav ? "fixed inset-y-0 left-0 z-40 flex" : "hidden"
        } w-60 shrink-0 flex-col justify-between border-r border-[#efe6dd] bg-white p-5 lg:flex`}
      >
        <div>
          {/* Brand */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-plum to-plum-deep text-sm font-bold text-cream shadow-sm">
                H
              </span>
              <span className="font-serif text-xl font-semibold tracking-tight text-plum-deep">
                hershield
              </span>
            </Link>
            {mobileNav && (
              <button
                type="button"
                onClick={() => setMobileNav(false)}
                className="rounded-lg p-1 text-xs text-plum-soft lg:hidden"
              >
                ✕
              </button>
            )}
          </div>

          {/* WORKSPACE */}
          <p className="mt-7 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9c8793]">
            Workspace
          </p>
          <nav className="mt-2 space-y-1" aria-label="Workspace navigation">
            <Link
              href="/"
              className="flex items-center justify-between rounded-xl bg-gradient-to-r from-[#4b1b3a] to-[#692952] px-3.5 py-2.5 text-xs font-medium text-cream shadow-sm"
            >
              <span>Dashboard</span>
            </Link>
            <Link
              href="/missions/group-chat"
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#5e4a56] transition hover:bg-[#faf4ee] hover:text-plum-deep"
            >
              <span>Missions</span>
              <span className="rounded-full bg-[#fdf2ea] px-2 py-0.5 text-[10px] font-semibold text-clay">
                Live
              </span>
            </Link>
            <a
              href="#prevention-cycle"
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#5e4a56] transition hover:bg-[#faf4ee] hover:text-plum-deep"
            >
              <span>Prevention Cycle</span>
            </a>
            <a
              href="#analytics"
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#5e4a56] transition hover:bg-[#faf4ee] hover:text-plum-deep"
            >
              <span>Analytics</span>
            </a>
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium text-[#5e4a56] transition hover:bg-[#faf4ee] hover:text-plum-deep"
            >
              <span>AI Assistant</span>
              <span className="rounded-full bg-[#eef2ff] px-2 py-0.5 text-[10px] font-semibold text-[#4f46e5]">
                Ask
              </span>
            </button>
          </nav>

          {/* GENERAL */}
          <p className="mt-7 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9c8793]">
            General
          </p>
          <div className="mt-2 space-y-1">
            <button
              type="button"
              onClick={() => setShowPrivacyNote((v) => !v)}
              className="flex w-full items-center rounded-xl px-3.5 py-2.5 text-left text-xs font-medium text-[#5e4a56] transition hover:bg-[#faf4ee] hover:text-plum-deep"
            >
              <span>Privacy &amp; Safety</span>
            </button>
            <button
              type="button"
              onClick={quickExit}
              className="flex w-full items-center rounded-xl px-3.5 py-2.5 text-left text-xs font-medium text-[#5e4a56] transition hover:bg-[#fef2f2] hover:text-[#991b1b]"
            >
              <span>Quick Exit (Esc)</span>
            </button>
          </div>
        </div>

        {/* Bottom Promo Card matching Image 1 */}
        <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#4d1c3c] via-[#3b152e] to-[#230b1b] p-4 text-cream shadow-md">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-xs font-semibold">
            ✦
          </div>
          <p className="mt-3 font-serif text-base leading-snug">
            HerShield <span className="italic text-peach">anywhere</span>
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-cream/75">
            Play safely in guest mode. Zero accounts, saved locally only.
          </p>
          <Link
            href="/missions/group-chat"
            className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-3 py-2 text-[11px] font-semibold text-plum-deep transition hover:bg-cream"
          >
            Start mission →
          </Link>
        </div>
      </aside>

      {/* Main Content Area with warm peach/cream radial backdrop */}
      <div className="dashboard-canvas flex-1 px-4 pb-24 pt-4 sm:px-6 lg:px-8">
        {/* Top Utility Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileNav(true)}
              aria-label="Open navigation"
              className="rounded-xl border border-[#efe6dd] bg-white px-3 py-2 text-xs font-semibold text-plum-deep shadow-sm lg:hidden"
            >
              ☰ Menu
            </button>
            <div className="relative w-64 sm:w-80">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search missions, locations, skills..."
                className="w-full rounded-full border border-[#efe6dd] bg-white/95 py-2 pl-4 pr-14 text-xs text-plum-deep placeholder-[#9c8793] shadow-sm focus:border-plum focus:outline-none"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-[#efe6dd] bg-[#faf6f2] px-1.5 py-0.5 text-[10px] font-medium text-[#8d7684]">
                ⌘ K
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="hidden items-center gap-1.5 rounded-full border border-[#efe6dd] bg-white px-3 py-1.5 text-xs font-medium text-plum-deep shadow-sm transition hover:border-plum/40 sm:inline-flex"
            >
              <RobotAvatar className="h-4 w-4" />
              <span>AI Assistant</span>
            </button>
            <button
              type="button"
              onClick={() => setShowPrivacyNote((v) => !v)}
              aria-label="Toggle privacy notice"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efe6dd] bg-white text-xs text-plum-deep shadow-sm hover:bg-[#faf6f2]"
            >
              🔔
            </button>
            <div className="flex items-center gap-2.5 rounded-full border border-[#efe6dd] bg-white py-1 pl-1.5 pr-3.5 shadow-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-plum text-xs font-semibold text-cream">
                H
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-semibold text-plum-deep">Guest Learner</p>
                <p className="text-[10px] text-[#8d7684]">Private • Local only</p>
              </div>
            </div>
          </div>
        </header>

        {showPrivacyNote && (
          <div className="mt-3 rounded-2xl border border-[#e2d4c6] bg-white/95 p-4 text-xs leading-relaxed text-plum-deep shadow-sm">
            <strong>Your privacy:</strong> No account needed. Progress is saved only in your browser. We never ask you to share personal experiences, and there are no public leaderboards.{" "}
            <button
              type="button"
              onClick={() => setShowPrivacyNote(false)}
              className="ml-2 font-semibold text-plum underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Dashboard Title Row */}
        <section className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8d7684]">
              BRUH-ENAT 2026 • INTERACTIVE PREVENTION
            </p>
            <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight text-plum-deep sm:text-5xl">
              HerShield <span className="font-normal italic text-plum">Dashboard</span>
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5e4a56]">
              Play the change. Stop the harm. Practice speaking up safely, respecting consent, and supporting people on their terms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={quickExit}
              className="rounded-full border border-[#e5dad0] bg-white px-4 py-2.5 text-xs font-semibold text-plum-deep shadow-sm transition hover:bg-[#faf6f2]"
            >
              Quick Exit (Esc)
            </button>
            <Link
              href="/missions/group-chat"
              className="rounded-full bg-gradient-to-r from-[#4d1c3c] to-[#6c2b54] px-5 py-2.5 text-xs font-semibold text-cream shadow-md transition hover:opacity-95"
            >
              + Play Mission
            </Link>
          </div>
        </section>

        {/* Row 1: 4 KPI Stat Cards matching Image 1 */}
        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Key statistics">
          {/* Card 1: Featured Plum */}
          <Link
            href="/missions/group-chat"
            className="group flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#4d1c3c] via-[#3a142d] to-[#260b1d] p-5 text-cream shadow-[0_12px_30px_rgba(45,17,36,0.18)] transition hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-cream/85">Active missions</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-xs transition group-hover:bg-white/25">
                ↗
              </span>
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold">5</p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-peach">
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 font-semibold">1 Live</span>
              <span>The Group Chat ready</span>
            </p>
          </Link>

          {/* Card 2 */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#efe6dd] bg-white p-5 shadow-[0_8px_30px_rgba(45,17,36,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#6f5a67]">Safe choices practiced</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#faf6f2] text-xs text-plum-deep">
                ↗
              </span>
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold text-plum-deep">
              {savedPoints !== null ? savedPoints : 24}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#7c6674]">
              <span className="rounded-md bg-[#e6f4ea] px-1.5 py-0.5 font-semibold text-[#2e6b40]">
                {savedPoints !== null ? "Earned pts" : "↑ +18%"}
              </span>
              <span>Bystander confidence</span>
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#efe6dd] bg-white p-5 shadow-[0_8px_30px_rgba(45,17,36,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#6f5a67]">Core prevention skills</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#faf6f2] text-xs text-plum-deep">
                ↗
              </span>
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold text-plum-deep">6</p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#7c6674]">
              <span className="rounded-md bg-[#e6f4ea] px-1.5 py-0.5 font-semibold text-[#2e6b40]">
                ↑ 100%
              </span>
              <span>Consent, empathy &amp; safety</span>
            </p>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#efe6dd] bg-white p-5 shadow-[0_8px_30px_rgba(45,17,36,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#6f5a67]">Privacy protection</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#faf6f2] text-xs text-plum-deep">
                ↗
              </span>
            </div>
            <p className="mt-3 font-serif text-4xl font-semibold text-plum-deep">100%</p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#7c6674]">
              <span className="rounded-md bg-[#fff1e6] px-1.5 py-0.5 font-semibold text-[#b45309]">
                guest-mode
              </span>
              <span>Zero personal data</span>
            </p>
          </div>
        </section>

        {/* Row 2: Area Analytics + Featured Mission + Missions List */}
        <section id="analytics" className="mt-5 grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AreaAnalyticsChart />
          </div>

          {/* Middle: Up Next / Featured Mission Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#efe6dd] bg-white p-5 shadow-[0_8px_30px_rgba(45,17,36,0.04)] lg:col-span-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8d7684]">
                  UP NEXT
                </span>
                <span className="rounded-full bg-[#fdf2ea] px-2.5 py-0.5 text-[10px] font-semibold text-clay">
                  • Live now
                </span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-medium text-plum-deep">
                The Group <span className="italic text-plum">Chat</span>
              </h2>
              <p className="mt-1 text-xs text-[#7c6674]">
                University Campus • 3 decisions • Fictional scenario
              </p>

              {/* Fictional chat preview snippet */}
              <div className="mt-4 space-y-2 rounded-2xl bg-[#faf6f2] p-3.5 text-xs">
                <p className="rounded-xl bg-white px-3 py-2 text-plum-deep shadow-sm">
                  <span className="font-semibold text-clay">Dawit:</span> Screenshot it and send it around...
                </p>
                <p className="rounded-xl bg-sage-soft px-3 py-2 text-plum-deep">
                  <span className="font-semibold text-sage-deep">You:</span> Not okay. Please stop sharing this about Selam.
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <div className="flex -space-x-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-plum text-[10px] font-semibold text-cream">S</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-peach text-[10px] font-semibold text-plum-deep">D</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-sage-deep text-[10px] font-semibold text-cream">Y</span>
                </div>
                <span className="text-[11px] text-[#7c6674]">Selam, Dawit &amp; peers</span>
              </div>
            </div>

            <Link
              href="/missions/group-chat"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4d1c3c] to-[#6c2b54] py-2.5 text-xs font-semibold text-cream shadow-sm transition hover:opacity-95"
            >
              ▶ Play The Group Chat
            </Link>
          </div>

          {/* Right: Missions List Card */}
          <div id="missions" className="flex flex-col justify-between rounded-3xl border border-[#efe6dd] bg-white p-5 shadow-[0_8px_30px_rgba(45,17,36,0.04)] lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8d7684]">
                  MISSIONS
                </span>
                <Link
                  href="/missions/group-chat"
                  className="rounded-full border border-[#efe6dd] px-2.5 py-0.5 text-[10px] font-semibold text-plum-deep hover:bg-[#faf6f2]"
                >
                  + Play
                </Link>
              </div>
              <h2 className="mt-0.5 font-serif text-lg font-medium text-plum-deep">
                City Scenarios
              </h2>

              <ul className="mt-3 space-y-2.5">
                {filteredMissions.map((m) => (
                  <li key={m.id}>
                    <Link
                      href={`/missions/${m.id}`}
                      className="flex items-center justify-between gap-2.5 rounded-2xl p-1.5 transition hover:bg-[#faf6f2]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[11px] font-bold ${m.color}`}>
                          {m.badge}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-plum-deep">{m.title}</p>
                          <p className="truncate text-[10px] text-[#8d7684]">{m.where}</p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          m.live ? "bg-[#e6f4ea] text-[#2e6b40]" : "bg-[#f4efe9] text-[#8d7684]"
                        }`}
                      >
                        {m.live ? "Live" : "Soon"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Row 3: Prevention Cycle + Donut Progress + Dark Plum AI Assistant & Session Tracker */}
        <section id="prevention-cycle" className="mt-5 grid gap-4 lg:grid-cols-12">
          {/* Prevention Cycle */}
          <div className="rounded-3xl border border-[#efe6dd] bg-white p-5 shadow-[0_8px_30px_rgba(45,17,36,0.04)] lg:col-span-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8d7684]">
                  CORE FRAMEWORK
                </p>
                <h2 className="mt-0.5 font-serif text-lg font-medium text-plum-deep">
                  The prevention cycle
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="rounded-full border border-[#efe6dd] px-3 py-1 text-[11px] font-semibold text-plum-deep hover:bg-[#faf6f2]"
              >
                Ask AI Guide
              </button>
            </div>

            <ul className="mt-4 space-y-3">
              {cycleSteps.map((c) => (
                <li key={c.step} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${c.avatarCls}`}>
                      {c.step}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-plum-deep">{c.title}</p>
                      <p className="truncate text-[11px] text-[#8d7684]">{c.detail}</p>
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${c.statusCls}`}>
                    • {c.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Donut Progress Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#efe6dd] bg-white p-5 shadow-[0_8px_30px_rgba(45,17,36,0.04)] lg:col-span-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8d7684]">
                  LEARNING PROGRESS
                </p>
                <h2 className="mt-0.5 font-serif text-lg font-medium text-plum-deep">
                  Mission mastery
                </h2>
              </div>
              <span className="text-xs text-[#8d7684]">•••</span>
            </div>

            <div className="my-3 flex items-center justify-center">
              <div className="relative flex h-36 w-36 items-center justify-center">
                <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="52"
                    fill="none"
                    stroke="#f3ebe3"
                    strokeWidth="14"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="52"
                    fill="none"
                    stroke="#f0a98a"
                    strokeWidth="14"
                    strokeDasharray={`${donutCircumference * 0.72} ${donutCircumference}`}
                    strokeLinecap="round"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="52"
                    fill="none"
                    stroke="#5a2347"
                    strokeWidth="14"
                    strokeDasharray={`${donutDash} ${donutCircumference}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute text-center">
                  <p className="font-serif text-3xl font-semibold text-plum-deep">{progressPct}%</p>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[#8d7684]">
                    SKILLS PRACTICED
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 text-[11px] text-[#6f5a67]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-plum" /> Completed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-peach" /> In progress
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#e8dfd6]" /> Upcoming
              </span>
            </div>
          </div>

          {/* Dark Plum Session & AI Chatbot Card matching Image 1's bottom-right card */}
          <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#3b152e] via-[#2d1124] to-[#190813] p-5 text-cream shadow-[0_12px_30px_rgba(45,17,36,0.2)] lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cream/70">
                  PRACTICE SESSION
                </span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-peach">
                  • LIVE
                </span>
              </div>
              <p className="mt-1 text-xs text-cream/80">In session</p>
              <p className="mt-2 font-serif text-4xl font-semibold tracking-tight">
                {formattedTime}
              </p>
              <p className="mt-1 text-[11px] text-cream/70">
                HerShield City • Safe Guest Mode
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  aria-label={running ? "Pause timer" : "Resume timer"}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-peach text-xs font-bold text-plum-deep transition hover:opacity-90"
                >
                  {running ? "❚❚" : "▶"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSeconds(0);
                  }}
                  aria-label="Reset timer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-plum-deep transition hover:bg-cream"
                >
                  ■
                </button>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="rounded-full bg-white/15 px-3.5 py-2 text-[11px] font-semibold text-cream transition hover:bg-white/25"
              >
                Ask AI Chat →
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 border-t border-[#efe6dd] pt-5 text-xs leading-relaxed text-[#7c6674]">
          <p>
            <strong className="text-plum-deep">Your privacy:</strong> No account needed. Progress is saved only in your browser. We never ask you to share personal experiences, and there are no public leaderboards.
          </p>
          <p className="mt-1">
            HerShield is educational and not emergency or professional support. All scenarios and characters are fictional. Built for the BRUH-ENAT Women&apos;s Tech Innovation Hackathon 2026.
          </p>
        </footer>
      </div>

      {/* Image 2-style AI Learning Assistant Launcher & Modal */}
      <AiLearningChatbot
        open={chatOpen}
        onOpen={() => setChatOpen(true)}
        onClose={() => setChatOpen(false)}
      />
    </div>
  );
}
