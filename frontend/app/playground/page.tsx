"use client";

import { usePlaygroundStore } from "@/store/use-playground-store";
import { ChatHeader } from "@/components/playground/ChatHeader";
import { ChatMessageList } from "@/components/playground/ChatMessageList";
import { ChatInputBar } from "@/components/playground/ChatInputBar";
import { ImagesView } from "@/components/playground/ImagesView";

export default function PlaygroundPage() {
  const { mode } = usePlaygroundStore();

  if (mode === "images") {
    return <ImagesView />;
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <ChatHeader />
      <ChatMessageList />
      <ChatInputBar />
    </div>
  );
}
