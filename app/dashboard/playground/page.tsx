"use client";

import { PlaygroundPageContent } from "@/components/dashboard/PlaygroundPageContent";

export default function DashboardPlaygroundPage() {
  return (
    <div className="flex h-full min-h-0 bg-landing-bg text-white">
      <main className="flex-1 min-w-0 flex flex-col border-r border-white/10">
        <PlaygroundPageContent />
      </main>
      <aside className="w-0 shrink-0" aria-hidden />
    </div>
  );
}
