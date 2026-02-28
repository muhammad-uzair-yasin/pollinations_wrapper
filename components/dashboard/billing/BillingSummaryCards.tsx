"use client";

import { Crown, Clock, DollarSign, Wallet } from "lucide-react";

const SUMMARY_CARDS = [
  {
    icon: Crown,
    label: "Current Plan",
    value: "Free",
    subtext: "No expiration",
  },
  {
    icon: Clock,
    label: "Time Remaining",
    value: "∞",
    subtext: "Free plan — no expiry",
  },
  {
    icon: DollarSign,
    label: "Invoices",
    value: "0",
    subtext: (
      <>
        <span className="text-emerald-400">0 paid</span>{" "}
        <span className="text-amber-400">0 pending</span>
      </>
    ),
  },
  {
    icon: Wallet,
    label: "Total Spent",
    value: "$0.00",
    subtext: "Lifetime value",
  },
];

export function BillingSummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {SUMMARY_CARDS.map(({ icon: Icon, label, value, subtext }) => (
        <div
          key={label}
          className="rounded-xl bg-landing-card border border-white/10 p-4"
        >
          <div className="flex items-center gap-2 text-white/70 mb-1">
            <Icon className="w-4 h-4" />
            <span className="text-sm">{label}</span>
          </div>
          <div className="text-xl font-semibold text-white">{value}</div>
          <div className="text-sm text-white/60 mt-0.5">{subtext}</div>
        </div>
      ))}
    </div>
  );
}
