"use client";

import { useState } from "react";
import {
  Box,
  MessageSquare,
  Image,
  Mic,
  Headphones,
  Shield,
  Gem,
} from "lucide-react";
import { CATEGORY_COUNTS } from "@/lib/models-data";
import type { ModelCategory } from "@/types/models";

const CATEGORY_ICONS: Record<
  ModelCategory,
  React.ComponentType<{ className?: string }>
> = {
  all: Box,
  chat: MessageSquare,
  image: Image,
  speech: Mic,
  audio: Headphones,
  moderation: Shield,
  embedding: Gem,
};

export function ModelsCategoryStats() {
  const [activeCategory, setActiveCategory] =
    useState<ModelCategory>("image");

  return (
    <div className="w-full grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
      {CATEGORY_COUNTS.map(({ id, label, count }) => {
        const Icon = CATEGORY_ICONS[id];
        const isActive = activeCategory === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setActiveCategory(id)}
            className={`flex flex-col items-center justify-center gap-2 min-w-0 py-6 px-4 rounded-xl border transition-colors ${
              isActive
                ? "bg-accent-from/20 border-accent-from/40 text-white"
                : "bg-landing-card border-white/10 text-white/80 hover:bg-landing-surface hover:text-white"
            }`}
          >
            <Icon className="w-8 h-8 shrink-0" />
            <span className="text-3xl font-semibold tabular-nums truncate max-w-full">
              {count}
            </span>
            <span className="text-sm font-medium uppercase tracking-wide truncate max-w-full">
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
