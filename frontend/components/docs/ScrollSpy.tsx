"use client";

import { useEffect } from "react";
import { useActiveSection } from "./ActiveSectionContext";
import { docsNavSections } from "./docs-nav";

const SECTION_IDS = docsNavSections.flatMap((s) =>
  s.items.map((i) => (i.href.startsWith("#") ? i.href.slice(1) : "")).filter(Boolean)
);

export function ScrollSpy() {
  const { setActiveId } = useActiveSection();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        // Prefer the topmost visible section (by position) so we don't skip sections when scrolling
        const byPosition = [...visible].sort((a, b) => {
          const topA = a.boundingClientRect.top;
          const topB = b.boundingClientRect.top;
          return topA - topB;
        });
        const id = byPosition[0].target.id;
        if (id) setActiveId(id);
      },
      { rootMargin: "-120px 0px -60% 0px", threshold: [0, 0.1, 0.5, 1] }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [setActiveId]);

  return null;
}
