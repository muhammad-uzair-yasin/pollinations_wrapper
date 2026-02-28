"use client";

import { useState } from "react";

const VISION_EXAMPLE = `{
  "role": "user",
  "content": [
    { "type": "text", "text": "What's this image?" },
    {
      "type": "image_url",
      "image_url": { "url": "https://example.com/image.png" }
    }
  ]
}`;

export function VisionSupport() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard.writeText(VISION_EXAMPLE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
        <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
        Vision Support
      </h3>
      <p className="text-white/70 text-sm mb-4 max-w-2xl">
        Many models support image inputs via the{" "}
        <a href="#vision-support" className="text-accent-from hover:underline">
          image_url
        </a>{" "}
        content type in messages.
      </p>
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
        <pre id="vision-support" className="p-4 pr-24 overflow-x-auto text-sm scroll-mt-24">
          <code className="text-white/90 font-mono whitespace-pre">{VISION_EXAMPLE}</code>
        </pre>
      </div>
    </div>
  );
}
