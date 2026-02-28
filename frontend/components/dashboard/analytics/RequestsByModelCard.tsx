"use client";

import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";
import { Download } from "lucide-react";
import {
  REQUESTS_BY_MODEL,
  exportRequestsByModelCsv,
  type ModelCount,
} from "./mockData";

const COLORS = ["#8B9FFF", "#5C3D99"];

export function RequestsByModelCard() {
  const handleExport = () => exportRequestsByModelCsv(REQUESTS_BY_MODEL);

  return (
    <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <h2 className="text-base font-semibold text-white">
          Requests by Model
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
          <PieChart>
            <Pie
              data={REQUESTS_BY_MODEL}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={0}
              stroke="transparent"
            >
              {REQUESTS_BY_MODEL.map((_: ModelCount, index: number) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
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
  );
}
