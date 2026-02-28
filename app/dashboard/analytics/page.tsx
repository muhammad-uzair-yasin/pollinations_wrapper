"use client";

import { Download } from "lucide-react";

function AnalyticsCard({
  title,
  onExportCsv,
  children,
}: {
  title: string;
  onExportCsv: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <h2 className="text-base font-semibold text-white">{title}</h2>
        <button
          type="button"
          onClick={onExportCsv}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>
      <div className="p-5 min-h-[280px]">{children}</div>
    </div>
  );
}

export default function AnalyticsPage() {
  const handleExportRequests = () => {};
  const handleExportTokens = () => {};
  const handleExportHourly = () => {};

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnalyticsCard title="Requests by Model" onExportCsv={handleExportRequests}>
          {/* Donut chart placeholder */}
          <div className="h-full flex items-center justify-center text-white/40 text-sm">
            Chart placeholder
          </div>
        </AnalyticsCard>
        <AnalyticsCard title="Tokens by Model" onExportCsv={handleExportTokens}>
          <div className="h-full flex items-center justify-center text-white/40 text-sm">
            Chart placeholder
          </div>
        </AnalyticsCard>
      </div>
      <AnalyticsCard
        title="Hourly Usage & Tokens (Today, Last 24h)"
        onExportCsv={handleExportHourly}
      >
        <div className="h-full flex items-center justify-center text-white/40 text-sm min-h-[280px]">
          Bar chart placeholder
        </div>
      </AnalyticsCard>
    </div>
  );
}
