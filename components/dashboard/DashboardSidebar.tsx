"use client";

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

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/keys", label: "API Keys", icon: Key, badge: "1" },
  { href: "/playground", label: "Playground", icon: FlaskConical },
  { href: "/dashboard/models", label: "Models", icon: Server },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/billing", label: "Billing", icon: FileText },
  { href: "/docs", label: "Docs", icon: BookOpen },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-white/10 bg-landing-card overflow-y-auto flex flex-col">
      <div className="p-4 border-b border-white/10">
        <Link href="/dashboard" className="text-lg font-semibold text-white">
          OmniGenAI
        </Link>
      </div>
      <nav className="p-3 flex-1">
        <p className="text-xs font-medium text-white/50 uppercase tracking-wider px-3 mb-2">
          Menu
        </p>
        <ul className="space-y-0.5">
          {navItems.map(({ href, label, icon: Icon, badge }) => {
            const active =
              href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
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
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/5 hover:text-white w-full"
        >
          <Command className="w-4 h-4 shrink-0" />
          Command Palette ⌘K
        </button>
      </div>
    </aside>
  );
}
