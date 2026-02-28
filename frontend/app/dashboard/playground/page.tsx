"use client";

import { usePlaygroundStore } from "@/store/use-playground-store";
import { PlaygroundLayout } from "@/components/playground/PlaygroundLayout";
import { ChatHeader } from "@/components/playground/ChatHeader";
import { ChatMessageList } from "@/components/playground/ChatMessageList";
import { ChatInputBar } from "@/components/playground/ChatInputBar";
import { ImagesView } from "@/components/playground/ImagesView";
import { PlaygroundSettingsModal } from "@/components/playground/PlaygroundSettingsModal";
import { ImportApiKeyModal } from "@/components/playground/ImportApiKeyModal";

export default function DashboardPlaygroundPage() {
  const { mode } = usePlaygroundStore();

  const content =
    mode === "images" ? (
      <ImagesView />
    ) : (
      <div className="flex-1 flex flex-col min-h-0">
        <ChatHeader />
        <ChatMessageList />
        <ChatInputBar />
      </div>
    );

  return (
    <div className="flex flex-1 min-h-0 bg-landing-bg text-white">
      <PlaygroundLayout>{content}</PlaygroundLayout>
      <PlaygroundSettingsModal />
      <ImportApiKeyModal />
    </div>
  );
}
