"use client";

import { useState, useCallback } from "react";
import { Send } from "lucide-react";
import { usePlaygroundStore } from "@/store/use-playground-store";

type TabId = "chat" | "image" | "audio";

export function PlaygroundPageContent() {
  const [activeTab, setActiveTab] = useState<TabId>("chat");

  const currentChatId = usePlaygroundStore((s) => s.currentChatId);
  const inputText = usePlaygroundStore((s) => s.inputText);
  const setInputText = usePlaygroundStore((s) => s.setInputText);
  const messagesByChatId = usePlaygroundStore((s) => s.messagesByChatId);
  const addMessage = usePlaygroundStore((s) => s.addMessage);
  const clearMessages = usePlaygroundStore((s) => s.clearMessages);

  const messages = (currentChatId ? messagesByChatId[currentChatId] : []) ?? [];
  const hasMessages = messages.length > 0;

  const handleNewSession = useCallback(() => {
    if (currentChatId) clearMessages(currentChatId);
    setInputText("");
  }, [currentChatId, clearMessages, setInputText]);

  const handleClearChat = useCallback(() => {
    if (currentChatId) clearMessages(currentChatId);
    setInputText("");
  }, [currentChatId, clearMessages, setInputText]);

  const handleSend = useCallback(() => {
    const trimmed = inputText.trim();
    if (!trimmed || !currentChatId) return;
    addMessage(currentChatId, "user", trimmed);
    setInputText("");
  }, [inputText, currentChatId, addMessage, setInputText]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const tabs: { id: TabId; label: string }[] = [
    { id: "chat", label: "Chat" },
    { id: "image", label: "Image" },
    { id: "audio", label: "Audio" },
  ];

  return (
    <div className="flex flex-col flex-1 min-h-0 p-4">
      <h1 className="text-xl font-semibold text-white shrink-0">Playground</h1>

      <div className="flex items-center gap-1 border-b border-white/10 mt-4 shrink-0">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              activeTab === id
                ? "bg-white/10 text-white border-b-2 border-accent-from -mb-px"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-3 shrink-0">
        <button
          type="button"
          onClick={handleNewSession}
          className="px-3 py-1.5 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          New Session
        </button>
        <button
          type="button"
          onClick={handleClearChat}
          className="px-3 py-1.5 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          Clear Chat
        </button>
      </div>

      <div className="flex-1 min-h-0 flex flex-col mt-4">
        {!hasMessages && (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-white/60 text-sm text-center">
              Select a model and start chatting to test the API
            </p>
          </div>
        )}

        {hasMessages && (
          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`text-sm ${
                  msg.role === "user" ? "text-white" : "text-white/80"
                }`}
              >
                <span className="font-medium text-white/50 mr-2">
                  {msg.role === "user" ? "You" : "Assistant"}:
                </span>
                {msg.content}
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-2 mt-3 shrink-0">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message here... (Shift+Enter for new line)"
            className="flex-1 min-h-[44px] max-h-32 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 text-sm resize-y focus:outline-none focus:ring-1 focus:ring-accent-from focus:border-accent-from"
            rows={2}
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="shrink-0 h-11 w-11 rounded-lg bg-accent-from text-white flex items-center justify-center hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
