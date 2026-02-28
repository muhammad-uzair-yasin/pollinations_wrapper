import Link from "next/link";

export function AuthSection() {
  return (
    <section id="authentication" className="scroll-mt-24 mt-12">
      <div className="rounded-xl border border-white/10 bg-landing-card/80 px-6 py-5">
        <h2 className="text-xl font-bold text-accent-from mb-4">Authentication</h2>
        <p className="text-white/90 text-sm mb-3">Secure your API requests with authentication.</p>
        <p className="text-white/70 text-sm mb-4 max-w-2xl">
          All API requests require authentication using an API key. Include your API key in the
          Authorization header of every request.
        </p>
        <div className="mb-4">
          <p className="text-sm font-medium text-white/80 mb-2">Authorization Header</p>
          <div className="bg-landing-card border border-white/10 rounded-lg px-4 py-3 font-mono text-sm">
            <span className="text-white">Authorization:</span>{" "}
            <span className="text-emerald-400">Bearer</span>{" "}
            <span className="text-amber-300">YOUR_API_KEY</span>
          </div>
        </div>
        <div className="bg-slate-700/30 border border-white/10 rounded-xl p-4 flex gap-3 max-w-2xl">
          <div className="shrink-0 text-white/70 mt-0.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-1">Get Your API Key</h3>
            <p className="text-white/80 text-sm">
              You can obtain your API key from the{" "}
              <Link href="/dashboard" className="text-accent-from hover:underline">
                OmniGenAI Dashboard
              </Link>
              . Keep your API key secure and never share it publicly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
