"use client";

import {
  Box,
  MessageSquare,
  Image,
  Mic,
  Music,
  Shield,
  Ruler,
  type LucideIcon,
} from "lucide-react";
import type { ModelCategory } from "@/types/models";
import { CATEGORY_COUNTS } from "@/lib/models-data";

const CATEGORY_ICONS: Record<ModelCategory, LucideIcon> = {
  all: Box,
  chat: MessageSquare,
  image: Image,
  speech: Mic,
  audio: Music,
  moderation: Shield,
  embedding: Ruler,
};

interface CategoryCardsProps {
  selected: ModelCategory;
  onSelect: (category: ModelCategory) => void;
}

export function CategoryCards({ selected, onSelect }: CategoryCardsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {CATEGORY_COUNTS.map(({ id, label, count }) => {
        const Icon = CATEGORY_ICONS[id];
        const isSelected = selected === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className={`flex flex-col items-center gap-1 min-w-[72px] py-4 px-4 rounded-xl border transition-colors ${
              isSelected
                ? "bg-accent-from/20 border-accent-from/40 text-white"
                : "bg-landing-card border-white/10 text-white/80 hover:bg-landing-surface hover:text-white"
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-2xl font-semibold tabular-nums">{count}</span>
            <span className="text-xs font-medium uppercase tracking-wide">
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
