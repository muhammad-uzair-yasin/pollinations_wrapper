# Roadmap

## Phase 1: Docs pages from screenshots

**Goal:** Implement all docs page sections to match screenshots doc_02–doc_05 (Authentication, Chat Completions with code examples, parameters table, Vision Support). OmniGenAI branding; same layout/sidebar; files under 500 lines.

**Requirements:** DOCS-02, DOCS-03, DOCS-04, DOCS-05

**Success criteria:**
1. Authentication section visible at #authentication with header, description, code block, info box.
2. Chat Completions section at #chat-completions with endpoint badge, description, code examples (tabs), parameters table, Vision Support.
3. Sidebar active state and scroll-spy work for new sections.
4. No file exceeds 500 lines.

**Plans:** 01–04 executed. Status: complete.

### Phase 2: Playground page (chat UI from play_ground.png)

**Goal:** Implement the Playground page at `/playground` to match the chat UI in play_ground.png: top nav, sidebar (Chat/Images tabs, New Chat, chat list, Settings), main chat area with empty state and message input bar (model selector, attachment, input, auto-scroll, token count, send). OmniGenAI branding; dark theme; no file over 500 lines; UI only.

**Requirements:** (none in REQUIREMENTS.md yet; phase is screenshot-driven)

**Depends on:** Phase 1

**Plans:** 2 plans (2 waves)

Plans:
- [ ] 02-01-PLAN.md (Wave 1: lucide + store + layout shell)
- [ ] 02-02-PLAN.md (Wave 2: sidebar, empty state, header, input bar, wire)

### Phase 3: Docs pages 6–18 (remaining API sections)

**Goal:** Implement the remaining docs sections (Embeddings, Image Generation, Text-to-Speech, Speech-to-Text, Moderations, Responses, Models, Usage Statistics, and optionally Resources) so each sidebar item has matching content. Match screenshots doc_06–doc_18 when provided; same layout, OmniGenAI branding, no file over 500 lines.

**Requirements:** (screenshot-driven; DOCS-06 through DOCS-18 as needed)

**Depends on:** Phase 1

**Plans:** 0 plans
