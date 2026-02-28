"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Key,
  FlaskConical,
  Server,
  BarChart3,
  FileText,
  BookOpen,
  Zap,
  Command,
} from "lucide-react";
import type { DashboardNavId } from "@/store/use-dashboard-store";
import { useDashboardStore } from "@/store/use-dashboard-store";

const navItems: { href: string; label: string; icon: typeof LayoutDashboard; navId: DashboardNavId; badge?: string }[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, navId: "overview" },
  { href: "/dashboard/keys", label: "API Keys", icon: Key, navId: "keys", badge: "1" },
  { href: "/dashboard/playground", label: "Playground", icon: FlaskConical, navId: "playground" },
  { href: "/dashboard/models", label: "Models", icon: Server, navId: "models" },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3, navId: "analytics" },
  { href: "/dashboard/billing", label: "Billing", icon: FileText, navId: "billing" },
  { href: "/docs", label: "Docs", icon: BookOpen, navId: "docs" },
];

function pathnameToNavId(pathname: string): DashboardNavId | null {
  if (pathname === "/dashboard" || pathname === "/dashboard/") return "overview";
  if (pathname.startsWith("/dashboard/keys")) return "keys";
  if (pathname.startsWith("/dashboard/playground")) return "playground";
  if (pathname.startsWith("/playground")) return "playground";
  if (pathname.startsWith("/dashboard/models")) return "models";
  if (pathname.startsWith("/dashboard/analytics")) return "analytics";
  if (pathname.startsWith("/dashboard/billing")) return "billing";
  if (pathname.startsWith("/docs")) return "docs";
  return null;
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const activeNavId = useDashboardStore((s) => s.activeNavId);
  const setActiveNavId = useDashboardStore((s) => s.setActiveNavId);
  const setCommandPaletteOpen = useDashboardStore((s) => s.setCommandPaletteOpen);

  useEffect(() => {
    const id = pathnameToNavId(pathname);
    if (id) setActiveNavId(id);
  }, [pathname, setActiveNavId]);

  return (
    <aside className="w-64 shrink-0 border-r border-white/10 bg-landing-card/80 overflow-y-auto flex flex-col">
      <div className="p-4 border-b border-white/10">
        <Link href="/dashboard" className="text-lg font-semibold text-white" onClick={() => setActiveNavId("overview")}>
          OmniGenAI
        </Link>
      </div>
      <nav className="p-3 flex-1">
        <p className="text-xs font-medium text-white/50 uppercase tracking-wider px-3 mb-2">
          MENU
        </p>
        <ul className="space-y-0.5">
          {navItems.map(({ href, label, icon: Icon, navId, badge }) => {
            const active =
              href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setActiveNavId(navId)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    active
                      ? "bg-white/10 text-white border-l-2 border-accent-from -ml-[2px] pl-[14px]"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="flex-1">{label}</span>
                  {badge && (
                    <span className="min-w-[18px] h-[18px] rounded-full bg-accent-from text-xs flex items-center justify-center text-white">
                      {badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="p-3 border-t border-white/10 space-y-0.5">
        <button
          type="button"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/5 hover:text-white w-full"
        >
          <Zap className="w-4 h-4 shrink-0" />
          Upgrade Plan
        </button>
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/5 hover:text-white w-full"
        >
          <Command className="w-4 h-4 shrink-0" />
          Command Palette ⌘K
        </button>
      </div>
    </aside>
  );
}
