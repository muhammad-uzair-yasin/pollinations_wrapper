"use client";

import { MessageSquare, Image, Box, ChevronDown } from "lucide-react";
import type { Model, ModelCategory } from "@/types/models";

const CATEGORY_ICONS: Record<ModelCategory, typeof Box> = {
  all: Box,
  chat: MessageSquare,
  image: Image,
  speech: Box,
  audio: Box,
  moderation: Box,
  embedding: Box,
};

const TIER_STYLES: Record<string, string> = {
  Free: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Plus: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Premium: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Max: "bg-rose-500/20 text-rose-400 border-rose-500/30",
};

const CAPABILITY_STYLES: Record<string, string> = {
  chat: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  image: "bg-pink-500/20 text-pink-300 border-pink-500/30",
};

interface ModelCardProps {
  model: Model;
  layout?: "grid" | "list";
}

export function ModelCard({ model, layout = "grid" }: ModelCardProps) {
  const Icon = CATEGORY_ICONS[model.category];
  const tierStyle = TIER_STYLES[model.tier] ?? "";
  const isList = layout === "list";

  if (isList) {
    return (
      <article className="rounded-xl border border-white/10 bg-landing-card hover:bg-landing-surface transition-colors flex flex-row items-center gap-4 py-3 px-4">
        <Icon className="w-5 h-5 text-amber-500/90 shrink-0" />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-white truncate">{model.name}</h3>
          <p className="text-sm text-white/50 truncate">{model.provider}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {model.capabilityTags.map((tag) => (
            <span
              key={tag}
              className={`text-xs px-2 py-0.5 rounded border ${CAPABILITY_STYLES[tag] ?? "bg-white/10 text-white/70"}`}
            >
              {tag}
            </span>
          ))}
          <span className={`text-xs px-2 py-0.5 rounded border ${tierStyle}`}>
            {model.tier}
          </span>
        </div>
        <span className="text-xs text-white/50 tabular-nums shrink-0">
          +{model.versionOrCount}
        </span>
        <button
          type="button"
          className="p-1 rounded text-white/40 hover:text-white hover:bg-white/10 shrink-0"
          aria-label="More options"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </article>
    );
  }

  return (
    <article className="rounded-xl border border-white/10 bg-landing-card hover:bg-landing-surface transition-colors flex flex-col p-4 gap-2">
      <div className="flex items-start justify-between gap-2">
        <Icon className="w-5 h-5 text-amber-500/90 shrink-0" />
        <div className="flex items-center gap-1">
          <span className="text-xs text-white/50 tabular-nums">
            +{model.versionOrCount}
          </span>
          <button
            type="button"
            className="p-1 rounded text-white/40 hover:text-white hover:bg-white/10"
            aria-label="More options"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
      <h3 className="font-semibold text-white truncate">{model.name}</h3>
      <p className="text-sm text-white/50 truncate">{model.provider}</p>
      <div className="flex flex-wrap items-center gap-1.5">
        {model.capabilityTags.map((tag) => (
          <span
            key={tag}
            className={`text-xs px-2 py-0.5 rounded border ${CAPABILITY_STYLES[tag] ?? "bg-white/10 text-white/70"}`}
          >
            {tag}
          </span>
        ))}
        <span className={`text-xs px-2 py-0.5 rounded border ${tierStyle}`}>
          {model.tier}
        </span>
      </div>
    </article>
  );
}
