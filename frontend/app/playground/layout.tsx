import { DocsHeader } from "@/components/docs/DocsHeader";
import { PlaygroundLayout } from "@/components/playground/PlaygroundLayout";
import { PlaygroundSettingsModal } from "@/components/playground/PlaygroundSettingsModal";
import { ImportApiKeyModal } from "@/components/playground/ImportApiKeyModal";

export default function PlaygroundRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-landing-bg text-white flex flex-col">
      <DocsHeader />
      <PlaygroundLayout>{children}</PlaygroundLayout>
      <PlaygroundSettingsModal />
      <ImportApiKeyModal />
    </div>
  );
}
