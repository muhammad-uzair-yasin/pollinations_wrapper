"use client";

import { Cog, ChevronRight } from "lucide-react";

interface DashboardModelCard {
  id: string;
  name: string;
  provider: string;
  type: string;
  tier: "Free" | "Premium";
}

const MOCK_MODELS: DashboardModelCard[] = [
  { id: "1", name: "cogvideox-flash", provider: "zai", type: "Image", tier: "Free" },
  { id: "2", name: "dall-e-2", provider: "openai", type: "Image", tier: "Free" },
  { id: "3", name: "flux", provider: "blackforest-ai", type: "Image", tier: "Free" },
  { id: "4", name: "gpt-image-1.5", provider: "openai", type: "Image", tier: "Premium" },
  { id: "5", name: "grok-imagine", provider: "xai", type: "Image", tier: "Premium" },
  { id: "6", name: "imagen-3", provider: "google", type: "Image", tier: "Premium" },
  { id: "7", name: "ideogram-v2", provider: "ideogram", type: "Image", tier: "Free" },
  { id: "8", name: "stable-diffusion-xl", provider: "stability", type: "Image", tier: "Free" },
  { id: "9", name: "midjourney-v6", provider: "midjourney", type: "Image", tier: "Premium" },
];

function ModelCard({ model }: { model: DashboardModelCard }) {
  return (
    <article className="rounded-xl border border-white/10 bg-landing-card hover:bg-landing-surface transition-colors flex flex-col p-4 gap-2 min-h-[140px]">
      <div className="flex items-start justify-between gap-1">
        <div className="w-9 h-9 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
          <Cog className="w-4 h-4 text-amber-400" />
        </div>
        <button
          type="button"
          className="p-1 rounded text-white/40 hover:text-white hover:bg-white/10 shrink-0"
          aria-label="Open model"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <h3 className="font-semibold text-sm text-white truncate">{model.name}</h3>
      <p className="text-xs text-white/50 truncate">{model.provider}</p>
      <div className="flex flex-wrap items-center gap-1.5 mt-auto">
        <span className="text-xs px-2 py-0.5 rounded border bg-pink-500/20 text-pink-300 border-pink-500/30">
          {model.type}
        </span>
        <span
          className={`text-xs px-2 py-0.5 rounded border ${
            model.tier === "Free"
              ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
              : "bg-amber-500/20 text-amber-400 border-amber-500/30"
          }`}
        >
          {model.tier}
        </span>
      </div>
    </article>
  );
}

export function ModelsGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {MOCK_MODELS.map((model) => (
        <ModelCard key={model.id} model={model} />
      ))}
    </div>
  );
}
