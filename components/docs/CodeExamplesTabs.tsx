"use client";

import { useState } from "react";
import { CodeBlockWithCopy } from "./CodeBlockWithCopy";
import {
  chatCompletionsCurl,
  chatCompletionsPython,
  chatCompletionsNode,
  chatCompletionsFetch,
} from "./docs-snippets";

const CHAT_TABS = [
  { id: "curl", label: "cURL", code: chatCompletionsCurl },
  { id: "python", label: "Python", code: chatCompletionsPython },
  { id: "node", label: "Node.js", code: chatCompletionsNode },
  { id: "fetch", label: "Fetch", code: chatCompletionsFetch },
] as const;

export interface CodeExampleTab {
  id: string;
  label: string;
  code: string;
}

interface CodeExamplesTabsProps {
  tabs?: CodeExampleTab[];
}

export function CodeExamplesTabs({ tabs: tabsProp }: CodeExamplesTabsProps) {
  const tabs = tabsProp ?? CHAT_TABS;
  const [active, setActive] = useState(tabs[0]?.id ?? "curl");
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  return (
    <div>
      <div className="flex gap-4 border-b border-white/10 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`pb-2 text-sm font-medium transition-colors ${
              active === tab.id
                ? "text-accent-from border-b-2 border-accent-from -mb-px"
                : "text-white/70 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <CodeBlockWithCopy code={current.code} />
    </div>
  );
}
