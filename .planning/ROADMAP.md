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

**Plans:** 2/2 plans complete

Plans:
- [ ] 02-01-PLAN.md (Wave 1: lucide + store + layout shell)
- [ ] 02-02-PLAN.md (Wave 2: sidebar, empty state, header, input bar, wire)

### Phase 3: Docs pages 6–18 (remaining API sections)

**Goal:** Implement the remaining docs sections (Embeddings, Image Generation, Text-to-Speech, Speech-to-Text, Moderations, Responses, Models, Usage Statistics, and optionally Resources) so each sidebar item has matching content. Match screenshots doc_06–doc_18 when provided; same layout, OmniGenAI branding, no file over 500 lines.

**Requirements:** (screenshot-driven; DOCS-06 through DOCS-18 as needed)

**Depends on:** Phase 1

**Plans:** 3/3 plans complete

Plans:
- [x] 03-01-PLAN.md — Wave 1: DocEndpointSection + EmbeddingsSection + ImageGenerationSection (completed 2026-02-28)
- [x] 03-02-PLAN.md — Wave 2: TextToSpeech, SpeechToText, Moderations, Responses, Models, UsageStatistics, ResourcesSection (completed 2026-02-28)
- [x] 03-03-PLAN.md — Wave 3: Wire all sections into app/docs/page.tsx + verify (completed 2026-02-28)

### Phase 4: Dashboard sidebar and Overview page

**Goal:** User has a Navy-style dashboard shell with sidebar (logo, MENU nav, active state, badges, Upgrade Plan, Command Palette ⌘K) and an Overview page matching overview_page.png.

**Depends on:** Phase 3

**Requirements:** DASH-01, DASH-02

**Success Criteria** (what must be TRUE):
  1. User sees dashboard sidebar with logo, MENU nav items, active state, badges, Upgrade Plan, and Command Palette (⌘K) entry.
  2. User can navigate sidebar items and see the active item highlighted.
  3. User sees Overview page content matching overview_page.png when selecting Overview.
  4. User can trigger Command Palette (⌘K) from the dashboard.

**Plans:** 2/2 plans complete

Plans:
- [x] 04-01-PLAN.md — Dashboard shell: sidebar (logo, MENU nav, active state, badges, Upgrade Plan, Command Palette ⌘K) — 2026-02-28
- [x] 04-02-PLAN.md — Overview page content matching overview_page.png (cards, charts, table) — 2026-02-28

### Phase 5: API Keys page

**Goal:** User sees the API Keys page matching apikye_page.png (list/create/revoke keys layout and content).

**Depends on:** Phase 4

**Requirements:** DASH-03

**Success Criteria** (what must be TRUE):
  1. User sees API Keys page layout and content matching apikye_page.png.
  2. User can reach API Keys from the sidebar and the page renders correctly.

**Plans:** 1/1 plans complete

Plans:
- [x] 05-01-PLAN.md — API Keys page content and components (toolbar, table, pagination) matching apikye_page.png; human verify layout and sidebar access (completed 2026-02-28)

### Phase 6: Playground page (dashboard)

**Goal:** User sees the Playground page inside the dashboard matching playground_page.png.

**Depends on:** Phase 5

**Requirements:** DASH-04

**Success Criteria** (what must be TRUE):
  1. User sees Playground page in dashboard matching playground_page.png.
  2. User can navigate to Playground from the dashboard sidebar and see the correct layout.

**Plans:** 2/2 plans complete

Plans:
- [x] 06-01-PLAN.md — Dashboard Playground route, main area (title, tabs, toolbar, empty state, input), right sidebar (CONFIGURATION + PARAMETERS); human verify layout — 2026-02-28
- [x] 06-02-PLAN.md — Gap closure: sidebar/Command Palette → /dashboard/playground + active state; PlaygroundPageContent tabs, toolbar, empty state, message input — 2026-02-28

### Phase 7: Models page

**Goal:** User sees the Models page matching model_page.png.

**Depends on:** Phase 6

**Requirements:** DASH-05

**Success Criteria** (what must be TRUE):
  1. User sees Models page content and layout matching model_page.png.
  2. User can navigate to Models from the dashboard sidebar.

**Plans:** 1/1 plans complete

Plans:
- [ ] 07-01-PLAN.md — Models page content (header, category stats, controls, grid) and sidebar link

### Phase 8: Analytics page

**Goal:** User sees the Analytics page matching analytic_page.png.

**Depends on:** Phase 7

**Requirements:** DASH-06

**Success Criteria** (what must be TRUE):
  1. User sees Analytics page content and layout matching analytic_page.png.
  2. User can navigate to Analytics from the dashboard sidebar.

**Plans:** 1/1 plans complete

Plans:
- [ ] 08-01-PLAN.md — Analytics route, sidebar link, page shell; donut and bar charts with mock data and Export CSV

### Phase 9: Billing page(s)

**Goal:** User sees Billing page(s) matching billing_page.png and billing_page_part_02.png.

**Depends on:** Phase 8

**Requirements:** DASH-07

**Success Criteria** (what must be TRUE):
  1. User sees Billing page content matching billing_page.png.
  2. User sees additional Billing content/sections matching billing_page_part_02.png where applicable.
  3. User can navigate to Billing from the dashboard sidebar.

**Plans:** 1/1 plans complete

Plans:
- [x] 09-01-PLAN.md — Billing route, summary cards, Purchase Plan + Your Invoices, Compare Plans section (completed 2026-02-28)
