import { create } from "zustand";

export type DashboardNavId =
  | "overview"
  | "keys"
  | "playground"
  | "models"
  | "analytics"
  | "billing"
  | "docs";

interface DashboardState {
  activeNavId: DashboardNavId;
  setActiveNavId: (id: DashboardNavId) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
}

const NAV_TITLES: Record<DashboardNavId, string> = {
  overview: "Overview",
  keys: "API Keys",
  playground: "Playground",
  models: "Models",
  analytics: "Analytics",
  billing: "Billing",
  docs: "Docs",
};

export function getDashboardNavTitle(id: DashboardNavId): string {
  return NAV_TITLES[id] ?? id;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  activeNavId: "overview",
  setActiveNavId: (id) => set({ activeNavId: id }),
  commandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
}));
