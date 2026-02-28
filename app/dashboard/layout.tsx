import { DashboardLayout as DashboardShell } from "@/components/dashboard/DashboardLayout";

// Dashboard shell: sidebar + header + main; CommandPalette (⌘K) and nav from DashboardLayout.
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-landing-bg text-white flex flex-col">
      <DashboardShell>{children}</DashboardShell>
    </div>
  );
}
