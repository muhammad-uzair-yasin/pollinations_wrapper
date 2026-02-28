import { DocsHeader } from "@/components/docs/DocsHeader";
import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { ActiveSectionProvider } from "@/components/docs/ActiveSectionContext";
import { ScrollSpy } from "@/components/docs/ScrollSpy";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen flex flex-col bg-landing-bg text-white">
      <DocsHeader />
      <ActiveSectionProvider>
        <ScrollSpy />
        <div className="flex flex-1 min-h-0 overflow-hidden">
          <DocsSidebar />
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto px-6">{children}</div>
          </main>
        </div>
      </ActiveSectionProvider>
    </div>
  );
}
