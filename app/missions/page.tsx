"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import WebAppHeader from "@/components/WebAppHeader";
import WebAppFooter from "@/components/WebAppFooter";
import ScrollReveal from "@/components/ScrollReveal";
import { allMissionsList } from "@/lib/missions/all-missions";
import { useI18n } from "@/lib/i18n";

export default function MissionsPage() {
  const { t } = useI18n();
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/analytics")
      .then((r) => r.json())
      .then((d) => {
        if (d?.missionCompletion?.items) {
          setCompletedIds(
            d.missionCompletion.items
              .filter((i: { completed: boolean }) => i.completed)
              .map((i: { id: string }) => i.id)
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f3ec] text-plum-deep">
      <WebAppHeader />

      {/* Editorial Split Hero matching Image 2 */}
      <section className="border-b border-[#e8dfd5] bg-gradient-to-br from-[#eef2ea] via-[#e2e9dd] to-[#f8f3ec] px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
              {t.pages.missionsEyebrow}
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-tight text-plum-deep sm:text-5xl">
              {t.pages.missionsTitlePre} <span className="text-plum">{t.pages.missionsTitleAccent}</span>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5e4a56]">
              {t.pages.missionsSubtitle}
            </p>
            <a
              href="#featured-missions"
              className="mt-6 inline-block rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream shadow-sm hover:bg-plum-soft"
            >
              {t.pages.browseMissions} →
            </a>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/70 shadow-md">
              <img
                src="/images/hero-portrait.jpg"
                alt="HerShield interactive missions"
                className="h-56 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <main id="featured-missions" className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-plum-deep">{t.pages.featuredMissions}</h2>
          <Link href="/game" className="text-xs font-semibold text-plum underline">
            {t.nav.game} →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {allMissionsList.map((m, idx) => {
            const done = completedIds.includes(m.id);
            return (
              <ScrollReveal key={m.id} variant="up" delay={idx * 90}>
                <div
                  className="flex h-full flex-col justify-between rounded-3xl border border-[#e6dcd2] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#f8f3ec] px-3 py-1 text-xs font-semibold text-plum">
                      Mission {idx + 1} • {m.location}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        done ? "bg-sage-soft text-sage-deep" : "bg-cream-deep text-plum-soft"
                      }`}
                    >
                      {done ? t.charts.completed : t.charts.pending}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-plum-deep">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5e4a56]">{m.objective}</p>
                </div>
                <Link
                  href={`/missions/${m.id}`}
                  className="mt-6 flex items-center justify-between rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-cream hover:bg-plum-soft"
                >
                  <span>{done ? "Replay Mission" : t.common.playNow}</span>
                  <span>→</span>
                </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </main>

      <WebAppFooter />
    </div>
  );
}
