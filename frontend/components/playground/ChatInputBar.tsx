"use client";

import { Paperclip, ChevronDown, X, Send } from "lucide-react";
import { usePlaygroundStore } from "@/store/use-playground-store";

export function ChatInputBar() {
  const {
    inputText,
    setInputText,
    selectedModel,
    setSelectedModel,
    autoScroll,
    setAutoScroll,
    hasAttemptedFirstSend,
    setHasAttemptedFirstSend,
    setShowImportApiKeyModal,
    currentChatId,
    addMessage,
  } = usePlaygroundStore();

  const handleSend = () => {
    if (!hasAttemptedFirstSend) {
      setHasAttemptedFirstSend(true);
      setShowImportApiKeyModal(true);
      return;
    }
    const text = inputText.trim();
    if (!text || !currentChatId) return;
    addMessage(currentChatId, "user", text);
    setInputText("");
    // Placeholder assistant reply (UI only)
    addMessage(currentChatId, "assistant", "Hey! 👋 How can I help?");
  };

  return (
    <div className="shrink-0 flex flex-col gap-2 p-4 border-t border-white/10 bg-landing-bg">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 rounded-lg bg-landing-surface border border-white/10 text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent-from/50"
            aria-label="Model"
          >
            <option value="gpt-5.3-codex">gpt-5.3-codex</option>
          </select>
          <ChevronDown
            className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none"
            aria-hidden
          />
        </div>
        <button
          type="button"
          className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          aria-label="Attach file"
        >
          <Paperclip className="w-4 h-4" />
        </button>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 text-sm text-white/70 cursor-pointer">
            <input
              type="checkbox"
              checked={autoScroll}
              onChange={(e) => setAutoScroll(e.target.checked)}
              className="rounded border-white/20 text-accent-from focus:ring-accent-from/50"
            />
            <span>Auto-scroll</span>
          </label>
          <button
            type="button"
            onClick={() => setInputText("")}
            className="p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Clear"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <span className="text-sm font-medium text-white/90 px-2 py-1 rounded bg-white/10">
          ~0 tokens
        </span>
      </div>
      <div className="flex items-end gap-2">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Type your message…"
          rows={2}
          className="flex-1 min-h-[44px] max-h-32 px-4 py-3 rounded-lg bg-landing-surface border border-white/10 text-white placeholder:text-white/40 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-accent-from/50"
          aria-label="Message"
        />
        <button
          type="button"
          onClick={handleSend}
          className="p-2 text-white bg-accent-from hover:opacity-90 rounded-lg transition-opacity shrink-0"
          aria-label="Send"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
