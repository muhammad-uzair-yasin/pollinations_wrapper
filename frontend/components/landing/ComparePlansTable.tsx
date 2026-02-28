const CheckIcon = () => (
  <svg className="w-5 h-5 text-emerald-400 inline" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const XIcon = () => (
  <svg className="w-5 h-5 text-red-400 inline" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const columns = [
  "Feature",
  "Free",
  "Small",
  "Basic",
  "Plus",
  "Max",
  "Ultra",
];

const rows: { feature: string; values: ("check" | "x" | string)[] }[] = [
  { feature: "Daily Tokens", values: ["10k", "100k", "250k", "500k", "1M", "2M"] },
  { feature: "Requests Per Minute", values: ["20", "30", "50", "80", "100", "150"] },
  { feature: "Static Models", values: ["check", "check", "check", "check", "check", "check"] },
  { feature: "Premium Models", values: ["x", "check", "check", "check", "check", "check"] },
  { feature: "Claude Models", values: ["x", "x", "x", "check", "check", "check"] },
];

export function ComparePlansTable() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-2">
          Compare{" "}
          <span className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent">
            All Plans
          </span>
        </h2>
        <p className="text-white/70 mb-8">
          Detailed comparison of features across all pricing tiers.
        </p>
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-landing-card">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-white/10">
                {columns.map((col) => (
                  <th
                    key={col}
                    className="px-4 py-3 text-sm font-semibold text-white first:rounded-tl-xl last:rounded-tr-xl"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={`border-b border-white/10 last:border-0 ${
                    i % 2 === 1 ? "bg-white/[0.02]" : ""
                  }`}
                >
                  <td className="px-4 py-3 text-sm font-medium text-white/90">
                    {row.feature}
                  </td>
                  {row.values.map((val, j) => (
                    <td key={j} className="px-4 py-3 text-sm text-white/80">
                      {val === "check" ? (
                        <CheckIcon />
                      ) : val === "x" ? (
                        <XIcon />
                      ) : (
                        val
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
