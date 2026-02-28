"use client";

import { BillingSummaryCards } from "@/components/dashboard/billing/BillingSummaryCards";
import { ComparePlansSection } from "@/components/dashboard/billing/ComparePlansSection";
import { PurchasePlanSection } from "@/components/dashboard/billing/PurchasePlanSection";
import { YourInvoicesSection } from "@/components/dashboard/billing/YourInvoicesSection";

export default function BillingPage() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <h1 className="text-xl font-semibold mb-4">Billing</h1>
      <BillingSummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PurchasePlanSection />
        <YourInvoicesSection />
      </div>
      <ComparePlansSection />
    </div>
  );
}
