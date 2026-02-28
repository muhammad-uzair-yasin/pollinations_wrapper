"use client";

import { Search, LayoutGrid, List } from "lucide-react";

export type ViewMode = "grid" | "list";

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  typeFilter: string;
  onTypeFilterChange: (value: string) => void;
  providerFilter: string;
  onProviderFilterChange: (value: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  totalCount: number;
  visibleCount: number;
}

export function SearchFilterBar({
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  providerFilter,
  onProviderFilterChange,
  viewMode,
  onViewModeChange,
  totalCount,
  visibleCount,
}: SearchFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[200px] max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input
          type="search"
          placeholder="Search models..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent-from/50"
        />
      </div>
      <select
        value={typeFilter}
        onChange={(e) => onTypeFilterChange(e.target.value)}
        className="px-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-accent-from/50 appearance-none cursor-pointer pr-8"
      >
        <option value="all">All Types</option>
      </select>
      <select
        value={providerFilter}
        onChange={(e) => onProviderFilterChange(e.target.value)}
        className="px-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-accent-from/50 appearance-none cursor-pointer pr-8"
      >
        <option value="all">All Providers</option>
      </select>
      <span className="text-sm text-white/60 whitespace-nowrap">
        {visibleCount} of {totalCount} models
      </span>
      <div className="flex rounded-lg border border-white/10 overflow-hidden">
        <button
          type="button"
          onClick={() => onViewModeChange("grid")}
          className={`p-2 ${viewMode === "grid" ? "bg-accent-from/20 text-white" : "bg-landing-surface text-white/50 hover:text-white"}`}
          aria-label="Grid view"
        >
          <LayoutGrid className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onViewModeChange("list")}
          className={`p-2 ${viewMode === "list" ? "bg-accent-from/20 text-white" : "bg-landing-surface text-white/50 hover:text-white"}`}
          aria-label="List view"
        >
          <List className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
