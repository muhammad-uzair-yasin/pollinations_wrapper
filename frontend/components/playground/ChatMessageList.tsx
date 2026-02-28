"use client";

import { Bot, Copy, Pencil, Trash2 } from "lucide-react";
import { usePlaygroundStore } from "@/store/use-playground-store";

function formatTime() {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ChatMessageList() {
  const { currentChatId, messagesByChatId } = usePlaygroundStore();
  const messages = currentChatId
    ? messagesByChatId[currentChatId] ?? []
    : [];
  const hasMessages = messages.length > 0;

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
      {/* Welcome message when no messages yet */}
      {!hasMessages && (
        <div className="flex gap-3 max-w-3xl">
          <div className="shrink-0 w-8 h-8 rounded-full bg-landing-surface border border-white/10 flex items-center justify-center">
            <Bot className="w-4 h-4 text-white/70" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="rounded-lg rounded-tl-none px-4 py-2.5 bg-white/10 text-white text-sm max-w-md">
              Hey! 👋 How can I help?
            </div>
            <span className="text-xs text-white/50">{formatTime()}</span>
          </div>
        </div>
      )}

      {/* Stored messages */}
      {messages.map((msg) =>
        msg.role === "assistant" ? (
          <div key={msg.id} className="flex gap-3 max-w-3xl">
            <div className="shrink-0 w-8 h-8 rounded-full bg-landing-surface border border-white/10 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white/70" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="rounded-lg rounded-tl-none px-4 py-2.5 bg-white/10 text-white text-sm max-w-md whitespace-pre-wrap">
                {msg.content}
              </div>
              <span className="text-xs text-white/50">{msg.createdAt}</span>
            </div>
          </div>
        ) : (
          <div key={msg.id} className="flex gap-3 max-w-3xl ml-auto flex-row-reverse">
            <div className="shrink-0 w-8 h-8 rounded-full bg-accent-from/80 flex items-center justify-center text-white text-xs font-medium">
              {msg.content.slice(0, 2).toLowerCase() || "You"}
            </div>
            <div className="flex flex-col gap-1 items-end">
              <div className="rounded-lg rounded-tr-none px-4 py-2.5 bg-accent-from/20 border border-accent-from/40 text-white text-sm max-w-md whitespace-pre-wrap">
                {msg.content}
              </div>
              <span className="text-xs text-white/50">{msg.createdAt}</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="p-1.5 text-white/50 hover:text-white rounded hover:bg-white/5 transition-colors"
                  aria-label="Copy"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  className="p-1.5 text-white/50 hover:text-white rounded hover:bg-white/5 transition-colors"
                  aria-label="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  className="p-1.5 text-white/50 hover:text-white rounded hover:bg-white/5 transition-colors"
                  aria-label="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}
