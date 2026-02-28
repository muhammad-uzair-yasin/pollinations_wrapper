const stats = [
  { value: "182", label: "Models" },
  { value: ">99%", label: "Uptime" },
  { value: "<50ms", label: "Latency" },
  { value: "24/7", label: "Support" },
];

export function StatsBar() {
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-12">
      {stats.map(({ value, label }) => (
        <div
          key={label}
          className="bg-landing-surface border border-white/10 rounded-xl px-8 py-4 min-w-[140px] text-center"
        >
          <div className="text-2xl font-bold text-white">{value}</div>
          <div className="text-sm text-white/70 mt-0.5">{label}</div>
        </div>
      ))}
    </div>
  );
}
