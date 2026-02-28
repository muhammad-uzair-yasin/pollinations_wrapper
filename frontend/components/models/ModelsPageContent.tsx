"use client";

import { useMemo, useState } from "react";
import type { ModelCategory } from "@/types/models";
import { MOCK_MODELS } from "@/lib/models-data";
import { CategoryCards } from "./CategoryCards";
import { SearchFilterBar, type ViewMode } from "./SearchFilterBar";
import { ModelsGrid } from "./ModelsGrid";

export function ModelsPageContent() {
  const [selectedCategory, setSelectedCategory] = useState<ModelCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [providerFilter, setProviderFilter] = useState("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const filteredModels = useMemo(() => {
    return MOCK_MODELS.filter((model) => {
      const matchCategory =
        selectedCategory === "all" || model.category === selectedCategory;
      const matchSearch =
        !searchQuery.trim() ||
        model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        model.provider.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalCount = MOCK_MODELS.length;

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <CategoryCards
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          providerFilter={providerFilter}
          onProviderFilterChange={setProviderFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          totalCount={totalCount}
          visibleCount={filteredModels.length}
        />
        <ModelsGrid models={filteredModels} viewMode={viewMode} />
      </div>
    </main>
  );
}
