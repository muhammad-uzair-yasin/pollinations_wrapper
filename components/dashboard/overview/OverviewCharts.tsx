"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Download } from "lucide-react";
import {
  SEVEN_DAY_ANALYTICS,
  TOP_MODELS_7D,
  TODAY_HOURLY,
  exportSevenDayCsv,
} from "./overviewMockData";

const COLORS = ["#8B9FFF", "#5C3D99", "#2DD4BF"];
const REQUESTS_COLOR = "#2DD4BF";
const TOKENS_COLOR = "#E879A0";

export function OverviewCharts() {
  const handleExportCsv = () => exportSevenDayCsv();

  return (
    <div className="space-y-6">
      {/* 1. 7-Day Token Analytics */}
      <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 border-b border-white/10">
          <h2 className="text-base font-semibold text-white">
            7-Day Token Analytics
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              Toggle 3d MA
            </button>
            <button
              type="button"
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              Toggle Cumulative
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>
        <div className="p-5 min-h-[280px]">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart
              data={SEVEN_DAY_ANALYTICS}
              margin={{ top: 8, right: 24, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.1)"
              />
              <XAxis
                dataKey="date"
                tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
                axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
                tickLine={{ stroke: "rgba(255,255,255,0.2)" }}
              />
              <YAxis
                yAxisId="left"
                tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
                axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
                tickLine={{ stroke: "rgba(255,255,255,0.2)" }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
                axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
                tickLine={{ stroke: "rgba(255,255,255,0.2)" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--landing-card)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 8,
                }}
                labelStyle={{ color: "rgba(255,255,255,0.9)" }}
              />
              <Legend
                formatter={(value) => (
                  <span className="text-white/90 text-sm">{value}</span>
                )}
                iconType="square"
                iconSize={10}
                wrapperStyle={{ paddingTop: 8 }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="requests"
                name="Requests"
                stroke={REQUESTS_COLOR}
                strokeWidth={2}
                dot={{ fill: REQUESTS_COLOR, r: 3 }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="tokens"
                name="Tokens"
                stroke={TOKENS_COLOR}
                strokeWidth={2}
                dot={{ fill: TOKENS_COLOR, r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 2. Top Models (7d) */}
        <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <h2 className="text-base font-semibold text-white">
              Top Models (7d)
            </h2>
            <button
              type="button"
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              Count
            </button>
          </div>
          <div className="p-5 min-h-[240px]">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={TOP_MODELS_7D}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={0}
                  stroke="transparent"
                >
                  {TOP_MODELS_7D.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--landing-card)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8,
                  }}
                  formatter={(value: number | undefined) => [value ?? 0, ""]}
                />
                <Legend
                  layout="vertical"
                  align="right"
                  verticalAlign="middle"
                  formatter={(value) => (
                    <span className="text-white/90 text-sm">{value}</span>
                  )}
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ paddingLeft: 16 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Today's Hourly Usage */}
        <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-base font-semibold text-white">
              Today&apos;s Hourly Usage
            </h2>
          </div>
          <div className="p-5 min-h-[240px]">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={TODAY_HOURLY}
                margin={{ top: 8, right: 24, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.1)"
                />
                <XAxis
                  dataKey="hour"
                  tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 10 }}
                  axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
                  tickLine={{ stroke: "rgba(255,255,255,0.2)" }}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
                  axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
                  tickLine={{ stroke: "rgba(255,255,255,0.2)" }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
                  axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
                  tickLine={{ stroke: "rgba(255,255,255,0.2)" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--landing-card)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8,
                  }}
                />
                <Legend
                  formatter={(value) => (
                    <span className="text-white/90 text-sm">{value}</span>
                  )}
                  iconType="square"
                  iconSize={10}
                  wrapperStyle={{ paddingTop: 8 }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="requests"
                  name="Requests"
                  fill={REQUESTS_COLOR}
                  radius={[2, 2, 0, 0]}
                />
                <Bar
                  yAxisId="right"
                  dataKey="tokens"
                  name="Tokens"
                  fill={TOKENS_COLOR}
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
