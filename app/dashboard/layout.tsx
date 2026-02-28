import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";

// Dashboard shell: sidebar (Overview, API Keys, Playground, Models, Analytics, Billing, Docs) + main content.
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-landing-bg text-white flex">
      <DashboardSidebar />
      <main className="flex-1 min-w-0 flex flex-col">{children}</main>
    </div>
  );
}
