import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--landing-bg)] text-white">
      <DashboardLayout>{children}</DashboardLayout>
    </div>
  );
}
