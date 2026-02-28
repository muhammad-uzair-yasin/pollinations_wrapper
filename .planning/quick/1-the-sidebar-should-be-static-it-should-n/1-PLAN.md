---
phase: quick-1-sidebar-static
plan: 1
type: execute
wave: 1
depends_on: []
files_modified: [app/docs/layout.tsx]
autonomous: true
---

<objective>
Make the docs sidebar static: only the main content area scrolls; the sidebar stays fixed in the viewport.

Purpose: Avoid full-page scroll so the sidebar remains visible and stable while reading long docs.
Output: Updated app/docs/layout.tsx with viewport-fixed layout.
</objective>

<context>
- Current: Outer div uses `min-h-screen`, so when content is tall the whole page scrolls and the sidebar moves with it.
- Target: Outer container uses viewport height; content row is flex-1 with min-h-0; only main has overflow-y-auto.
</context>

<tasks>

<task type="auto">
  <name>Task 1: Fix docs layout so only main scrolls</name>
  <files>app/docs/layout.tsx</files>
  <action>
    In app/docs/layout.tsx, change the layout so the sidebar is static and only the main content scrolls:

    1. Outer wrapper (the root div): Replace `min-h-screen` with `h-screen` so the layout is exactly viewport height. Keep `flex flex-col bg-landing-bg text-white`.

    2. Content row (the div that wraps sidebar + main): Add `min-h-0` so the flex child can shrink and allow overflow to be handled by main. Keep `flex flex-1 overflow-hidden`.

    Result: The outer div is h-screen flex flex-col; the content row is flex-1 min-h-0 overflow-hidden; main keeps overflow-y-auto. Sidebar stays fixed; only main scrolls.
  </action>
  <verify>
    <automated>Build passes: npm run build (or npx next build) from project root</automated>
  </verify>
  <done>Docs page uses full viewport height; scrolling long content only scrolls the main area; sidebar remains fixed.</done>
</task>

</tasks>

<verification>
- Load /docs with long content; confirm only the main section scrolls and the sidebar does not move.
</verification>

<success_criteria>
- Sidebar is static; main content area scrolls independently within the viewport.
</success_criteria>
