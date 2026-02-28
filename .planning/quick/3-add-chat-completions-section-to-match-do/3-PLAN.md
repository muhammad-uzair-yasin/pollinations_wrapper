---
mode: quick
directory: .planning/quick/3-add-chat-completions-section-to-match-do
description: Add Chat Completions section to match doc_03.png (ensure fully implemented)
---

# Plan 3: Chat Completions section — match doc_03

**Reference:** `screenshots/doc_03.png` (NavyAI-style docs: title, subtitle with capital "Interactions", POST + path, description, Code Examples tabs, Parameters table with PARAMETER/TYPE/DESCRIPTION, model/messages rows)

**Goal:** Ensure the Chat Completions section is fully implemented and matches doc_03: verify rendering and structure, then align visible copy and table headers where they differ.

**Constraints:** Do not remove Vision Support or existing parameters; only align copy/headers with doc_03.

---

## Task 1: Verify section on /docs and structure

**Files:** `app/docs/page.tsx`, `components/docs/ChatCompletionsSection.tsx`

**Action:**
- Confirm `ChatCompletionsSection` is imported and rendered on the `/docs` page (e.g. after `DocsIntroContent`).
- Confirm section structure matches doc_03 order: title "Chat Completions", subtitle, EndpointBadge (POST, `/v1/chat/completions`), description paragraph, "Code Examples" heading, CodeExamplesTabs (cURL, Python, Node.js, Fetch), "Parameters" heading, ParamTable, VisionSupport.
- If the section is missing from the docs page, add it; otherwise no code change.

**Verify:** Run `npm run build` (or dev) and open `/docs`; section `#chat-completions` is present and contains the above blocks in order.

**Done:** Chat Completions section is on /docs with structure matching doc_03.

---

## Task 2: Align copy and table headers with doc_03

**Files:** `components/docs/ChatCompletionsSection.tsx`, `components/docs/ParamTable.tsx`, `components/docs/chat-completions-params.ts`

**Action:**
1. **Subtitle** — In `ChatCompletionsSection.tsx`, change the subtitle to use capital "I" in "Interactions":  
   `Create conversational AI Interactions with advanced language models.`
2. **Parameters table headers** — In `ParamTable.tsx`, set thead cell text to match doc_03: `PARAMETER`, `TYPE`, `DESCRIPTION` (all caps). Remove or keep `uppercase` class so the display remains correct.
3. **model param** — In `chat-completions-params.ts`, fix the model example in the description: change `gpt-40:search` to `gpt-4o:search`.
4. **messages param** — Align description with doc_03: use  
   `List of message objects with role and content. Content can be a string or an array of parts.`  
   (Optionally keep the phrase " (text, image_url) for vision models" only if you want to preserve the extra detail; doc_03 shows the shorter text.)

**Verify:** Grep/substring check: subtitle contains "Interactions", ParamTable thead contains "PARAMETER", model description contains "gpt-4o:search". Manual: load `/docs`, scroll to Chat Completions, confirm subtitle and table look like doc_03.

**Done:** Visible copy and parameter table headers match doc_03; Vision Support and all other params unchanged.

---

## Success criteria

- Chat Completions section is present on `/docs` with correct structure.
- Subtitle reads "Create conversational AI Interactions with advanced language models."
- Parameters table shows column headers PARAMETER, TYPE, DESCRIPTION.
- First two parameter descriptions (model, messages) match doc_03; model example uses "gpt-4o:search".
