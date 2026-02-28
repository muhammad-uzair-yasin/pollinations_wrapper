"use client";

import { X, Eye, FileDown } from "lucide-react";
import { usePlaygroundStore } from "@/store/use-playground-store";

export function PlaygroundSettingsModal() {
  const { settingsOpen, setSettingsOpen } = usePlaygroundStore();

  if (!settingsOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl bg-landing-card border border-white/10 shadow-xl">
        <div className="sticky top-0 flex items-center justify-between px-4 py-3 border-b border-white/10 bg-landing-card z-10">
          <h2 id="settings-title" className="text-lg font-semibold text-white">
            Settings
          </h2>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form
          className="p-4 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSettingsOpen(false);
          }}
        >
          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">
              API Key
            </label>
            <div className="flex gap-2">
              <input
                type="password"
                placeholder="Enter your API key"
                className="flex-1 px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white placeholder:text-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
              />
              <button
                type="button"
                className="p-2 text-white/70 hover:text-white rounded-lg bg-landing-surface border border-white/10"
                aria-label="Toggle visibility"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="p-2 text-white/70 hover:text-white rounded-lg bg-landing-surface border border-white/10"
                aria-label="Import"
              >
                <FileDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">
              Endpoint URL
            </label>
            <input
              type="url"
              defaultValue="https://api.navy"
              className="w-full px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-medium text-white/90">
                Model filter
              </label>
              <input
                type="checkbox"
                className="rounded border-white/20 text-accent-from focus:ring-accent-from/50"
              />
            </div>
            <p className="text-xs text-white/50">
              Filter models by their designated endpoint
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">
              System Prompt
            </label>
            <textarea
              rows={3}
              defaultValue="You are a helpful assistant..."
              className="w-full px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50 resize-y"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">
              Max Tokens (-1 uses model default)
            </label>
            <input
              type="number"
              defaultValue={4096}
              className="w-full px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">
              Temperature: 1
            </label>
            <input
              type="range"
              min={0}
              max={2}
              step={0.1}
              defaultValue={1}
              className="w-full h-2 rounded-lg appearance-none bg-landing-surface accent-accent-from"
            />
            <p className="text-xs text-white/50 mt-0.5">
              0 = deterministic, 2 = very creative
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">
              Top P: 1
            </label>
            <input
              type="range"
              min={0}
              max={1}
              step={0.1}
              defaultValue={1}
              className="w-full h-2 rounded-lg appearance-none bg-landing-surface accent-accent-from"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">
              Reasoning Effort
            </label>
            <select className="w-full px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50">
              <option>Default</option>
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-medium text-white/90">
                Code syntax highlighting
              </label>
              <input
                type="checkbox"
                defaultChecked
                className="rounded border-white/20 text-accent-from focus:ring-accent-from/50"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-medium text-white/90">
                Use /v1/responses API
              </label>
              <input
                type="checkbox"
                className="rounded border-white/20 text-accent-from focus:ring-accent-from/50"
              />
            </div>
            <p className="text-xs text-white/50">
              Uses the newer Responses API instead of Chat Completions
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-1">
              Custom Parameters (JSON)
            </label>
            <textarea
              rows={4}
              defaultValue={JSON.stringify(
                {
                  frequency_penalty: 0.5,
                  presence_penalty: 0.3,
                },
                null,
                2
              )}
              className="w-full px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50 resize-y"
            />
            <p className="text-xs text-white/50 mt-0.5">
              Merged into chat completions requests only (e.g.
              frequency_penalty, presence_penalty, seed). Does not apply to
              image generation.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="px-4 py-2 rounded-lg text-white/90 border border-white/20 hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-white bg-accent-from hover:opacity-90 transition-opacity"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
