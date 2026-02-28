"use client";

import { Search } from "lucide-react";

interface ApiKeysToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  planFilter: string;
  onPlanFilterChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  onGenerateNewKey: () => void;
}

export function ApiKeysToolbar({
  searchQuery,
  onSearchChange,
  planFilter,
  onPlanFilterChange,
  sortBy,
  onSortByChange,
  onGenerateNewKey,
}: ApiKeysToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[200px] max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input
          type="search"
          placeholder="Search keys..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent-from/50"
        />
      </div>
      <select
        value={planFilter}
        onChange={(e) => onPlanFilterChange(e.target.value)}
        className="px-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-accent-from/50 appearance-none cursor-pointer pr-8"
      >
        <option value="all">All Plans</option>
        <option value="free">Free</option>
        <option value="pro">Pro</option>
      </select>
      <select
        value={sortBy}
        onChange={(e) => onSortByChange(e.target.value)}
        className="px-4 py-2.5 rounded-lg bg-landing-surface border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-accent-from/50 appearance-none cursor-pointer pr-8"
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
      </select>
      <button
        type="button"
        onClick={onGenerateNewKey}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-white bg-accent-from hover:opacity-90 transition-opacity font-medium"
      >
        + Generate New Key
      </button>
    </div>
  );
}
