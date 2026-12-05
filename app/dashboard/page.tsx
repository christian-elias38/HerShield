"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import AnalyticsCharts from "@/components/AnalyticsCharts";
import type { AnalyticsSnapshot } from "@/lib/analytics";
import { useI18n } from "@/lib/i18n";

export default function DashboardPage() {
  const { t } = useI18n();
  const [data, setData] = useState<AnalyticsSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/analytics?timeframe=all")
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || t.common.errorGeneric);
        return json;
      })
      .then((json) => setData(json))
      .catch((err) => setError(err instanceof Error ? err.message : t.common.errorGeneric))
      .finally(() => setLoading(false));
  }, [t.common.errorGeneric]);

  return (
    <AppShell title={t.dashboard.welcome} subtitle={t.dashboard.subtitle} breadcrumb={t.nav.dashboard}>
      {loading && (
        <div className="rounded-3xl border border-[#e9dfd5] bg-white p-8 text-center text-sm text-plum-soft">
          {t.common.loading}
        </div>
      )}

      {error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-sm text-red-900">
          {error}
        </div>
      )}

      {!loading && !error && data && (
        <div className="space-y-6">
          {/* 6 Real Statistic Cards */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl bg-plum p-5 text-cream shadow-sm">
              <p className="text-xs text-cream/80">{t.stats.completedMissions}</p>
              <p className="mt-2 font-serif text-4xl">
                {data.stats.completedMissions} <span className="text-lg text-peach">/ {data.stats.totalMissions}</span>
              </p>
            </div>
            <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5">
              <p className="text-xs text-plum-soft">{t.stats.learningPoints}</p>
              <p className="mt-2 font-serif text-4xl text-plum-deep">{data.stats.learningPoints}</p>
            </div>
            <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5">
              <p className="text-xs text-plum-soft">{t.stats.skillsPracticed}</p>
              <p className="mt-2 font-serif text-4xl text-plum-deep">
                {data.stats.skillsPracticed} <span className="text-lg text-plum-soft">/ {data.stats.totalSkills}</span>
              </p>
            </div>
            <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5">
              <p className="text-xs text-plum-soft">{t.stats.learningProgress}</p>
              <p className="mt-2 font-serif text-4xl text-plum-deep">{data.stats.learningProgress}%</p>
            </div>
            <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5">
              <p className="text-xs text-plum-soft">{t.stats.scenarioAccuracy}</p>
              <p className="mt-2 font-serif text-4xl text-plum-deep">
                {data.stats.scenarioAccuracy !== null ? `${data.stats.scenarioAccuracy}%` : "—"}
              </p>
            </div>
            <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5">
              <p className="text-xs text-plum-soft">{t.stats.learningStreak}</p>
              <p className="mt-2 font-serif text-4xl text-plum-deep">
                {data.stats.learningStreak} <span className="text-base font-sans text-plum-soft">{t.stats.days}</span>
              </p>
            </div>
          </section>

          {/* Adaptive Learning Recommendation */}
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-sage-deep/25 bg-sage-soft p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">
                {t.dashboard.recommendedNext}
              </p>
              <h2 className="mt-1 font-serif text-2xl text-plum-deep">{data.recommendation.title}</h2>
              <p className="mt-1 max-w-2xl text-sm text-plum-deep/85">{data.recommendation.reason}</p>
            </div>
            <Link
              href={data.recommendation.href}
              className="rounded-full bg-plum px-6 py-3 text-sm font-semibold text-cream hover:bg-plum-soft"
            >
              {data.recommendation.cta} →
            </Link>
          </section>

          {/* Empty State or Real Charts */}
          {!data.hasData ? (
            <section className="rounded-3xl border border-[#e9dfd5] bg-white p-10 text-center">
              <h2 className="font-serif text-2xl text-plum-deep">{t.dashboard.emptyAnalytics}</h2>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href="/missions/group-chat"
                  className="rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream hover:bg-plum-soft"
                >
                  {t.dashboard.startFirstMission}
                </Link>
                <Link
                  href="/game"
                  className="rounded-full border border-plum px-6 py-2.5 text-sm font-semibold text-plum hover:bg-plum hover:text-cream"
                >
                  {t.nav.game}
                </Link>
              </div>
            </section>
          ) : (
            <AnalyticsCharts data={data} />
          )}
        </div>
      )}
    </AppShell>
  );
}
