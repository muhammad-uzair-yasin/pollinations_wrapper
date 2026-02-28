"use client";

import { useState } from "react";
import Link from "next/link";

const code = `import { client } from 'OmniGenAI/client';

async function callLLM() {
  const model = await client.models.list({
    provider: 'openai',
    type: 'chat',
  });
  console.log(model);
}

async function callDiffusion() {
  const image = await client.images.create({
    model: 'sdxl-1.0',
    prompt: 'a cat with wings',
  });
  console.log(image);
}

callLLM();
callDiffusion();
`;

export function QuickStart() {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    void navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 px-4 bg-landing-bg">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center">
          Quick Start
        </h2>
        <p className="text-white/70 text-center mt-3">
          Integrate OmniGenAI into your existing stack or start a new project.
        </p>
        <div className="mt-10 bg-landing-card border border-white/10 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/20">
            <span className="text-sm text-white/60">index.ts</span>
            <div className="flex items-center gap-2">
              <Link
                href="/docs"
                className="text-sm text-white/80 hover:text-white mr-2"
              >
                View Docs
              </Link>
              <button
                type="button"
                onClick={copyCode}
                className="text-sm text-white bg-landing-surface hover:bg-white/10 border border-white/10 rounded px-3 py-1.5 transition-colors"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
          <pre className="p-4 sm:p-6 overflow-x-auto text-sm">
            <code className="text-white/90 font-mono">
              {code.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {line || " "}
                </span>
              ))}
            </code>
          </pre>
        </div>
        <p className="text-white/60 text-sm text-center mt-4">
          Full API reference, SDKs, and examples available in our documentation.
        </p>
      </div>
    </section>
  );
}
