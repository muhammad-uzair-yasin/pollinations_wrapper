"use client";

import { useState } from "react";

interface CodeBlockWithCopyProps {
  code: string;
  language?: string;
}

export function CodeBlockWithCopy({ code }: CodeBlockWithCopyProps) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative rounded-lg bg-landing-surface border border-white/10 overflow-hidden">
      <div className="absolute top-2 right-2 z-10">
        <button
          type="button"
          onClick={copy}
          className="text-sm text-white/80 hover:text-white bg-landing-card border border-white/10 rounded px-2 py-1 transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="p-4 pr-24 overflow-x-auto text-sm">
        <code className="text-white/90 font-mono whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}
