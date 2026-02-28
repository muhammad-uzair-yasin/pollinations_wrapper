# Phase 1: Docs pages — Context

**Gathered:** 2025-02-28
**Status:** Ready for planning
**Source:** User request + screenshots doc_02–doc_05

## Phase Boundary

Implement the remaining docs page sections so the /docs page matches the provided screenshots. Four sections:

1. **Authentication** (doc_02) — Section #authentication: heading, subtitle, description, Authorization header code block, “Get Your API Key” info box with link to Dashboard. Sidebar shows Authentication active.
2. **Chat Completions intro** (doc_02 + doc_03) — Section #chat-completions: heading, subtitle, POST /v1/chat/completions badge, description, Code Examples with language tabs (cURL, Python, Node.js, Fetch), code block with Copy button.
3. **Chat Completions Parameters** (doc_04) — Parameters table: PARAMETER, TYPE, DESCRIPTION; REQUIRED (red) / OPTIONAL (green) badges; rows for model, messages, max_tokens, temperature, top_p, top_k, stream, stop, seed, frequency_penalty, etc.
4. **Chat Completions extended + Vision** (doc_05) — More parameters (seed, frequency_penalty, presence_penalty, reasoning_effort, response_format, tools, tool_choice). Vision Support subsection with description and code example for image_url in messages.

## Implementation Decisions

- **Branding:** OmniGenAI (replace any NavyAI in copy).
- **Layout:** Reuse existing docs layout (DocsHeader, DocsSidebar, same main content area). New content is added as sections with ids for scroll-spy (#authentication, #chat-completions; Parameters and Vision can be subsections or same section).
- **Styling:** Dark theme; existing landing/docs colors (landing-bg, landing-card, accent-from, etc.). Code blocks with border, Copy button. Info box with light blue-gray background and lightbulb icon.
- **File size:** No file over 500 lines. Split into components (e.g. AuthSection, ChatCompletionsSection, ParamsTable, VisionSupport).
- **Sidebar:** Already has Authentication and Chat Completions links; scroll-spy and active state already implemented.

## Specifics

- Screenshots: `screenshots/doc_02.png` (Authentication + Chat Completions start), `doc_03.png` (Code Examples + Parameters start), `doc_04.png` (Parameters table), `doc_05.png` (More parameters + Vision Support).
- Base URL in docs: https://api.omnigenai.com/v1
- API key placeholder: YOUR_API_KEY

## Deferred

- Backend/real API; this is UI only. Code examples are static.
