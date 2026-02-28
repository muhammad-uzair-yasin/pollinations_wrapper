import type { ParamRow } from "./chat-completions-params";

interface ParamTableProps {
  rows: ParamRow[];
}

export function ParamTable({ rows }: ParamTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-white/10 my-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-landing-surface">
            <th className="text-left py-3 px-4 font-medium text-white/90 uppercase tracking-wider">
              PARAMETER
            </th>
            <th className="text-left py-3 px-4 font-medium text-white/90 uppercase tracking-wider">
              TYPE
            </th>
            <th className="text-left py-3 px-4 font-medium text-white/90 uppercase tracking-wider">
              DESCRIPTION
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.name}
              className={`border-b border-white/5 ${i % 2 === 1 ? "bg-white/5" : ""}`}
            >
              <td className="py-2.5 px-4">
                <code className="font-mono text-accent-from">{row.name}</code>
                <span className="ml-2">
                  {row.required ? (
                    <span className="text-xs font-semibold uppercase px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30">
                      Required
                    </span>
                  ) : (
                    <span className="text-xs font-semibold uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      Optional
                    </span>
                  )}
                </span>
              </td>
              <td className="py-2.5 px-4 font-mono text-white/80">{row.type}</td>
              <td className="py-2.5 px-4 text-white/70">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
