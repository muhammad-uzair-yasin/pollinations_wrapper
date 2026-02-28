"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { ApiKeysToolbar } from "./ApiKeysToolbar";
import { ApiKeysTable, type ApiKeyRow } from "./ApiKeysTable";

const MOCK_KEYS: ApiKeyRow[] = [
  {
    id: "1",
    isDefault: true,
    maskedKey: "sk-...3E7H",
    plan: "Free",
    tokensToday: 70,
    requestsToday: 1,
    lastUsed: "18 minutes ago",
    expires: "—",
  },
];

export function KeysPageContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);
  const totalKeys = MOCK_KEYS.length;
  const perPage = 10;
  const totalPages = Math.max(1, Math.ceil(totalKeys / perPage));
  const start = (page - 1) * perPage + 1;
  const end = Math.min(page * perPage, totalKeys);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-white">Your API Keys</h1>

      <ApiKeysToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        planFilter={planFilter}
        onPlanFilterChange={setPlanFilter}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        onGenerateNewKey={() => {}}
      />

      <div className="rounded-lg bg-landing-surface border border-white/10 p-3 flex items-center gap-2 text-sm text-white/80">
        <Info className="w-4 h-4 shrink-0 text-accent-from" />
        <span>
          Click the star to set Default Key (used by Playground)
        </span>
      </div>

      <ApiKeysTable keys={MOCK_KEYS} />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-white/60">
          {totalKeys} key(s) • Showing {start}-{end} • Page {page}/{totalPages}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1.5 rounded-lg bg-landing-surface border border-white/10 text-white/80 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            Prev
          </button>
          <span className="px-3 py-1.5 text-sm text-white/80">
            Page {page}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-3 py-1.5 rounded-lg bg-landing-surface border border-white/10 text-white/80 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
