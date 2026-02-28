import Link from "next/link";
import { Logo } from "@/components/landing/Logo";

const navLinks = [
  { label: "Models", href: "/models" },
  { label: "Playground", href: "/playground" },
  { label: "API Docs", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
];

export function DocsHeader() {
  return (
    <header className="bg-landing-bg border-b border-white/10 sticky top-0 z-50">
      <nav className="px-4 sm:px-6 h-14 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-6">
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-white/80 hover:text-white transition-colors"
            >
              {label}
            </Link>
          ))}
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
