"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Download } from "lucide-react";
import { HOURLY_USAGE, exportHourlyUsageCsv } from "./mockData";

const REQUESTS_COLOR = "#2DD4BF";
const TOKENS_COLOR = "#E879A0";

export function HourlyUsageCard() {
  const handleExport = () => exportHourlyUsageCsv(HOURLY_USAGE);

  return (
    <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <h2 className="text-base font-semibold text-white">
          Hourly Usage & Tokens (Today, Last 24h)
        </h2>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>
      <div className="p-5 min-h-[280px]">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart
            data={HOURLY_USAGE}
            margin={{ top: 8, right: 24, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="hour"
              tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
              axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
              tickLine={{ stroke: "rgba(255,255,255,0.2)" }}
            />
            <YAxis
              yAxisId="left"
              orientation="left"
              tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
              axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
              tickLine={{ stroke: "rgba(255,255,255,0.2)" }}
              domain={[0, 1]}
              ticks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
              axisLine={{ stroke: "rgba(255,255,255,0.2)" }}
              tickLine={{ stroke: "rgba(255,255,255,0.2)" }}
              domain={[0, 70]}
              ticks={[0, 10, 20, 30, 40, 50, 60, 70]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--landing-card)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 8,
              }}
              labelStyle={{ color: "rgba(255,255,255,0.9)" }}
              formatter={(value: number | undefined) => [value ?? 0, ""]}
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
  );
}
