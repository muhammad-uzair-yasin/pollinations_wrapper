# Phase 1 — Chat Completions intro & Code Examples: Plan

**Scope:** Implement the Chat Completions intro and Code Examples subsection only (matches `screenshots/doc_02.png` and `screenshots/doc_03.png`).  
**Reference:** [01-CONTEXT.md](./01-CONTEXT.md)

---

## Objective

Add a docs section with `id="chat-completions"` that includes:

- **Heading:** "Chat Completions"
- **Subtitle:** "Create conversational AI interactions with advanced language models."
- **Endpoint block:** Green "POST" badge + path `/v1/chat/completions`
- **Description:** One paragraph covering streaming, multi-turn, vision, web search, tool calling, and parameters
- **Code Examples subsection:**
  - Tabs: cURL (active by default), Python, Node.js, Fetch
  - Code block showing cURL POST to `https://api.omnigenai.com/v1/chat/completions` with `Content-Type: application/json`, `Authorization: Bearer YOUR_API_KEY`, `model` (e.g. `gpt-4o`), and `messages` (e.g. "Tell me a fun fact.")
  - Copy button on the code block

All styling must match the existing docs layout and dark theme (landing-bg, landing-card, accent-from, etc.). No file over 500 lines.

---

## Files to Create / Modify

| Action | Path | Purpose |
|--------|------|--------|
| **Create** | `components/docs/EndpointBadge.tsx` | Reusable endpoint row: method badge (e.g. POST, green) + path. |
| **Create** | `components/docs/CodeBlockWithCopy.tsx` | Code block wrapper with Copy button; accepts `code: string`, optional `language` for future syntax highlighting. |
| **Create** | `components/docs/CodeExamplesTabs.tsx` | Tabbed code examples: tabs (cURL, Python, Node.js, Fetch), one code block per tab, Copy on the visible block. |
| **Create** | `components/docs/ChatCompletionsSection.tsx` | Chat Completions section: heading, subtitle, EndpointBadge, description, "Code Examples" subsection using CodeExamplesTabs. |
| **Modify** | `app/docs/page.tsx` | Compose page: render `DocsIntroContent` and `ChatCompletionsSection` so `#chat-completions` is in the main content flow. |
| **Optional** | `components/docs/DocsIntroContent.tsx` | If we extract `CopyButton` to a shared component, add a small re-export or use the new `CodeBlockWithCopy` pattern only in docs code blocks (no change required if CopyButton stays inline for Base URL only). |

---

## Numbered Tasks

1. **Add `EndpointBadge`**  
   - Props: `method: string`, `path: string`.  
   - Render: green badge for method (e.g. "POST"), then path in a neutral code/surface style (e.g. `bg-landing-surface border border-white/10 rounded-lg`), aligned in a row.  
   - Keep file under ~40 lines.

2. **Add `CodeBlockWithCopy`**  
   - Props: `code: string`, optional `language?: string`.  
   - Render: container with border (e.g. `bg-landing-surface border border-white/10 rounded-lg`), `<pre><code>` with the raw code (whitespace preserved), and a Copy button (reuse same behavior as `DocsIntroContent`’s CopyButton: copy `code`, show "Copied!" briefly).  
   - Position Copy button top-right of the block.  
   - Keep file under ~55 lines.

3. **Add `CodeExamplesTabs`**  
   - State: active tab id (e.g. `"curl" | "python" | "node" | "fetch"`), default `"curl"`.  
   - Tabs UI: four tabs (cURL, Python, Node.js, Fetch); active tab styled with accent (e.g. border-b-2 border-accent-from or similar).  
   - Content: one `CodeBlockWithCopy` per tab; static code strings for each language.  
   - cURL: POST to `https://api.omnigenai.com/v1/chat/completions`, headers `Content-Type: application/json`, `Authorization: Bearer YOUR_API_KEY`, body `{"model":"gpt-4o","messages":[{"role":"user","content":"Tell me a fun fact."}]}` (format with line breaks as in screenshot).  
   - Python: `requests.post(...)` or equivalent with same URL, headers, and body.  
   - Node.js: `fetch()` or `axios` with same.  
   - Fetch: browser `fetch()` with same.  
   - Keep file under ~180 lines (or split static snippets into a small `docs-snippets.ts` if needed to stay under 500).

4. **Add `ChatCompletionsSection`**  
   - Section element with `id="chat-completions"` and `className` including `scroll-mt-24` for scroll-spy.  
   - Heading: "Chat Completions" (match existing docs h2 style, e.g. `text-xl font-bold text-accent-from` or as in DocsIntroContent).  
   - Subtitle: "Create conversational AI interactions with advanced language models."  
   - Endpoint: `<EndpointBadge method="POST" path="/v1/chat/completions" />`.  
   - Description: "Create chat completions using advanced language models. Supports streaming, multi-turn conversations, vision (image inputs), web search, tool/function calling, and various parameters for controlling output."  
   - Subsection heading: "Code Examples".  
   - Render `CodeExamplesTabs`.  
   - Keep file under ~80 lines.

5. **Wire into docs page**  
   - In `app/docs/page.tsx`, import `ChatCompletionsSection` and render it after `DocsIntroContent` inside the same main content container (layout already provides `max-w-4xl` and padding).  
   - Ensure no duplicate wrappers that would break scroll-spy; section order: Introduction, then Chat Completions.

6. **Visual pass**  
   - Confirm POST badge is green and endpoint path is clearly readable.  
   - Confirm Code Examples tabs show cURL as default and Copy works for the visible code.  
   - Confirm spacing and typography match doc_02/doc_03 and existing docs (e.g. Introduction, Base URL block).

---

## Must-haves

- **Section id and scroll-spy:** The Chat Completions block is the only element with `id="chat-completions"` so the sidebar link and ScrollSpy correctly highlight "Chat Completions" when in view.
- **Code Examples with cURL default and Copy:** Tabs include cURL, Python, Node.js, and Fetch; cURL is selected by default; the visible code block has a working Copy button that copies the current tab’s code.
- **Exact copy and endpoint:** Endpoint shown as POST + `/v1/chat/completions`; description and code use base URL `https://api.omnigenai.com/v1`, placeholder `YOUR_API_KEY`, and a simple `model`/`messages` example (e.g. "Tell me a fun fact.").
- **No file over 500 lines:** Split into the components listed above; move static code strings to a separate snippet file if a file would otherwise exceed the limit.

---

## Out of scope (this plan)

- Authentication section (#authentication)
- Chat Completions Parameters table and Vision Support (doc_04, doc_05)
- Syntax highlighting (optional later); plain `<pre><code>` is acceptable for Phase 1.
- Backend or real API; all code examples are static.
