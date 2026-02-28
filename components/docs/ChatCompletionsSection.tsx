import { EndpointBadge } from "./EndpointBadge";
import { CodeExamplesTabs } from "./CodeExamplesTabs";
import { ParamTable } from "./ParamTable";
import { VisionSupport } from "./VisionSupport";
import { chatCompletionsParams } from "./chat-completions-params";

export function ChatCompletionsSection() {
  return (
    <section id="chat-completions" className="scroll-mt-24 mt-12">
      <div className="rounded-xl border border-white/10 bg-landing-card/80 px-6 py-5">
        <h2 className="text-xl font-bold text-accent-from mb-4">Chat Completions</h2>
        <p className="text-white/90 text-sm mb-3">
          Create conversational AI Interactions with advanced language models.
        </p>
        <EndpointBadge method="POST" path="/v1/chat/completions" />
        <p className="text-white/70 text-sm mb-6 max-w-2xl">
          Create chat completions using advanced language models. Supports streaming, multi-turn
          conversations, vision (image inputs), web search, tool/function calling, and various
          parameters for controlling output.
        </p>
        <h3 className="text-lg font-semibold text-white mb-3">Code Examples</h3>
        <CodeExamplesTabs />
        <h3 className="text-lg font-semibold text-white mt-8 mb-3">Parameters</h3>
        <ParamTable rows={chatCompletionsParams} />
        <VisionSupport />
      </div>
    </section>
  );
}
