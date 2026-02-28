"use client";

import { Zap } from "lucide-react";

const PLANS = [
  {
    name: "Small",
    price: "$10/mo.",
    summary: "12M tokens/day • 30 RPM • Access to premium models",
    tags: ["claude-haiku-4.5", "flux.2-flex", "flux.2-pro", "gemini-3-pro-preview", "+7"],
  },
  {
    name: "Basic",
    price: "$20/mo.",
    summary: "25M tokens/day • 65 RPM • Access to premium models",
    tags: [],
  },
  {
    name: "Plus",
    price: "$40/mo.",
    summary: "50M tokens/day • 65 RPM • Premium models + Claude Sonnet",
    tags: ["claude-sonnet-4", "claude-sonnet-4.5", "claude-sonnet-4.6"],
  },
  {
    name: "Max",
    price: "$80/mo.",
    summary: "100M tokens/day • 80 RPM • Premium models + Claude Opus",
    tags: ["claude-opus-4.5", "claude-opus-4.6"],
  },
];

export function PurchasePlanSection() {
  return (
    <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden">
      <div className="px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-white/80" />
          <h2 className="text-base font-semibold text-white">Purchase Plan</h2>
        </div>
        <p className="text-sm text-white/60 mt-0.5">Select Plan.</p>
      </div>
      <div className="p-4 space-y-3">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className="rounded-lg border border-white/10 bg-white/5 p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-medium text-white">{plan.name}</div>
                <div className="text-sm text-white/80 mt-0.5">{plan.price}</div>
                <div className="text-sm text-white/60 mt-1">{plan.summary}</div>
                {plan.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {plan.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-white/10 text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
