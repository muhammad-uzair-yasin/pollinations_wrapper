"use client";

import { ComparePlanCard } from "./ComparePlanCard";
import { COMPARE_PLANS } from "./comparePlansMockData";

export function ComparePlansSection() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-white">Compare Plans</h2>
        <p className="text-sm text-white/60 mt-1">
          Click a plan to see included models. Understand what you get before paying.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COMPARE_PLANS.map((plan) => (
          <ComparePlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  );
}
