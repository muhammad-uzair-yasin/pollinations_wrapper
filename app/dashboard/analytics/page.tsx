"use client";

import { RequestsByModelCard } from "@/components/dashboard/analytics/RequestsByModelCard";
import { TokensByModelCard } from "@/components/dashboard/analytics/TokensByModelCard";
import { HourlyUsageCard } from "@/components/dashboard/analytics/HourlyUsageCard";

export default function AnalyticsPage() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <h1 className="text-xl font-semibold mb-4">Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RequestsByModelCard />
        <TokensByModelCard />
      </div>
      <HourlyUsageCard />
    </div>
  );
}
