/** Mock data for Overview page (7-day analytics, top models, hourly, detail table). */

export interface SevenDayPoint {
  date: string;
  requests: number;
  tokens: number;
}

export const SEVEN_DAY_ANALYTICS: SevenDayPoint[] = [
  { date: "02-22", requests: 22, tokens: 28223 },
  { date: "02-23", requests: 7, tokens: 10179 },
  { date: "02-24", requests: 19, tokens: 24853 },
  { date: "02-25", requests: 0, tokens: 0 },
  { date: "02-26", requests: 0, tokens: 0 },
  { date: "02-27", requests: 0, tokens: 0 },
  { date: "02-28", requests: 0, tokens: 0 },
];

export interface TopModelSegment {
  name: string;
  value: number;
}

export const TOP_MODELS_7D: TopModelSegment[] = [
  { name: "gpt-5.3-codex", value: 48 },
  { name: "gpt-4.1-mini", value: 12 },
];

export interface HourlyOverviewPoint {
  hour: string;
  requests: number;
  tokens: number;
}

const HOURS = Array.from({ length: 24 }, (_, i) =>
  i.toString().padStart(2, "0")
);

export const TODAY_HOURLY: HourlyOverviewPoint[] = HOURS.map((h) => ({
  hour: h,
  requests: h === "08" ? 1 : 0,
  tokens: h === "08" ? 70 : 0,
}));

export const SEVEN_DAY_DETAIL = SEVEN_DAY_ANALYTICS;

function downloadCsv(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportSevenDayCsv(): void {
  const header = "date,requests,tokens\n";
  const rows = SEVEN_DAY_ANALYTICS.map(
    (d) => `${d.date},${d.requests},${d.tokens}`
  ).join("\n");
  downloadCsv("7-day-token-analytics.csv", header + rows);
}
