# Phase 1 (Part): Authentication docs section — Plan

## Objective

Implement the **Authentication** docs section on `/docs` so it matches the design in `screenshots/doc_02.png`: a section with id `authentication` containing heading, subtitle, description, a labeled code block (Authorization header with syntax styling), and an info box (“Get Your API Key”) with a link to the Dashboard, using existing docs layout and dark-theme styling.

## Files to create or modify

| Action   | Path |
|----------|------|
| Create   | `components/docs/AuthSection.tsx` |
| Modify   | `app/docs/page.tsx` |

## Step-by-step tasks

1. **Create `components/docs/AuthSection.tsx`**
   - Export a component that renders a `<section id="authentication" className="scroll-mt-24">` (reuse same scroll-mt as Introduction for scroll-spy).
   - Add main heading: “Authentication” (match Introduction section style: e.g. `text-xl font-bold text-accent-from` for consistency with docs headings, or as in screenshot a large bold white heading — align with `DocsIntroContent` section heading style).
   - Add subtitle: “Secure your API requests with authentication.” (slightly smaller, white/90).
   - Add description paragraph: “All API requests require authentication using an API key. Include your API key in the Authorization header of every request.” (optional: subtle highlight on “Authorization” with a light gray background if desired to match screenshot).

2. **Add Authorization Header code block in `AuthSection.tsx`**
   - Above the code: label “Authorization Header” (e.g. small, medium weight, white/80).
   - Code block in a `landing-card`-style container (e.g. `bg-landing-card` or `bg-landing-surface`, border `border-white/10`, rounded corners).
   - Single line: `Authorization: Bearer YOUR_API_KEY` with syntax-style colors:
     - “Authorization:” in white,
     - “Bearer” in green (use `text-accent-from` or a green utility, e.g. `text-emerald-400` or extend Tailwind if needed),
     - “YOUR_API_KEY” in yellow (e.g. `text-amber-300` or `text-yellow-300`).
   - Use `font-mono` and appropriate padding so it reads as one code line.

3. **Add info box in `AuthSection.tsx`**
   - Container: light blue-gray background (e.g. `bg-slate-700/30` or a custom light blue-gray that fits dark theme), rounded corners, padding; reuse `landing-card`-style border if it fits, or a distinct info style.
   - Left: lightbulb icon (SVG, blue-gray or white/70).
   - Heading: “Get Your API Key” (bold, dark gray or white for contrast on the light box).
   - Body text: “You can obtain your API key from the OmniGenAI Dashboard. Keep your API key secure and never share it publicly.” With “OmniGenAI Dashboard” as a Next.js `Link` (e.g. to `/dashboard` or a configurable docs/Dashboard URL). Style link with `text-accent-from` or similar.

4. **Keep `AuthSection.tsx` under 500 lines**
   - Component should remain small; no further splitting required for this section.

5. **Wire the section into the docs page**
   - In `app/docs/page.tsx`, render the docs content so the Authentication section appears below the existing content: e.g. render `<DocsIntroContent />` and then `<AuthSection />` (or a single wrapper that includes both). Ensure a single scrollable main column so scroll-spy and sidebar “Authentication” link work (they already target `#authentication`).

6. **Verify styling and tokens**
   - Use only existing theme tokens: `landing-bg`, `landing-card`, `landing-surface`, `accent-from` (and optionally `accent-to`). Add Tailwind arbitrary values or a single extended color for green/yellow if not already present (e.g. `text-emerald-400`, `text-amber-300` are standard Tailwind and acceptable).

## must_haves

- [ ] **Section present and scroll-spy:** A section with `id="authentication"` exists on `/docs`; when scrolled into view, the sidebar entry “Authentication” becomes active (existing ScrollSpy + docs-nav already support this).
- [ ] **Content match:** The section shows the heading “Authentication”, the subtitle “Secure your API requests with authentication.”, and the description paragraph including “Authorization header”.
- [ ] **Code block:** A single code line “Authorization: Bearer YOUR_API_KEY” is shown with label “Authorization Header”, with “Authorization” in white, “Bearer” in green, and “YOUR_API_KEY” in yellow.
- [ ] **Info box:** An info box with light blue-gray background and lightbulb icon displays the heading “Get Your API Key” and body text with “OmniGenAI Dashboard” as a clickable link; file size stays under 500 lines.
