"use client";

import { useDashboardStore, getDashboardNavTitle } from "@/store/use-dashboard-store";
import { DashboardSidebar } from "./DashboardSidebar";
import { CommandPalette } from "./CommandPalette";

export function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const activeNavId = useDashboardStore((s) => s.activeNavId);
  const pageTitle = getDashboardNavTitle(activeNavId);

  return (
    <div className="flex flex-1 min-h-0">
      <DashboardSidebar />
      <div className="flex-1 min-h-0 flex flex-col">
        <header className="shrink-0 flex items-center gap-4 px-6 py-3 bg-landing-bg border-b border-white/10 text-white">
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-semibold truncate">{pageTitle}</h1>
          </div>
          <div className="flex-1 max-w-md flex items-center gap-2 rounded-lg bg-landing-surface border border-white/10 px-3 py-2 text-white/60 text-sm">
            <span aria-hidden>Q</span>
            <span>Search models, docs and actions...</span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm text-white/70">Free</span>
            <div className="w-8 h-8 rounded-full bg-white/10" aria-hidden />
            <button type="button" className="text-sm text-white/70 hover:text-white">
              → Logout
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto min-h-0 flex flex-col">
          {children}
        </main>
      </div>
      <CommandPalette />
    </div>
  );
}
