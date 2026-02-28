"use client";

import { Banknote, RefreshCw } from "lucide-react";

export function YourInvoicesSection() {
  return (
    <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Banknote className="w-5 h-5 text-white/80" />
          <h2 className="text-base font-semibold text-white">Your Invoices</h2>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>
      <div className="p-8 flex flex-col items-center justify-center min-h-[200px] text-center">
        <Banknote className="w-16 h-16 text-white/20 mb-4" />
        <p className="text-base font-medium text-white/90">No invoices yet</p>
        <p className="text-sm text-white/60 mt-1">
          Generate an invoice to purchase a plan.
        </p>
      </div>
    </div>
  );
}
