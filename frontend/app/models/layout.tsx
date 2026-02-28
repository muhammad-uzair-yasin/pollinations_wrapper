import { DocsHeader } from "@/components/docs/DocsHeader";

export default function ModelsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-landing-bg text-white flex flex-col">
      <DocsHeader />
      {children}
    </div>
  );
}
