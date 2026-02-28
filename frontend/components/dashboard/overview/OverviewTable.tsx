"use client";

import { SEVEN_DAY_DETAIL } from "./overviewMockData";

export function OverviewTable() {
  return (
    <div className="rounded-xl bg-landing-card border border-white/10 overflow-hidden">
      <div className="px-5 py-4 border-b border-white/10">
        <h2 className="text-base font-semibold text-white">7-Day Detail</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-white/10 text-white/70 font-medium">
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Tokens</th>
              <th className="px-5 py-3">Requests</th>
            </tr>
          </thead>
          <tbody>
            {SEVEN_DAY_DETAIL.map((row) => (
              <tr
                key={row.date}
                className="border-b border-white/5 text-white/90 hover:bg-white/5 transition-colors"
              >
                <td className="px-5 py-3 font-medium">{row.date}</td>
                <td className="px-5 py-3">{row.tokens.toLocaleString()}</td>
                <td className="px-5 py-3">{row.requests}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
