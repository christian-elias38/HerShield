"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import AnalyticsCharts from "@/components/AnalyticsCharts";
import type { AnalyticsSnapshot, Timeframe } from "@/lib/analytics";
import { useI18n } from "@/lib/i18n";

export default function AnalyticsPage() {
  const { t } = useI18n();
  const [timeframe, setTimeframe] = useState<Timeframe>("all");
  const [data, setData] = useState<AnalyticsSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/api/analytics?timeframe=${timeframe}`)
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || t.common.errorGeneric);
        return json;
      })
      .then((json) => setData(json))
      .catch((err) => setError(err instanceof Error ? err.message : t.common.errorGeneric))
      .finally(() => setLoading(false));
  }, [timeframe, t.common.errorGeneric]);

  return (
    <AppShell
      title={t.nav.analytics}
      subtitle="All metrics below are computed directly from persisted mission completions, scenario scores, and learning events in SQLite."
      breadcrumb={t.nav.analytics}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-[#e9dfd5] bg-white p-1">
          {(
            [
              { key: "week", label: t.charts.timeframeWeek },
              { key: "month", label: t.charts.timeframeMonth },
              { key: "all", label: t.charts.timeframeAll },
            ] as const
          ).map((tf) => (
            <button
              key={tf.key}
              type="button"
              onClick={() => setTimeframe(tf.key)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                timeframe === tf.key ? "bg-plum text-cream" : "text-plum-soft hover:text-plum-deep"
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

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
          {!data.hasData ? (
            <div className="rounded-3xl border border-[#e9dfd5] bg-white p-10 text-center">
              <p className="font-serif text-2xl text-plum-deep">{t.dashboard.emptyAnalytics}</p>
              <Link
                href="/missions/group-chat"
                className="mt-5 inline-block rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream"
              >
                {t.dashboard.startFirstMission}
              </Link>
            </div>
          ) : (
            <>
              <AnalyticsCharts data={data} />

              <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5">
                <h3 className="font-serif text-lg text-plum-deep">Calculation Rules</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-plum-soft">
                  <li><strong>Completed Missions:</strong> Count of unique missions completed in <code>mission_completions</code>.</li>
                  <li><strong>Learning Progress:</strong> (Unique completed missions + completed Prevention Cycle stages) ÷ 7 total core activities.</li>
                  <li><strong>Scenario Accuracy:</strong> Mean of (earned skill points ÷ possible skill points × 100) across completed mission runs.</li>
                  <li><strong>Learning Streak:</strong> Consecutive UTC calendar days with recorded learning events.</li>
                </ul>
              </div>
            </>
          )}
        </div>
      )}
    </AppShell>
  );
}
