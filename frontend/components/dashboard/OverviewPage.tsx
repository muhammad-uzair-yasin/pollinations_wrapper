"use client";

import { OverviewCards } from "./overview/OverviewCards";
import { OverviewCharts } from "./overview/OverviewCharts";
import { OverviewTable } from "./overview/OverviewTable";

export function OverviewPage() {
  return (
    <div className="p-4 md:p-6 space-y-8">
      <OverviewCards />
      <OverviewCharts />
      <OverviewTable />
    </div>
  );
}
