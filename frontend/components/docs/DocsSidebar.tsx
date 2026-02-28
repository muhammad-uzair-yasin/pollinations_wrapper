"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { docsNavSections, type NavItem } from "./docs-nav";
import { SidebarIcon } from "./SidebarIcons";
import { useActiveSection } from "./ActiveSectionContext";

function NavLink({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const href = item.external ? item.href : (item.href.startsWith("#") ? item.href : item.href);
  const isExternal = item.external;
  return (
    <Link
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
        isActive
          ? "text-white bg-accent-from/20 border-l-2 border-accent-from -ml-px pl-[11px]"
          : "text-white/70 hover:text-white hover:bg-white/5"
      }`}
    >
      <SidebarIcon name={item.icon} />
      <span className="flex-1">{item.label}</span>
      {item.external && (
        <svg className="w-3.5 h-3.5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      )}
      {isActive && (
        <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      )}
    </Link>
  );
}

function getHashId() {
  if (typeof window === "undefined") return "introduction";
  const hash = window.location.hash.slice(1);
  return hash || "introduction";
}

export function DocsSidebar() {
  const { activeId, setActiveId } = useActiveSection();

  useEffect(() => {
    setActiveId(getHashId());
    const onHashChange = () => setActiveId(getHashId());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [setActiveId]);

  return (
    <aside className="w-64 shrink-0 border-r border-white/10 bg-landing-card/80 overflow-y-auto flex flex-col">
      <div className="p-3 border-b border-white/10">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="search"
            placeholder="Search docs..."
            className="w-full bg-landing-surface border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-accent-from"
          />
        </div>
      </div>
      <nav className="flex-1 py-4 px-2">
        {docsNavSections.map((section) => (
          <div key={section.title} className="mb-6">
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 px-3">
              {section.title}
            </h3>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const id = item.href.startsWith("#") ? item.href.slice(1) : "";
                return (
                  <li key={item.href}>
                    <NavLink item={item} isActive={activeId === id} />
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
