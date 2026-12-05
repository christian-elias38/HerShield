"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { AnalyticsSnapshot } from "@/lib/analytics";
import { useI18n } from "@/lib/i18n";

export default function AnalyticsCharts({ data }: { data: AnalyticsSnapshot }) {
  const { t } = useI18n();

  const completionData = [
    { name: t.charts.completed, value: data.missionCompletion.completed },
    { name: t.charts.pending, value: data.missionCompletion.pending },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Chart A: Weekly Learning Activity (AreaChart) */}
      <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5 shadow-sm">
        <h3 className="font-serif text-lg text-plum-deep">{t.charts.weeklyActivity}</h3>
        <p className="text-xs text-plum-soft">Persisted learning events &amp; points over the last 7 days</p>
        <div className="mt-4 h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.weeklyActivity}>
              <defs>
                <linearGradient id="hsPlumArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5a2347" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#5a2347" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#efe6dd" />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#7a3b63" }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#7a3b63" }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="activities"
                name="Activities"
                stroke="#5a2347"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#hsPlumArea)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart B: Prevention Skills Progress (BarChart) */}
      <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5 shadow-sm">
        <h3 className="font-serif text-lg text-plum-deep">{t.charts.skillsProgress}</h3>
        <p className="text-xs text-plum-soft">Mastery % computed from scenario skill scores</p>
        <div className="mt-4 h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.skillsProgress} layout="vertical" margin={{ left: 24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#efe6dd" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#7a3b63" }} />
              <YAxis dataKey="label" type="category" width={130} tick={{ fontSize: 11, fill: "#2d1124" }} />
              <Tooltip />
              <Bar dataKey="mastery" name="Mastery %" fill="#4f6b4e" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart C: Mission Completion (PieChart Donut) */}
      <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5 shadow-sm">
        <h3 className="font-serif text-lg text-plum-deep">{t.charts.missionCompletion}</h3>
        <p className="text-xs text-plum-soft">
          {data.missionCompletion.completed} / {data.stats.totalMissions} missions completed
        </p>
        <div className="mt-4 h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={completionData}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={4}
              >
                <Cell fill="#5a2347" />
                <Cell fill="#efe4d3" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart D: Learning Performance Trend (LineChart) */}
      <div className="rounded-3xl border border-[#e9dfd5] bg-white p-5 shadow-sm">
        <h3 className="font-serif text-lg text-plum-deep">{t.charts.performanceTrend}</h3>
        <p className="text-xs text-plum-soft">Scenario accuracy % across completed runs</p>
        <div className="mt-4 h-60 w-full">
          {data.performanceTrend.length === 0 ? (
            <div className="flex h-full items-center justify-center rounded-2xl bg-cream/60 p-4 text-center text-xs text-plum-soft">
              {t.dashboard.emptyAnalytics}
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.performanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#efe6dd" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#7a3b63" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#7a3b63" }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  name="Accuracy %"
                  stroke="#b9684a"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#5a2347" }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
