"use client";

import { useState, type ReactNode } from "react";

const FEATURE_CARDS = [
  { icon: "plug", title: "OpenAI Compatible", subtitle: "Drop-in replacement" },
  { icon: "models", title: "150+ Models", subtitle: "One endpoint" },
  { icon: "lightning", title: "Low Latency", subtitle: "Optimized routing" },
];

const BASE_URL = "https://api.omnigenai.com/v1";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="flex items-center gap-2 text-sm text-white/80 hover:text-white bg-landing-surface border border-white/10 rounded-lg px-3 py-2 transition-colors"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h2m0 0v2m0 8v2a2 2 0 002 2h2m0-8h2m0 8a2 2 0 002-2V8a2 2 0 00-2-2h-2m0 8V6" />
      </svg>
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function FeatureCard({
  icon,
  title,
  subtitle,
}: {
  icon: string;
  title: string;
  subtitle: string;
}) {
  const paths: Record<string, ReactNode> = {
    plug: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v2h2a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2v-8a2 2 0 012-2h2V4z" />
    ),
    lightning: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    ),
    models: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  };
  return (
    <div className="rounded-xl border border-white/10 bg-landing-card/80 p-4 flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-accent-from/20 flex items-center justify-center shrink-0">
        <svg className="w-5 h-5 text-accent-from" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {paths[icon] ?? paths.models}
        </svg>
      </div>
      <div>
        <div className="font-medium text-white">{title}</div>
        <div className="text-sm text-white/60">{subtitle}</div>
      </div>
    </div>
  );
}

export function DocsIntroContent() {
  return (
    <div className="py-10 pb-20">
      <section id="introduction" className="scroll-mt-24 mb-10">
        <div className="rounded-xl border border-white/10 bg-landing-card/80 px-6 py-5">
          <h2 className="text-xl font-bold text-accent-from mb-4">Introduction</h2>
          <h3 className="text-white/90 font-medium mb-3">Get started with the OmniGenAI API in minutes.</h3>
          <p className="text-white/70 leading-relaxed max-w-2xl">
            OmniGenAI provides a unified API that gives you access to 150+ AI models from multiple
            providers through a single, OpenAI-compatible interface. Simply swap your base URL and
            start using any model instantly.
          </p>
        </div>
      </section>
      <h1 className="text-3xl font-bold bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent mb-3">
        API Reference
      </h1>
      <p className="text-white/80 text-lg mb-8 max-w-2xl">
        Complete guide to integrating OmniGenAI&apos;s unified API for chat, embeddings, image
        generation, and more.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {FEATURE_CARDS.map((card) => (
          <FeatureCard key={card.title} {...card} />
        ))}
      </div>
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
          <span className="text-sm font-medium text-white/80">Base URL</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <code className="flex-1 min-w-[200px] bg-landing-surface border border-white/10 rounded-lg px-4 py-3 text-sm text-white/90 font-mono">
            {BASE_URL}
          </code>
          <CopyButton text={BASE_URL} />
        </div>
      </div>
    </div>
  );
}
