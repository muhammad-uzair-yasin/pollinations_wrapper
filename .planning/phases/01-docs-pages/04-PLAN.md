# Phase 1 — Plan 04: Remaining Chat Completions Parameters & Vision Support

**Scope:** Implement the remaining Chat Completions parameter rows and the Vision Support subsection to match `screenshots/doc_05.png`. OmniGenAI branding; same dark docs layout; no file over 500 lines.

**Reference:** `.planning/phases/01-docs-pages/01-CONTEXT.md`, `components/docs/`, `screenshots/doc_05.png`.

---

## Objective

1. Add five additional parameter rows to the Chat Completions Parameters table: `presence_penalty`, `reasoning_effort`, `response_format`, `tools`, `tool_choice`, each with OPTIONAL badge and correct TYPE/DESCRIPTION as in the screenshot.
2. Add a Vision Support subsection below the Parameters table: light bulb icon + heading, description text with `image_url` as a link, and a JSON code example (user message with text + `image_url` part).

---

## Files to Create

| File | Purpose |
|------|---------|
| `components/docs/VisionSupport.tsx` | Vision Support subsection: icon, heading, body text with `image_url` link, code block (Copy button). Keep under ~80 lines. |

---

## Files to Modify

| File | Changes |
|------|--------|
| Parameters table component | Add five rows (see Data below). If the table is data-driven, extend the rows array; if it is a single component that owns the table, add the five rows in the same table. Component may live in e.g. `components/docs/ChatCompletionsSection.tsx` or a dedicated `ParamsTable.tsx` / `ChatCompletionsParamsTable.tsx` (depending on Phase 1 prior work). |
| Chat Completions section / docs content | Render `VisionSupport` as a sibling subsection immediately after the Parameters table (same section or same parent). Ensure scroll target for Parameters (e.g. `#chat-completions-parameters` or within `#chat-completions`) and optional `#vision-support` if sidebar or scroll-spy needs it. |

*Note:* If the Parameters table does not exist yet (DOCS-04), this plan assumes it will be created in a separate task; this plan only adds the *remaining* rows and the Vision subsection. If the table is implemented in the same phase, the same table component should be extended.

---

## Data: Additional Parameter Rows

Append these rows to the Chat Completions Parameters table. Badge: OPTIONAL (same style as existing optional params, e.g. grey/green pill). Type and Description styling: match existing (e.g. type in purple/magenta pill, description in light gray).

| Parameter | Type | Description |
|-----------|------|-------------|
| `presence_penalty` | `number` | Penalize tokens based on presence (-2.0 to 2.0) |
| `reasoning_effort` | `string` | Control thinking depth: "none", "minimal", "low", "medium", "high", "xhigh" (for thinking-capable models) |
| `response_format` | `object` | Force output format: { type: "json_object" }, { type: "json_schema", json_schema: (...) }, or { type: "text" } |
| `tools` | `array` | List of tool/function definitions for function calling |
| `tool_choice` | `string \| object` | Control tool usage: "auto", "none", "required", or { type: "function", function: { name: "..." } } |

---

## Vision Support: Copy and Behavior

- **Heading:** Light bulb icon (outline, same style as other section icons) + "Vision Support".
- **Body:** “Many models support image inputs via the `image_url` content type in messages.” — render `image_url` as an inline link (e.g. `#vision-support` or anchor to the code example).
- **Code example (JSON):**
  - One message object: `role: "user"`, `content` an array of two parts:
    - `{ "type": "text", "text": "What's this image?" }`
    - `{ "type": "image_url", "image_url": { "url": "https://example.com/image.png" } }`
  - Same code block styling as existing docs (dark background, border, Copy button). Keys in one color, string values in another (e.g. green) to match screenshot if desired.

---

## Numbered Tasks

1. **Extend Parameters table**  
   In the component that renders the Chat Completions Parameters table, add five rows: `presence_penalty`, `reasoning_effort`, `response_format`, `tools`, `tool_choice`. Use OPTIONAL badge and types/descriptions from the Data table above.

2. **Create VisionSupport component**  
   New file `components/docs/VisionSupport.tsx`: light bulb icon + “Vision Support” heading, paragraph with `image_url` as link, then code block with the JSON example and Copy button. Use existing docs styles (e.g. `bg-landing-surface`, `border border-white/10`, existing CopyButton pattern from `DocsIntroContent` or shared).

3. **Wire VisionSupport into docs content**  
   In the docs page or the Chat Completions section component, render `VisionSupport` directly after the Parameters table (same section or same parent). Preserve existing section IDs for scroll-spy.

4. **Visual and copy pass**  
   Confirm OPTIONAL badges, type pills, and description text match doc_05; confirm Vision heading, body text, and code block match screenshot (icon, link, JSON structure).

---

## Must-haves

- [ ] All five parameters present in the table with correct names, OPTIONAL badge, type, and description.
- [ ] Vision Support subsection: light bulb icon + “Vision Support” heading.
- [ ] Body text includes “image inputs via the `image_url` content type in messages” with `image_url` as a link.
- [ ] Code example is valid JSON: `role` "user", `content` array with one `type: "text"` part and one `type: "image_url"` part with `image_url.url` (e.g. https://example.com/image.png).
- [ ] Dark theme and existing docs layout; no new file over 500 lines.
- [ ] OmniGenAI branding (no NavyAI in copy).

---

**Output:** Execute the numbered tasks above; when done, the docs page matches the remaining parameters and Vision Support in `screenshots/doc_05.png`.
