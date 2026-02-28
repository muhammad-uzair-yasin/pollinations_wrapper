"use client";

export function OverviewCards() {
  const tokensUsed = 70;
  const tokensLimit = 150_000;
  const progressPct = Math.min(100, (tokensUsed / tokensLimit) * 100);
  const circumference = 2 * Math.PI * 18;
  const strokeDashoffset = circumference - (progressPct / 100) * circumference;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* 1. Tokens Used Today */}
      <div className="rounded-xl bg-landing-card border border-white/10 p-5 flex flex-col gap-3">
        <h3 className="text-sm font-medium text-white/70">Tokens Used Today</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-white">{tokensUsed.toLocaleString()}</span>
          <span className="text-white/60 text-sm">of {tokensLimit.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-3">
          <svg className="w-10 h-10 shrink-0 -rotate-90" viewBox="0 0 40 40">
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="3"
            />
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="none"
              stroke="var(--accent-from)"
              strokeWidth="3"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-[stroke-dashoffset]"
            />
          </svg>
          <div className="min-w-0">
            <p className="text-xs text-white/60">Resets in</p>
            <p className="text-sm font-medium text-white">15h 06m 26s</p>
            <p className="text-xs text-white/50 mt-0.5">at 23:59:59 UTC / 4:59:59 AM Karachi</p>
          </div>
        </div>
      </div>

      {/* 2. Requests Today */}
      <div className="rounded-xl bg-landing-card border border-white/10 p-5 flex flex-col gap-3">
        <h3 className="text-sm font-medium text-white/70">Requests Today</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-white">1</span>
        </div>
        <p className="text-sm text-white/60">Across your keys</p>
        <p className="text-sm text-white/70">
          Rate Limit <span className="font-mono text-white">0 / 20 RPM</span>
        </p>
      </div>

      {/* 3. Plan Expiry */}
      <div className="rounded-xl bg-landing-card border border-white/10 p-5 flex flex-col gap-3">
        <h3 className="text-sm font-medium text-white/70">Plan Expiry (YYYY/MM/DD)</h3>
        <p className="text-2xl font-bold text-white">Never</p>
        <p className="text-sm text-white/60">Your plan does not expire.</p>
        <p className="text-xs text-white/50">
          Server Time (UTC) <span className="font-mono text-white/70">08:53:33</span>
        </p>
      </div>
    </div>
  );
}
