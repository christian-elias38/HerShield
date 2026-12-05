"use client";

import { useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import ScrollReveal from "@/components/ScrollReveal";
import { useI18n } from "@/lib/i18n";

const ALLY_SCENARIOS = [
  {
    id: "listen-no-blame",
    title: "Listening Without Victim-Blaming",
    situation: "A classmate tells you someone is spreading altered photos of her online. She says, 'I feel like it's my fault for having a public profile.'",
    choices: [
      {
        label: "Say: 'Yeah, you should probably delete your social media accounts so this stops.'",
        good: false,
        feedback: "Telling someone to disappear offline shifts blame onto the survivor instead of the person causing harm.",
      },
      {
        label: "Say: 'This is not your fault at all. I'm here to listen—what would feel most helpful right now?'",
        good: true,
        feedback: "Yes! Reassuring her it's not her fault and asking what she wants preserves her agency and trust.",
      },
    ],
  },
  {
    id: "peer-pressure",
    title: "Challenging Peer Pressure Safely",
    situation: "In a group chat, friends are daring each other to comment mean jokes on a girl's livestream.",
    choices: [
      {
        label: "Say calmly: 'Let's not pile on her. Leaving her alone is the respectful move.'",
        good: true,
        feedback: "Calmly breaking the group consensus helps others step back without escalating into a fight.",
      },
      {
        label: "Stay quiet and send a laughing emoji so they don't target you.",
        good: false,
        feedback: "Laughing emojis encourage the pile-on. Even stepping out or declining calmly makes a difference.",
      },
    ],
  },
  {
    id: "escalation-risk",
    title: "Knowing When Direct Confrontation Increases Risk",
    situation: "Your friend is receiving aggressive threats from an anonymous account. You want to help.",
    choices: [
      {
        label: "Reply to the anonymous account with angry threats to scare them off.",
        good: false,
        feedback: "Direct confrontation with an aggressive account can escalate threats and put both you and your friend at higher risk.",
      },
      {
        label: "Help your friend document evidence privately, block/report the account, and review trusted support options.",
        good: true,
        feedback: "Safe support reduces risk, avoids retaliation, and keeps your friend in control.",
      },
    ],
  },
];

export default function AllyModePage() {
  const { t } = useI18n();
  const [responses, setResponses] = useState<Record<string, { good: boolean; feedback: string }>>({});

  const pickChoice = async (scenarioId: string, opt: { good: boolean; feedback: string }) => {
    setResponses((prev) => ({ ...prev, [scenarioId]: opt }));
    if (opt.good) {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "ally_scenario", category: scenarioId, points: 15 }),
      }).catch(() => {});
    }
  };

  return (
    <AppShell
      title={t.nav.allyMode}
      subtitle={t.pages.allySubtitle}
      breadcrumb={t.nav.allyMode}
    >
      <div className="space-y-6">
        <ScrollReveal variant="up">
          <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-[#e9dfd5] bg-white p-6 shadow-sm md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">Gender Equality &amp; Allyship</p>
              <h2 className="mt-1 font-serif text-2xl text-plum-deep">Stand With Others Without Taking Control</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5e4a56]">
                Practice recognizing victim-blaming, interrupting harmful peer pressure calmly, and supporting friends on their own terms.
              </p>
            </div>
            <div className="md:col-span-5">
              <img
                src="/images/gender-equality-art.jpg"
                alt="Gender equality solidarity illustration"
                className="h-52 w-full rounded-2xl object-contain bg-white"
              />
            </div>
          </div>
        </ScrollReveal>

        {ALLY_SCENARIOS.map((sc, idx) => {
          const res = responses[sc.id];
          return (
            <ScrollReveal key={sc.id} variant="up" delay={idx * 80}>
              <section className="rounded-3xl border border-[#e9dfd5] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl text-plum-deep">{sc.title}</h2>
              <p className="mt-2 rounded-2xl bg-cream p-4 text-sm text-plum-deep">{sc.situation}</p>
              <div className="mt-4 space-y-2.5">
                {sc.choices.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => pickChoice(sc.id, c)}
                    className="w-full rounded-2xl border border-[#e5dad0] bg-white p-3.5 text-left text-sm text-plum-deep hover:border-plum"
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              {res && (
                <div
                  className={`mt-4 rounded-2xl p-4 text-sm ${
                    res.good ? "bg-sage-soft text-plum-deep" : "bg-peach/30 text-plum-deep"
                  }`}
                >
                  {res.feedback}
                </div>
              )}
              </section>
            </ScrollReveal>
          );
        })}

        <div className="flex flex-wrap gap-3">
          <Link href="/missions/be-the-ally" className="rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream">
            Play Mission 3: Be the Ally →
          </Link>
          <Link href="/game" className="rounded-full border border-plum px-6 py-2.5 text-sm font-semibold text-plum">
            Explore {t.nav.game}
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
