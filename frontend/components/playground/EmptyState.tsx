import { MessageCircle } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-4">
      <MessageCircle
        className="w-16 h-16 text-white/30"
        aria-hidden
      />
      <p className="text-lg font-medium text-white">Start a conversation</p>
      <p className="text-sm text-white/60">
        Send a message to begin chatting with AI
      </p>
    </div>
  );
}
