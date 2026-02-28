import Link from "next/link";
import { StatsBar } from "./StatsBar";

export function Hero() {
  return (
    <section className="relative pt-16 pb-20 px-4 bg-gradient-hero">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
          One API for
          <br />
          <span className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent">
            Every AI Model
          </span>
        </h1>
        <p className="text-lg text-white/80 mt-6 max-w-2xl mx-auto">
          Access GPT, Claude, Stable Diffusion, Llama, and any OpenAI-compatible
          models. Simple pricing, no vendor lock-in.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-white bg-landing-surface border border-white/20 rounded-lg px-5 py-2.5 font-medium hover:bg-white/10 transition-colors"
          >
            Get Started
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Link>
          <Link
            href="#"
            className="inline-flex items-center gap-2 text-white rounded-lg px-5 py-2.5 font-medium transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #5C6DFF 0%, #9B70FF 100%)" }}
          >
            Discord
          </Link>
        </div>
        <StatsBar />
      </div>
    </section>
  );
}
