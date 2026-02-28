interface EndpointBadgeProps {
  method: string;
  path: string;
}

export function EndpointBadge({ method, path }: EndpointBadgeProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
        {method}
      </span>
      <code className="text-white/90 font-mono text-sm bg-landing-surface border border-white/10 rounded-lg px-2 py-1">
        {path}
      </code>
    </div>
  );
}
