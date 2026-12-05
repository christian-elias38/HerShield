"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import ScrollReveal from "@/components/ScrollReveal";
import { useI18n } from "@/lib/i18n";

const STAGES = [
  {
    id: "notice",
    num: 1,
    title: "Notice Harmful Behavior",
    lesson: "Harmful behavior often starts as 'jokes', peer pressure, or unwanted monitoring. Recognizing early warning signs helps stop escalation.",
    question: "A friend sends an edited, embarrassing photo of a classmate in a group chat. What is the first thing to recognize?",
    options: [
      { text: "It's a violation of consent and dignity, even if others laugh.", correct: true },
      { text: "It's harmless because it's inside a private chat.", correct: false },
    ],
    missionHref: "/missions/group-chat",
    missionLabel: "Practice in Mission 1: The Group Chat",
  },
  {
    id: "pause",
    num: 2,
    title: "Pause and Check Who Is Affected",
    lesson: "Before reacting, pause to consider who could be embarrassed, isolated, or put at risk—including how public confrontation might affect them.",
    question: "Why is pausing important before confronting someone in a heated moment?",
    options: [
      { text: "It helps you avoid escalating harm or exposing the targeted person further.", correct: true },
      { text: "So you can forward the screenshot to more people first.", correct: false },
    ],
    missionHref: "/missions/control-challenge",
    missionLabel: "Practice in Mission 2: The Control Challenge",
  },
  {
    id: "choose",
    num: 3,
    title: "Choose a Safer Response",
    lesson: "Calm, clear boundaries ('That's not okay, please stop') and private reporting protect people without starting dangerous fights.",
    question: "Which response sets a clear boundary while keeping everyone safer?",
    options: [
      { text: "Calmly state it's not okay and refuse to forward or join in.", correct: true },
      { text: "Insult the sender publicly to embarrass them back.", correct: false },
    ],
    missionHref: "/ally-mode",
    missionLabel: "Practice in Ally Mode",
  },
  {
    id: "support",
    num: 4,
    title: "Support Without Taking Control",
    lesson: "Center the affected person's choices. Listen without blame, ask what support they want, and never act on their behalf without permission.",
    question: "A friend tells you they are being harassed online. What honors their agency?",
    options: [
      { text: "Listen, remind them it's not their fault, and ask what they want to do next.", correct: true },
      { text: "Take their phone and message the harasser yourself.", correct: false },
    ],
    missionHref: "/missions/be-the-ally",
    missionLabel: "Practice in Mission 3: Be the Ally",
  },
];

export default function PreventionCyclePage() {
  const { t } = useI18n();
  const [activeId, setActiveId] = useState("notice");
  const [completed, setCompleted] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/analytics")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.preventionStagesCompleted)) {
          setCompleted(d.preventionStagesCompleted);
        }
      })
      .catch(() => {});
  }, []);

  const stage = STAGES.find((s) => s.id === activeId) || STAGES[0];

  const answerOption = async (correct: boolean) => {
    if (!correct) {
      setFeedback("Not quite—think about consent, non-escalation, and keeping the affected person in control.");
      return;
    }
    setFeedback("Correct! Stage completed and recorded to your learning progress.");
    if (!completed.includes(stage.id)) {
      setCompleted((prev) => [...prev, stage.id]);
    }
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "prevention_stage", stage: stage.id }),
    }).catch(() => {});
  };

  return (
    <AppShell
      title={t.nav.preventionCycle}
      subtitle={t.pages.cycleSubtitle}
      breadcrumb={t.nav.preventionCycle}
    >
      <ScrollReveal variant="up" className="mb-6">
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-[#e9dfd5] bg-white p-6 shadow-sm md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">{t.nav.preventionCycle}</p>
            <h2 className="mt-1 font-serif text-2xl text-plum-deep">{t.landing.quote}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5e4a56]">{t.pages.cycleSubtitle}</p>
          </div>
          <div className="md:col-span-4">
            <img
              src="/images/community-hands.jpg"
              alt="Community protection hands"
              className="h-44 w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="up">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s) => {
          const isDone = completed.includes(s.id);
          const isActive = s.id === activeId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActiveId(s.id);
                setFeedback(null);
              }}
              className={`rounded-3xl border p-5 text-left transition ${
                isActive
                  ? "border-plum bg-plum text-cream shadow-md"
                  : "border-[#e9dfd5] bg-white text-plum-deep hover:border-plum/40"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>Stage {s.num}</span>
                {isDone && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${isActive ? "bg-white/20 text-white" : "bg-sage-soft text-sage-deep"}`}>
                    ✓ Done
                  </span>
                )}
              </div>
              <p className="mt-2 font-serif text-lg">{s.title}</p>
            </button>
          );
        })}
        </div>
      </ScrollReveal>

      <ScrollReveal variant="up" delay={100}>
        <section className="mt-6 rounded-3xl border border-[#e9dfd5] bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">Stage {stage.num}</p>
        <h2 className="mt-1 font-serif text-2xl text-plum-deep">{stage.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#5e4a56]">{stage.lesson}</p>

        <div className="mt-6 rounded-2xl bg-cream p-5">
          <p className="text-sm font-semibold text-plum-deep">{stage.question}</p>
          <div className="mt-3 space-y-2">
            {stage.options.map((opt) => (
              <button
                key={opt.text}
                type="button"
                onClick={() => answerOption(opt.correct)}
                className="w-full rounded-xl border border-[#dfd4c8] bg-white p-3.5 text-left text-sm text-plum-deep hover:border-plum"
              >
                {opt.text}
              </button>
            ))}
          </div>
          {feedback && (
            <p className="mt-3 rounded-xl bg-sage-soft p-3 text-xs font-medium text-plum-deep">{feedback}</p>
          )}
        </div>

        <div className="mt-5 flex justify-end">
          <Link href={stage.missionHref} className="rounded-full bg-plum px-5 py-2.5 text-xs font-semibold text-cream hover:bg-plum-soft">
            {stage.missionLabel} →
          </Link>
        </div>
        </section>
      </ScrollReveal>
    </AppShell>
  );
}
