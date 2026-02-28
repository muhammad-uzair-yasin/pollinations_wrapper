"use client";

import { BillingSummaryCards } from "@/components/dashboard/billing/BillingSummaryCards";

export default function BillingPage() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <h1 className="text-xl font-semibold mb-4">Billing</h1>
      <BillingSummaryCards />
    </div>
  );
}
