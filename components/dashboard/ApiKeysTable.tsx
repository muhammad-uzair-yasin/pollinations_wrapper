"use client";

import { useState } from "react";
import { Star, Copy, RefreshCw } from "lucide-react";

export interface ApiKeyRow {
  id: string;
  isDefault: boolean;
  maskedKey: string;
  plan: string;
  tokensToday: number;
  requestsToday: number;
  lastUsed: string;
  expires: string;
}

interface ApiKeysTableProps {
  keys: ApiKeyRow[];
  onSetDefault?: (id: string) => void;
  onCopyKey?: (id: string, fullKey?: string) => void;
  onRevokeOrRegenerate?: (id: string) => void;
}

export function ApiKeysTable({
  keys,
  onSetDefault,
  onCopyKey,
  onRevokeOrRegenerate,
}: ApiKeysTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, maskedKey: string) => {
    void navigator.clipboard.writeText(maskedKey);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    onCopyKey?.(id);
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-white/10">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-landing-surface">
            <th className="text-left py-3 px-4 font-medium text-white/80 w-12">
              Default
            </th>
            <th className="text-left py-3 px-4 font-medium text-white/80">
              Key
            </th>
            <th className="text-left py-3 px-4 font-medium text-white/80">
              Plan
            </th>
            <th className="text-left py-3 px-4 font-medium text-white/80">
              Tokens (today)
            </th>
            <th className="text-left py-3 px-4 font-medium text-white/80">
              Requests (today)
            </th>
            <th className="text-left py-3 px-4 font-medium text-white/80">
              Last used
            </th>
            <th className="text-left py-3 px-4 font-medium text-white/80">
              Expires
            </th>
            <th className="text-left py-3 px-4 font-medium text-white/80 w-20">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {keys.map((row) => (
            <tr
              key={row.id}
              className="border-b border-white/10 last:border-0 hover:bg-white/5"
            >
              <td className="py-3 px-4">
                <button
                  type="button"
                  onClick={() => onSetDefault?.(row.id)}
                  className="p-1 rounded hover:bg-white/10 transition-colors"
                  aria-label={row.isDefault ? "Default key" : "Set as default"}
                >
                  <Star
                    className={`w-5 h-5 ${
                      row.isDefault
                        ? "fill-amber-400 text-amber-400"
                        : "text-white/40 hover:text-white/70"
                    }`}
                  />
                </button>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-white/90">{row.maskedKey}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(row.id, row.maskedKey)}
                    className="p-1.5 rounded text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label="Copy key"
                  >
                    <Copy className="w-4 h-4" />
                    {copiedId === row.id && (
                      <span className="sr-only">Copied</span>
                    )}
                  </button>
                </div>
              </td>
              <td className="py-3 px-4 text-white/90">{row.plan}</td>
              <td className="py-3 px-4 text-white/90">{row.tokensToday}</td>
              <td className="py-3 px-4 text-white/90">{row.requestsToday}</td>
              <td className="py-3 px-4 text-white/90">{row.lastUsed}</td>
              <td className="py-3 px-4 text-white/90">{row.expires}</td>
              <td className="py-3 px-4">
                <button
                  type="button"
                  onClick={() => onRevokeOrRegenerate?.(row.id)}
                  className="p-1.5 rounded text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Revoke or regenerate"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
