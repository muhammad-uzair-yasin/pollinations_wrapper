"use client";

import { Menu, Upload, Download, Trash2, Pencil } from "lucide-react";
import { usePlaygroundStore } from "@/store/use-playground-store";

export function ChatHeader() {
  const { chats, currentChatId } = usePlaygroundStore();
  const currentChat = chats.find((c) => c.id === currentChatId);
  const title = currentChat?.title ?? "New Chat";

  return (
    <header className="shrink-0 flex items-center gap-4 px-4 py-3 border-b border-white/10 bg-landing-bg">
      <button
        type="button"
        className="p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
        aria-label="Toggle menu"
      >
        <Menu className="w-5 h-5" />
      </button>
      <h1 className="flex-1 truncate text-base font-semibold text-white">
        {title}
      </h1>
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          aria-label="Upload"
        >
          <Upload className="w-4 h-4" />
        </button>
        <button
          type="button"
          className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          aria-label="Download"
        >
          <Download className="w-4 h-4" />
        </button>
        <button
          type="button"
          className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          aria-label="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          aria-label="Edit"
        >
          <Pencil className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
