"use client";

import { useEffect } from "react";
import { Command } from "cmdk";
import { useDashboardStore } from "@/store/use-dashboard-store";

const commands = [
  { id: "overview", label: "Go to Overview" },
  { id: "keys", label: "Go to API Keys" },
  { id: "playground", label: "Go to Playground" },
  { id: "models", label: "Go to Models" },
  { id: "analytics", label: "Go to Analytics" },
  { id: "billing", label: "Go to Billing" },
  { id: "docs", label: "Go to Docs" },
];

const idToHref: Record<string, string> = {
  overview: "/dashboard",
  keys: "/dashboard/keys",
  playground: "/dashboard/playground",
  models: "/dashboard/models",
  analytics: "/dashboard/analytics",
  billing: "/dashboard/billing",
  docs: "/docs",
};

export function CommandPalette() {
  const open = useDashboardStore((s) => s.commandPaletteOpen);
  const setOpen = useDashboardStore((s) => s.setCommandPaletteOpen);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setOpen]);

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command Palette"
      className="fixed left-1/2 top-[20%] z-50 w-full max-w-lg -translate-x-1/2 rounded-xl border border-white/10 bg-landing-card shadow-2xl overflow-hidden"
    >
      <div className="flex items-center border-b border-white/10 px-3">
        <span className="text-white/50 text-sm mr-2">⌘</span>
        <Command.Input
          placeholder="Type a command or search..."
          className="flex h-12 w-full bg-transparent text-white placeholder:text-white/40 focus:outline-none"
        />
      </div>
      <Command.List className="max-h-72 overflow-y-auto p-2">
        <Command.Empty className="py-6 text-center text-sm text-white/50">
          No results found.
        </Command.Empty>
        {commands.map(({ id, label }) => (
          <Command.Item
            key={id}
            value={`${id} ${label}`}
            onSelect={() => {
              const href = idToHref[id];
              if (href) {
                setOpen(false);
                window.location.href = href;
              }
            }}
            className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm text-white data-[selected]:bg-white/10 data-[selected]:text-white"
          >
            {label}
          </Command.Item>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}
