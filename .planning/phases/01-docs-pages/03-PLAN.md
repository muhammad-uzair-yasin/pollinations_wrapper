# Phase 1 — Plan: Chat Completions Parameters Table

**Scope:** Implement the Parameters subsection and table that matches `screenshots/doc_04.png` (OmniGenAI branding).

**Reference:** `.planning/phases/01-docs-pages/01-CONTEXT.md`, `components/docs/`

---

## Objective

Add a **Parameters** subsection (under or adjacent to `#chat-completions`) containing a three-column table (PARAMETER, TYPE, DESCRIPTION) with REQUIRED (red badge) / OPTIONAL (green badge), type in monospace, and description copy from the screenshot. Use the existing docs layout and dark theme; keep components reusable and no file over 500 lines.

---

## Files to Create

| File | Purpose |
|------|---------|
| `components/docs/ParamTable.tsx` | Reusable table: accepts rows with `name`, `required`, `type`, `description`; renders header (PARAMETER, TYPE, DESCRIPTION), badges, monospace param/type, description text. |
| `components/docs/chat-completions-params.ts` | Data only: array of parameter rows with exact copy from doc_04 (see table below). Keeps copy out of JSX and allows reuse. |

## Files to Modify

| File | Change |
|------|--------|
| `components/docs/DocsIntroContent.tsx` | Add Chat Completions section (if not yet present) and a **Parameters** subsection with id `#parameters` or as part of `#chat-completions`; render `<ParamTable rows={chatCompletionsParams} />`. If Chat Completions is split into a separate component, add Parameters there. |
| Optional: `components/docs/ChatCompletionsSection.tsx` | If created in another plan (e.g. doc_02/doc_03): add Parameters subsection and `<ParamTable rows={chatCompletionsParams} />`; import params from `chat-completions-params.ts`. |

---

## Parameter Rows (exact copy from screenshot)

Use this copy for the DESCRIPTION column (PARAMETER and TYPE as specified):

| PARAMETER | BADGE | TYPE | DESCRIPTION |
|-----------|--------|------|-------------|
| `model` | REQUIRED | `string` | Model ID to use (e.g., gpt-5.2, claude-sonnet-4.5). Append ":search" for web search (e.g., "gpt-40:search") |
| `messages` | REQUIRED | `array` | List of message objects with role and content. Content can be a string or an array of parts (text, image_url) for vision models |
| `max_tokens` | OPTIONAL | `integer` | Maximum tokens to generate |
| `temperature` | OPTIONAL | `number` | Sampling temperature (0.0-2.0) |
| `top_p` | OPTIONAL | `number` | Nucleus sampling threshold (0.0-1.0) |
| `top_k` | OPTIONAL | `integer` | Top-K sampling parameter (supported by some providers) |
| `stream` | OPTIONAL | `boolean` | Enable streaming responses |
| `stop` | OPTIONAL | `string \| array` | Stop sequence(s) to end generation |
| `seed` | OPTIONAL | `integer` | Random seed for reproducible outputs (supported by some providers) |
| `frequency_penalty` | OPTIONAL | `number` | Penalize repeated tokens based on frequency (-2.0 to 2.0) |

---

## Numbered Tasks

1. **Add param row type and data file**  
   In `components/docs/chat-completions-params.ts`, define a type (e.g. `ParamRow`: `name`, `required`, `type`, `description`) and export `chatCompletionsParams` array with the 10 rows and exact copy above.

2. **Create ParamTable component**  
   In `components/docs/ParamTable.tsx`, implement:
   - Props: `rows: ParamRow[]` (import type from params file or define in same file).
   - Table: semantic `<table>`, three columns PARAMETER, TYPE, DESCRIPTION.
   - Header row: uppercase white text on slightly darker background (e.g. `bg-landing-surface` or similar).
   - Body: each row with parameter name in monospace/code style (e.g. `font-mono text-accent-from` or light blue-purple), TYPE in monospace (e.g. light purple-pink or `text-white/80 font-mono`), DESCRIPTION as plain white text.
   - Badges: REQUIRED = red background, white text, rounded; OPTIONAL = green background, white text, rounded. Small, uppercase.
   - Rows: subtle borders or alternating row background for separation; align TYPE center, others left.

3. **Wire Parameters into docs content**  
   In the docs main content (e.g. `DocsIntroContent.tsx` or a dedicated `ChatCompletionsSection.tsx`):
   - Add a subsection heading "Parameters" (e.g. `<h3>` or `<h2>`), with id if needed for scroll-spy (e.g. `id="parameters"` under chat-completions).
   - Render `<ParamTable rows={chatCompletionsParams} />` below the heading.

4. **Style to match doc_04**  
   Apply dark theme: table container with `border border-white/10`, header and cells use `landing-*` and `text-white`/opacity variants; ensure badges and monospace stand out; keep total line count under 500 per file.

5. **Smoke check**  
   Load `/docs`, scroll to Chat Completions / Parameters; confirm table shows 10 rows, correct badges and copy, and matches doc_04 layout.

---

## Must-haves

- [ ] Table has exactly three columns: **PARAMETER**, **TYPE**, **DESCRIPTION**.
- [ ] REQUIRED badge: red background, white uppercase text.
- [ ] OPTIONAL badge: green background, white uppercase text.
- [ ] All 10 parameters listed with exact description copy from the table above.
- [ ] Parameter names and types rendered in monospace/code style.
- [ ] Reusable `ParamTable` (or equivalent) used by Chat Completions; no file &gt; 500 lines.
- [ ] Uses existing docs layout and dark theme (landing-bg, landing-card/surface, borders, accent if needed).
- [ ] Parameters subsection is under or adjacent to Chat Completions (#chat-completions).

---

## Optional / Deferred

- Adding "Parameters" to sidebar nav (context allows Parameters as subsection without a separate nav item).
- Extra parameters from doc_05 (e.g. presence_penalty, reasoning_effort, response_format, tools, tool_choice) can be a follow-up task.
