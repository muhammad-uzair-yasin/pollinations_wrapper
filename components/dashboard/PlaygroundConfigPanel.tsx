"use client";

import { useState } from "react";
import { usePlaygroundStore } from "@/store/use-playground-store";

const MODEL_OPTIONS = [
  "gpt-5.3-codex",
  "gpt-4o",
  "gpt-4o-mini",
  "claude-3-5-sonnet",
];

export function PlaygroundConfigPanel() {
  const { selectedModel, setSelectedModel } = usePlaygroundStore();
  const [apiKey, setApiKey] = useState<string>("default");
  const [systemPrompt, setSystemPrompt] = useState("");
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(2048);
  const [topP, setTopP] = useState(1);
  const [jsonMode, setJsonMode] = useState(false);
  const [stream, setStream] = useState(true);

  return (
    <aside
      className="w-[320px] shrink-0 overflow-y-auto border-l border-white/10 bg-landing-bg flex flex-col"
      aria-label="Playground configuration"
    >
      <div className="p-4 space-y-6">
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-3">
            CONFIGURATION
          </h2>
          <div className="space-y-3">
            <div>
              <label
                htmlFor="config-api-key"
                className="block text-sm font-medium text-white/80 mb-1"
              >
                API Key
              </label>
              <select
                id="config-api-key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
              >
                <option value="default">Default</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="config-model"
                className="block text-sm font-medium text-white/80 mb-1"
              >
                Model
              </label>
              <select
                id="config-model"
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-from/50"
              >
                {MODEL_OPTIONS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="config-system-prompt"
                className="block text-sm font-medium text-white/80 mb-1"
              >
                System Prompt
              </label>
              <textarea
                id="config-system-prompt"
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                placeholder="Optional system message..."
                rows={4}
                className="w-full px-3 py-2 rounded-lg bg-landing-surface border border-white/10 text-white placeholder:text-white/40 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-accent-from/50"
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-3">
            PARAMETERS
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <label
                  htmlFor="param-temperature"
                  className="font-medium text-white/80"
                >
                  Temperature
                </label>
                <span className="text-white/60">{temperature}</span>
              </div>
              <input
                id="param-temperature"
                type="range"
                min={0}
                max={2}
                step={0.1}
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-landing-surface accent-accent-from"
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <label
                  htmlFor="param-max-tokens"
                  className="font-medium text-white/80"
                >
                  Max Tokens
                </label>
                <span className="text-white/60">{maxTokens}</span>
              </div>
              <input
                id="param-max-tokens"
                type="range"
                min={1}
                max={4096}
                step={1}
                value={maxTokens}
                onChange={(e) => setMaxTokens(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-landing-surface accent-accent-from"
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <label
                  htmlFor="param-top-p"
                  className="font-medium text-white/80"
                >
                  Top P
                </label>
                <span className="text-white/60">{topP}</span>
              </div>
              <input
                id="param-top-p"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={topP}
                onChange={(e) => setTopP(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-landing-surface accent-accent-from"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                id="param-json-mode"
                type="checkbox"
                checked={jsonMode}
                onChange={(e) => setJsonMode(e.target.checked)}
                className="rounded border-white/20 text-accent-from focus:ring-accent-from/50"
              />
              <label
                htmlFor="param-json-mode"
                className="text-sm font-medium text-white/80 cursor-pointer"
              >
                JSON Mode
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="param-stream"
                type="checkbox"
                checked={stream}
                onChange={(e) => setStream(e.target.checked)}
                className="rounded border-white/20 text-accent-from focus:ring-accent-from/50"
              />
              <label
                htmlFor="param-stream"
                className="text-sm font-medium text-white/80 cursor-pointer"
              >
                Stream
              </label>
            </div>
          </div>
        </section>
      </div>
    </aside>
  );
}
