"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

const navLinks = [
  { label: "Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "API Docs", href: "/api-docs" },
  { label: "Blog", href: "/blog" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-landing-bg border-b border-white/10 sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-8">
          {navLinks.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`text-sm transition-colors ${
                  isActive
                    ? "text-white font-medium"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/dashboard"
            className="text-sm font-medium text-white bg-landing-surface hover:bg-white/10 border border-white/10 rounded-lg px-4 py-2 transition-colors"
          >
            Dashboard
          </Link>
        </div>
      </nav>
    </header>
  );
}
