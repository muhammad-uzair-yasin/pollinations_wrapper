"use client";

import { OverviewCards } from "./overview/OverviewCards";

export function OverviewPage() {
  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-8">
      <OverviewCards />

      <section className="rounded-xl bg-landing-card/50 border border-white/10 p-4">
        <h2 className="text-base font-semibold text-white mb-2">7-Day Token Analytics</h2>
        <p className="text-sm text-white/50">Chart placeholder</p>
      </section>

      <section className="rounded-xl bg-landing-card/50 border border-white/10 p-4">
        <h2 className="text-base font-semibold text-white mb-2">Top Models (7d)</h2>
        <p className="text-sm text-white/50">Donut chart placeholder</p>
      </section>

      <section className="rounded-xl bg-landing-card/50 border border-white/10 p-4">
        <h2 className="text-base font-semibold text-white mb-2">Today&apos;s Hourly Usage</h2>
        <p className="text-sm text-white/50">Bar chart placeholder</p>
      </section>

      <section className="rounded-xl bg-landing-card/50 border border-white/10 p-4">
        <h2 className="text-base font-semibold text-white mb-2">7-Day Detail</h2>
        <p className="text-sm text-white/50">Table placeholder</p>
      </section>
    </div>
  );
}
