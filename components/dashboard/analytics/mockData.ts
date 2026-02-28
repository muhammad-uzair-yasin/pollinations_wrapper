export interface ModelCount {
  name: string;
  value: number;
}

export const REQUESTS_BY_MODEL: ModelCount[] = [
  { name: "gpt-4.1-mini", value: 920 },
  { name: "gpt-5.3-codex", value: 80 },
];

export const TOKENS_BY_MODEL: ModelCount[] = [
  { name: "gpt-4.1-mini", value: 850 },
  { name: "gpt-5.3-codex", value: 150 },
];

export interface HourlyDataPoint {
  hour: string;
  requests: number;
  tokens: number;
}

const HOURS = Array.from({ length: 24 }, (_, i) =>
  i.toString().padStart(2, "0")
);

export const HOURLY_USAGE: HourlyDataPoint[] = HOURS.map((hour) => ({
  hour,
  requests: hour === "08" ? 1 : 0,
  tokens: hour === "08" ? 70 : 0,
}));

export function exportRequestsByModelCsv(data: ModelCount[]): void {
  const header = "model,requests\n";
  const rows = data.map((d) => `${d.name},${d.value}`).join("\n");
  downloadCsv("requests-by-model.csv", header + rows);
}

export function exportTokensByModelCsv(data: ModelCount[]): void {
  const header = "model,tokens\n";
  const rows = data.map((d) => `${d.name},${d.value}`).join("\n");
  downloadCsv("tokens-by-model.csv", header + rows);
}

export function exportHourlyUsageCsv(data: HourlyDataPoint[]): void {
  const header = "hour,requests,tokens\n";
  const rows = data
    .map((d) => `${d.hour},${d.requests},${d.tokens}`)
    .join("\n");
  downloadCsv("hourly-usage-tokens.csv", header + rows);
}

function downloadCsv(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
