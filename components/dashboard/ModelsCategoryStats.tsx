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
    <div className="flex flex-wrap gap-3">
      {CATEGORY_COUNTS.map(({ id, label, count }) => {
        const Icon = CATEGORY_ICONS[id];
        const isActive = activeCategory === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setActiveCategory(id)}
            className={`flex flex-col items-center gap-1 min-w-[72px] py-4 px-4 rounded-xl border transition-colors ${
              isActive
                ? "bg-accent-from/20 border-accent-from/40 text-white"
                : "bg-landing-card border-white/10 text-white/80 hover:bg-landing-surface hover:text-white"
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-2xl font-semibold tabular-nums">
              {count}
            </span>
            <span className="text-xs font-medium uppercase tracking-wide">
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
