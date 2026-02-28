# Phase 2: Playground page (chat UI) — Context

**Gathered:** 2025-02-28
**Status:** Ready for planning
**Source:** Screenshot play_ground.png (NavyAI-style chat UI)

## Phase Boundary

Implement the Playground page at `/playground` to match the chat UI in `screenshots/play_ground.png`: dark-themed layout with top nav, left sidebar (mode tabs, new chat, chat list, settings), main chat area (header, empty state, then messages), and bottom input bar (model selector, attachment, message input, auto-scroll, token counter, send/clear). OmniGenAI branding; UI only first (no real API calls required for this phase).

## Implementation Decisions

- **Branding:** OmniGenAI (not NavyAI) in header and any visible copy.
- **Layout:** Three areas: (1) Top bar — logo + nav links (Models, Playground, API Docs, Pricing, Dashboard); (2) Left sidebar — Chat/Images mode tabs, “+ New Chat”, chat list (e.g. “Chat 1” with “0 messages”), Settings at bottom; (3) Main content — chat header (hamburger, title, upload/download/trash/edit icons), empty state (“Start a conversation”, “Send a message to begin chatting with AI”), bottom bar with model dropdown (e.g. “gpt-5.3-codex”), attachment, text input (“Type your message…”), Auto-scroll toggle, “~0 tokens”, clear (X) and send (paper plane).
- **Styling:** Dark theme (dark grey/black backgrounds, white/light grey text, blue accents for active/highlight). Rounded corners, simple line icons. Match existing project tokens (e.g. landing-bg, landing-card, accent-from) where applicable.
- **File size:** No file over 500 lines. Split into layout components (e.g. PlaygroundLayout, Sidebar, ChatHeader, ChatInputBar, EmptyState) and keep page.tsx thin.
- **State:** Client-only for this phase — e.g. Zustand for current chat id, chat list, input text, selected model; no backend/API calls required yet.

## Specifics

- **Reference:** `screenshots/play_ground.png`
- **Route:** `app/playground/page.tsx` (already exists as stub; replace with full layout).
- **Components:** Under `components/playground/` or `app/playground/_components/` (match project convention). Sidebar with Chat (active) / Images (greyed out), New Chat button, list item “Chat 1” with “0 messages”, Settings. Main: empty state with large chat bubble icon and two lines of copy; bottom bar with model selector, paperclip, input, Auto-scroll, token count, X, send.
- **Icons:** Use simple line icons (chat bubble, image, plus, gear, hamburger, upload, download, trash, edit, paperclip, down arrow, X, paper plane). Can use Lucide or similar if already in project.

## Deferred

- Real chat API / Pollinations integration (backend).
- Images mode behavior and image generation UI.
- Upload/download/trash/edit actions (can be UI-only or no-op for now).
- Actual token counting (show “~0 tokens” or placeholder).

---

*Phase: 02-playground-page-chat-ui-from-play-ground-png*
*Context gathered: 2025-02-28 from play_ground.png*
