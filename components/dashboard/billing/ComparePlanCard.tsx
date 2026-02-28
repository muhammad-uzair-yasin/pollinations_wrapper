"use client";

import { Check, MessageCircle, Image, Settings, ChevronDown } from "lucide-react";
import type { ComparePlanItem } from "./comparePlansMockData";

interface ComparePlanCardProps {
  plan: ComparePlanItem;
}

export function ComparePlanCard({ plan }: ComparePlanCardProps) {
  const showNewTier = plan.newAtTierModels.length > 0 || (plan.newAtTierMoreCount ?? 0) > 0;
  const newModelsCount =
    plan.newAtTierModels.length + (plan.newAtTierMoreCount ?? 0);

  return (
    <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden flex flex-col">
      <div className="p-5 border-b border-white/10">
        <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
        <p className="text-white/80 mt-1">
          ${plan.priceMonthly} per month
        </p>
        <p className="text-sm text-white/60 mt-1">
          {plan.tokensPerDay.replace(" per day", "")}/day • {plan.rpm} RPM • {plan.accessSummary}
        </p>
      </div>
      <div className="p-5 flex-1 space-y-4">
        <ul className="space-y-2">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-white/80">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 text-sm text-white/70">
          <span className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4" />
            {plan.chatModels} chat
          </span>
          <span className="flex items-center gap-1">
            <Image className="w-4 h-4" />
            {plan.imageModels} image
          </span>
          <span className="flex items-center gap-1">
            <Settings className="w-4 h-4" />
            {plan.otherModels} other
          </span>
          <span className="font-medium text-white/90">{plan.totalModels} total</span>
        </div>
        {showNewTier && (
          <div className="rounded-lg bg-white/10 border border-white/10 p-3">
            <p className="text-xs font-medium text-white/70 uppercase tracking-wide mb-2">
              NEW AT THIS TIER
            </p>
            <div className="flex flex-wrap gap-1.5">
              {plan.newAtTierModels.map((model) => (
                <span
                  key={model}
                  className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-white/10 text-white/80"
                >
                  {model}
                </span>
              ))}
              {(plan.newAtTierMoreCount ?? 0) > 0 && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-white/10 text-white/80">
                  +{plan.newAtTierMoreCount} more
                </span>
              )}
            </div>
            {newModelsCount > 0 && (
              <button
                type="button"
                className="flex items-center gap-1 mt-2 text-xs text-white/60 hover:text-white/80"
              >
                Show {newModelsCount} new models at this tier
                <ChevronDown className="w-3 h-3" />
              </button>
            )}
          </div>
        )}
        {plan.inheritedFrom && (
          <p className="flex items-center gap-2 text-sm text-emerald-400/90">
            <Check className="w-4 h-4 shrink-0" />
            Everything from {plan.inheritedFrom} & below
          </p>
        )}
        <div className="pt-2 border-t border-white/10 space-y-1 text-sm">
          <p className="text-white/70">
            Monthly ${plan.priceMonthly} · Quarterly ${plan.priceQuarterly} · Yearly ${plan.priceYearly}
          </p>
        </div>
      </div>
    </div>
  );
}
