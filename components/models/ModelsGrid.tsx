"use client";

import type { Model } from "@/types/models";
import { ModelCard } from "./ModelCard";
import type { ViewMode } from "./SearchFilterBar";

interface ModelsGridProps {
  models: Model[];
  viewMode: ViewMode;
}

export function ModelsGrid({ models, viewMode }: ModelsGridProps) {
  if (models.length === 0) {
    return (
      <div className="py-16 text-center text-white/50">
        No models match your filters.
      </div>
    );
  }

  const isList = viewMode === "list";

  return (
    <div
      className={
        isList
          ? "flex flex-col gap-2"
          : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      }
    >
      {models.map((model) => (
        <ModelCard key={model.id} model={model} layout={viewMode} />
      ))}
    </div>
  );
}
