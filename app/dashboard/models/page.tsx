"use client";

import { Search, LayoutGrid, List } from "lucide-react";
import { useState } from "react";
import { ModelsCategoryStats } from "@/components/dashboard/ModelsCategoryStats";
import { ModelsGrid } from "@/components/dashboard/ModelsGrid";

export default function DashboardModelsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("Image");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="min-h-screen bg-landing-bg text-white flex flex-col">
      {/* Header row: title, global search, user profile */}
      <header className="shrink-0 flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-landing-bg">
        <h1 className="text-xl font-semibold">Models</h1>
        <div className="flex items-center gap-4 flex-1 min-w-0 max-w-2xl">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="search"
              placeholder="Search models, docs and actions..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-sm text-white/80">Free</span>
            <div className="w-8 h-8 rounded-full bg-landing-surface border border-white/10 flex items-center justify-center text-xs font-medium">
              U
            </div>
            <button
              type="button"
              className="text-sm text-white/60 hover:text-white"
            >
              → Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 flex flex-col gap-6">
        {/* Category stats row */}
        <ModelsCategoryStats />

        {/* Model list controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="search"
              placeholder="Search models..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-accent-from/50 appearance-none cursor-pointer pr-8"
          >
            <option value="Image">Image</option>
            <option value="All">All Types</option>
          </select>
          <select
            className="px-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-accent-from/50 appearance-none cursor-pointer pr-8"
            defaultValue="all"
          >
            <option value="all">All Providers</option>
          </select>
          <span className="text-sm text-white/60 whitespace-nowrap">
            23 of 182 models
          </span>
          <div className="flex rounded-lg border border-white/10 overflow-hidden">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-2 ${viewMode === "grid" ? "bg-accent-from/20 text-white" : "bg-landing-surface text-white/50 hover:text-white"}`}
              aria-label="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`p-2 ${viewMode === "list" ? "bg-accent-from/20 text-white" : "bg-landing-surface text-white/50 hover:text-white"}`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Models grid */}
        <ModelsGrid />
      </main>
    </div>
  );
}
