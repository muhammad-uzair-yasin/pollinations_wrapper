"use client";

import { MessageSquare, Image, Plus, Settings } from "lucide-react";
import { usePlaygroundStore } from "@/store/use-playground-store";

export function PlaygroundSidebar() {
  const {
    chats,
    currentChatId,
    addChat,
    setCurrentChatId,
    setSettingsOpen,
    mode,
    setMode,
    collections,
    currentCollectionId,
    addCollection,
    setCurrentCollectionId,
  } = usePlaygroundStore();

  const isChat = mode === "chat";

  return (
    <aside
      className="w-64 shrink-0 border-r border-white/10 bg-landing-card/80 overflow-y-auto flex flex-col"
      aria-label="Playground sidebar"
    >
      <div className="p-2 flex gap-2">
        <button
          type="button"
          onClick={() => setMode("chat")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${
            isChat
              ? "text-white bg-accent-from/20 border border-accent-from/40"
              : "text-white/50 bg-white/5 border border-white/10"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          Chat
        </button>
        <button
          type="button"
          onClick={() => setMode("images")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${
            !isChat
              ? "text-white bg-accent-from/20 border border-accent-from/40"
              : "text-white/50 bg-white/5 border border-white/10"
          }`}
        >
          <Image className="w-4 h-4" />
          Images
        </button>
      </div>
      {isChat ? (
        <>
          <button
            type="button"
            onClick={addChat}
            className="mx-2 mt-2 flex items-center justify-center gap-2 py-2 rounded-lg text-white/90 bg-landing-surface hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Chat
          </button>
          <nav className="flex-1 overflow-y-auto mt-2 px-2" aria-label="Chat list">
            {chats.map((chat) => {
              const isActive = currentChatId === chat.id;
              return (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => setCurrentChatId(chat.id)}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "text-white bg-accent-from/20 border-l-2 border-accent-from"
                      : "text-white/80 hover:bg-white/5"
                  }`}
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span className="flex-1 truncate font-medium">{chat.title}</span>
                  <span className="text-xs text-white/50">
                    {chat.messageCount} messages
                  </span>
                </button>
              );
            })}
          </nav>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={addCollection}
            className="mx-2 mt-2 flex items-center justify-center gap-2 py-2 rounded-lg text-white/90 bg-landing-surface hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Collection
          </button>
          <nav className="flex-1 overflow-y-auto mt-2 px-2" aria-label="Collection list">
            {collections.map((col) => {
              const isActive = currentCollectionId === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setCurrentCollectionId(col.id)}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "text-white bg-accent-from/20 border-l-2 border-accent-from"
                      : "text-white/80 hover:bg-white/5"
                  }`}
                >
                  <Image className="w-4 h-4 shrink-0" />
                  <span className="flex-1 truncate font-medium">{col.title}</span>
                  <span className="text-xs text-white/50">
                    {col.imageCount} images
                  </span>
                </button>
              );
            })}
          </nav>
        </>
      )}
      <div className="p-2 border-t border-white/10">
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/80 hover:bg-white/5 text-sm transition-colors"
        >
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>
    </aside>
  );
}
