"use client";

import { PlaygroundPageContent } from "@/components/dashboard/PlaygroundPageContent";
import { PlaygroundConfigPanel } from "@/components/dashboard/PlaygroundConfigPanel";

export default function DashboardPlaygroundPage() {
  return (
    <div className="flex h-full min-h-0 bg-landing-bg text-white">
      <main className="flex-1 min-w-0 flex flex-col border-r border-white/10 min-h-0">
        <PlaygroundPageContent />
      </main>
      <PlaygroundConfigPanel />
    </div>
  );
}
