# Phase 2: Playground page (chat UI from play_ground.png) — Research

**Researched:** 2025-02-28
**Domain:** Next.js App Router layout, chat UI (client-only), Zustand, Tailwind dark theme
**Confidence:** HIGH

## Summary

This phase implements a UI-only Playground at `/playground` that matches the chat UI in `play_ground.png`: top nav, left sidebar (Chat/Images tabs, New Chat, chat list, Settings), main area (header, empty state, message list), and bottom input bar (model selector, attachment, input, auto-scroll, token count, send/clear). The project already uses Next 16 App Router, Zustand 5, and Tailwind with dark-theme tokens (`landing-bg`, `landing-card`, `accent-from`). The docs section provides the pattern: a nested `app/docs/layout.tsx` with a shared header, sidebar, and main content; components live under `components/docs/` and stay under 500 lines. Reuse that pattern for playground: add `app/playground/layout.tsx`, split UI into `components/playground/` (PlaygroundLayout, Sidebar, ChatHeader, ChatInputBar, EmptyState), and a dedicated Zustand store in `store/` for client state (current chat id, chat list, input text, selected model). No icon library is in the project yet; CONTEXT allows Lucide or similar—adding `lucide-react` is the standard choice for many line icons with minimal bundle impact.

**Primary recommendation:** Implement playground with a nested layout and `components/playground/*` using existing Tailwind tokens and Zustand; add `lucide-react` for icons; keep every file under 500 lines by splitting layout, sidebar, header, input bar, and empty state into separate components.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **Branding:** OmniGenAI (not NavyAI) in header and any visible copy.
- **Layout:** Three areas: (1) Top bar — logo + nav links (Models, Playground, API Docs, Pricing, Dashboard); (2) Left sidebar — Chat/Images mode tabs, "+ New Chat", chat list (e.g. "Chat 1" with "0 messages"), Settings at bottom; (3) Main content — chat header (hamburger, title, upload/download/trash/edit icons), empty state ("Start a conversation", "Send a message to begin chatting with AI"), bottom bar with model dropdown (e.g. "gpt-5.3-codex"), attachment, text input ("Type your message…"), Auto-scroll toggle, "~0 tokens", clear (X) and send (paper plane).
- **Styling:** Dark theme (dark grey/black backgrounds, white/light grey text, blue accents for active/highlight). Rounded corners, simple line icons. Match existing project tokens (e.g. landing-bg, landing-card, accent-from) where applicable.
- **File size:** No file over 500 lines. Split into layout components (e.g. PlaygroundLayout, Sidebar, ChatHeader, ChatInputBar, EmptyState) and keep page.tsx thin.
- **State:** Client-only for this phase — e.g. Zustand for current chat id, chat list, input text, selected model; no backend/API calls required yet.
- **Reference:** `screenshots/play_ground.png`; **Route:** `app/playground/page.tsx` (replace stub); **Components:** Under `components/playground/` or `app/playground/_components/` (match project convention). Sidebar: Chat (active) / Images (greyed out), New Chat button, list item "Chat 1" with "0 messages", Settings. Main: empty state with large chat bubble icon and two lines of copy; bottom bar with model selector, paperclip, input, Auto-scroll, token count, X, send. **Icons:** Simple line icons (chat bubble, image, plus, gear, hamburger, upload, download, trash, edit, paperclip, down arrow, X, paper plane). Can use Lucide or similar if already in project.

### Claude's Discretion
- Component folder: `components/playground/` vs `app/playground/_components/` — match project convention (docs use `components/docs/`, so use `components/playground/`).
- Whether to reuse DocsHeader for top bar (same nav links) or create a PlaygroundHeader that mirrors it.

### Deferred Ideas (OUT OF SCOPE)
- Real chat API / Pollinations integration (backend).
- Images mode behavior and image generation UI.
- Upload/download/trash/edit actions (can be UI-only or no-op for now).
- Actual token counting (show "~0 tokens" or placeholder).
</user_constraints>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | 16.x (existing) | App Router, routes, layout | Project already uses; nested layouts for sidebar + main. |
| React | 18.x (existing) | UI | Project standard. |
| Zustand | 5.x (existing) | Client UI state | CONVENTIONS.md: client UI state in `store/` with `use-*-store.ts`. |
| Tailwind CSS | 3.4.x (existing) | Styling | Project tokens: `landing-bg`, `landing-card`, `landing-surface`, `accent-from`, `accent-to`, `border-white/10`. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| lucide-react | latest | Line icons (chat, image, plus, gear, menu, paperclip, send, etc.) | CONTEXT allows "Lucide or similar"; not in project yet; add for playground icons. Tree-shakable, no deps. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| lucide-react | Inline SVGs (as in DocsIntroContent) | Inline SVGs are already used in docs; Lucide reduces boilerplate and keeps icon set consistent. |
| components/playground/ | app/playground/_components/ | CONVENTIONS list `components/` for shared UI; docs use `components/docs/` — use `components/playground/`. |

**Installation:**
```bash
npm install lucide-react
```

## Architecture Patterns

### Recommended Project Structure
```
app/
  playground/
    layout.tsx       # Nested layout: top bar + flex (sidebar + main)
    page.tsx         # Thin: renders main area content (empty state or messages)
components/
  playground/
    PlaygroundLayout.tsx   # Wraps header + sidebar + main (or layout.tsx composes these)
    PlaygroundSidebar.tsx  # Chat/Images tabs, New Chat, chat list, Settings
    ChatHeader.tsx        # Hamburger, title, upload/download/trash/edit (no-op ok)
    ChatInputBar.tsx      # Model dropdown, attachment, input, auto-scroll, token count, clear, send
    EmptyState.tsx        # Chat bubble icon + "Start a conversation" + subtitle
store/
  use-playground-store.ts # currentChatId, chats[], inputText, selectedModel, autoScroll, etc.
```

Follow CONVENTIONS: one component per file, PascalCase; stores `use-kebab-store.ts`.

### Pattern 1: Nested layout (sidebar + main)
**What:** `app/playground/layout.tsx` wraps all playground UI; it renders a top bar (reuse or mirror DocsHeader), then a flex container with sidebar + main. Page only supplies the main content (empty state or future message list).
**When to use:** Any route that needs a persistent sidebar and main content.
**Example:** Matches existing `app/docs/layout.tsx`:
```tsx
// Pattern from app/docs/layout.tsx (project)
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-landing-bg text-white flex flex-col">
      <DocsHeader />
      <div className="flex flex-1 overflow-hidden">
        <DocsSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
```
Playground layout will substitute PlaygroundSidebar and main content area (no max-w wrapper if full-bleed chat).

### Pattern 2: Zustand client-only store
**What:** Single store in `store/use-playground-store.ts` holding chat list, active chat id, input text, selected model, auto-scroll flag. No persistence or API calls this phase.
**When to use:** All interactive playground UI state that is client-only.
**Example:** Align with existing `store/use-app-store.ts`:
```ts
// Pattern from store/use-app-store.ts (project)
import { create } from "zustand";

interface PlaygroundState {
  currentChatId: string | null;
  chats: { id: string; title: string; messageCount: number }[];
  inputText: string;
  selectedModel: string;
  autoScroll: boolean;
  setCurrentChatId: (id: string | null) => void;
  setInputText: (text: string) => void;
  setSelectedModel: (model: string) => void;
  setAutoScroll: (v: boolean) => void;
  addChat: () => void;
  // ... etc.
}

export const usePlaygroundStore = create<PlaygroundState>((set) => ({
  currentChatId: null,
  chats: [{ id: "1", title: "Chat 1", messageCount: 0 }],
  inputText: "",
  selectedModel: "gpt-5.3-codex",
  autoScroll: true,
  setCurrentChatId: (id) => set({ currentChatId: id }),
  setInputText: (text) => set({ inputText: text }),
  // ...
}));
```

### Anti-Patterns to Avoid
- **Single giant page component:** Violates 500-line rule; use layout + Sidebar, ChatHeader, ChatInputBar, EmptyState.
- **Server state or API calls in this phase:** State is client-only; no TanStack Query or fetch in playground for now.
- **New theme tokens for playground:** Use existing `landing-*` and `accent-*` so playground matches docs/landing.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Client state for chat list / input / model | Ad-hoc useState across components | Zustand store in `store/use-playground-store.ts` | CONVENTIONS require client UI state in Zustand; single source of truth, no prop drilling. |
| Many line icons | Custom SVG set or inline SVGs everywhere | lucide-react | Tree-shakable, consistent look, CONTEXT allows it. |
| Layout with sidebar + main | Custom routing or full-page component | Next.js nested layout (`app/playground/layout.tsx`) | Same pattern as docs; preserves layout on navigation. |

**Key insight:** The project already has the patterns (docs layout, Zustand store, Tailwind tokens); reuse them instead of inventing new ones.

## Common Pitfalls

### Pitfall 1: Forgetting "use client" where store or interactivity is used
**What goes wrong:** "use client" is required in any component that uses Zustand or event handlers that update client state. Next 16 App Router defaults to server components.
**Why it happens:** Layout or page uses store or onClick without marking client boundary.
**How to avoid:** Add `"use client";` at top of PlaygroundLayout, Sidebar, ChatInputBar, EmptyState (if they use store or buttons), and any wrapper that uses store.
**Warning signs:** Hydration errors or "Cannot access store outside of component" type errors.

### Pitfall 2: Files growing over 500 lines
**What goes wrong:** CONVENTIONS and CONTEXT both require no file over 500 lines.
**Why it happens:** Putting sidebar + main + input bar in one file.
**How to avoid:** Split at first: PlaygroundLayout (thin), PlaygroundSidebar, ChatHeader, ChatInputBar, EmptyState; extract sub-pieces (e.g. ModelSelector, TokenCount) if any file grows.
**Warning signs:** Single component file approaching 300+ lines.

### Pitfall 3: Inconsistent nav between docs and playground
**What goes wrong:** Playground top bar has different links or order than docs (Models, Playground, API Docs, Pricing, Dashboard).
**Why it happens:** Copy-pasting and changing links.
**How to avoid:** Reuse the same header component (e.g. DocsHeader or a shared SiteHeader) for both docs and playground, or explicitly mirror link array from DocsHeader.
**Warning signs:** Different nav labels or missing "Dashboard" on playground.

## Code Examples

Verified patterns from the project:

### Top bar + full-height flex (docs layout)
```tsx
// Source: app/docs/layout.tsx (project)
<div className="min-h-screen bg-landing-bg text-white flex flex-col">
  <DocsHeader />
  <div className="flex flex-1 overflow-hidden">
    <DocsSidebar />
    <main className="flex-1 overflow-y-auto">...</main>
  </div>
</div>
```

### Sidebar styling (docs)
```tsx
// Source: components/docs/DocsSidebar.tsx (project)
<aside className="w-64 shrink-0 border-r border-white/10 bg-landing-card/80 overflow-y-auto flex flex-col">
```

### Active state (accent)
```tsx
// Source: components/docs/DocsSidebar.tsx (project)
className="... text-white bg-accent-from/20 border-l-2 border-accent-from ..."
```

### Buttons / inputs (dark theme)
```tsx
// Source: components/docs/DocsHeader.tsx (project)
className="text-sm font-medium text-white bg-landing-surface hover:bg-white/10 border border-white/10 rounded-lg px-4 py-2 transition-colors"
```

### Zustand store (project pattern)
```ts
// Source: store/use-app-store.ts (project)
import { create } from "zustand";
export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Pages with layout in each page | Nested layout.tsx per route segment | Next App Router | Use app/playground/layout.tsx for shared shell. |
| Redux or Context for client UI | Zustand | Project choice (CONVENTIONS) | Use Zustand only for playground client state. |

**Deprecated/outdated:** N/A for this phase (UI only, no API).

## Open Questions

1. **Screenshot `play_ground.png` location**
   - What we know: CONTEXT references `screenshots/play_ground.png`; glob search found no file in `screenshots/`.
   - What's unclear: Whether the file exists elsewhere or will be added; layout is fully described in CONTEXT.
   - Recommendation: Implement from CONTEXT description; if the screenshot is added later, do a quick visual pass and adjust.

2. **Shared header component**
   - What we know: DocsHeader has the exact nav (Models, Playground, API Docs, Pricing, Dashboard). Playground needs the same top bar.
   - What's unclear: Whether to extract a shared header (e.g. `components/layout/SiteHeader.tsx`) or duplicate for playground.
   - Recommendation: Reuse DocsHeader in playground layout for consistency and less code; if naming feels wrong, rename to SiteHeader and use in both docs and playground.

## Sources

### Primary (HIGH confidence)
- Project: CONVENTIONS.md, app/docs/layout.tsx, components/docs/*, store/use-app-store.ts, tailwind.config.ts, globals.css — layout, state, styling, file size.
- CONTEXT.md (02-CONTEXT.md) — locked decisions, specifics, deferred.

### Secondary (MEDIUM confidence)
- Web search: Next.js nested layouts (sidebar + main), Zustand 5 create/slices — patterns consistent with project.
- Web search: lucide-react npm, Next.js — install and use for icons.

### Tertiary (LOW confidence)
- None.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — project already uses Next 16, Zustand 5, Tailwind; CONVENTIONS and CONTEXT are explicit.
- Architecture: HIGH — docs layout and store patterns are in codebase; playground is a direct analogue.
- Pitfalls: HIGH — "use client", 500-line rule, and nav consistency are well-established in project and CONTEXT.

**Research date:** 2025-02-28
**Valid until:** ~30 days (stable stack).
