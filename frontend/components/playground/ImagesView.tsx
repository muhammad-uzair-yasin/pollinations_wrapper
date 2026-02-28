"use client";

import { Menu, Paperclip, Sparkles } from "lucide-react";
import { usePlaygroundStore } from "@/store/use-playground-store";

export function ImagesView() {
  const { collections, currentCollectionId } = usePlaygroundStore();
  const current = collections.find((c) => c.id === currentCollectionId);
  const title = current?.title ?? "Collection 1";

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <header className="shrink-0 flex items-center gap-4 px-4 py-3 border-b border-white/10 bg-landing-bg">
        <button
          type="button"
          className="p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          aria-label="Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="flex-1 truncate text-base font-semibold text-white">
          {title}
        </h1>
      </header>
      <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-4">
        <div
          className="w-20 h-20 rounded-lg bg-white/5 flex items-center justify-center text-white/30"
          aria-hidden
        >
          <svg
            className="w-12 h-12"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <p className="text-lg font-medium text-white">No images yet</p>
        <p className="text-sm text-white/60">
          Generate your first image using the prompt below
        </p>
      </div>
      <div className="shrink-0 flex flex-col gap-2 p-4 border-t border-white/10 bg-landing-bg">
        <div className="flex flex-wrap items-center gap-2">
          <select
            className="px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            aria-label="Model"
          >
            <option>gpt-image-1.5</option>
          </select>
          <select
            className="px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            aria-label="Size"
          >
            <option>1024x1024</option>
          </select>
          <select
            className="px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            aria-label="Style"
          >
            <option>Medium</option>
          </select>
          <select
            className="px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            aria-label="Background"
          >
            <option>Opaque</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors shrink-0"
            aria-label="Attach"
          >
            <Paperclip className="w-4 h-4" />
          </button>
          <input
            type="text"
            placeholder="Describe the image you want to create..."
            className="flex-1 px-4 py-3 rounded-lg bg-landing-surface border border-white/10 text-white placeholder:text-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            aria-label="Image prompt"
          />
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-3 rounded-lg text-white bg-accent-from hover:opacity-90 transition-opacity shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            Generate
          </button>
        </div>
      </div>
    </div>
  );
}
