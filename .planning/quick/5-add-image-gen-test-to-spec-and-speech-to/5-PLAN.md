---
phase: quick-5
plan: 1
type: execute
wave: 1
depends_on: []
files_modified:
  - components/docs/CodeExamplesTabs.tsx
  - components/docs/docs-snippets.ts
  - components/docs/ImageGenerationSection.tsx
  - components/docs/TextToSpeechSection.tsx
  - components/docs/SpeechToTextSection.tsx
  - components/docs/image-params.ts
  - components/docs/tts-params.ts
  - components/docs/stt-params.ts
autonomous: true
requirements: []
must_haves:
  truths:
    - "Docs reader sees Code Examples (cURL, Python, Node.js, Fetch) for Image Generation, Text-to-Speech, and Speech-to-Text"
    - "Docs reader sees a Parameters table for each of those three sections"
    - "Each section shows endpoint method and path (NavyAI-style)"
  artifacts:
    - path: components/docs/CodeExamplesTabs.tsx
      provides: Configurable code example tabs (accepts tabs prop or defaults to chat)
    - path: components/docs/docs-snippets.ts
      provides: Snippet strings for image, TTS, STT (curl, python, node, fetch)
    - path: components/docs/image-params.ts
      provides: ParamRow[] for image generation endpoint
    - path: components/docs/tts-params.ts
      provides: ParamRow[] for text-to-speech endpoint
    - path: components/docs/stt-params.ts
      provides: ParamRow[] for speech-to-text endpoint
    - path: components/docs/ImageGenerationSection.tsx
      provides: Section with EndpointBadge, Code Examples, Parameters table
    - path: components/docs/TextToSpeechSection.tsx
      provides: Section with EndpointBadge, Code Examples, Parameters table
    - path: components/docs/SpeechToTextSection.tsx
      provides: Section with EndpointBadge, Code Examples, Parameters table
  key_links:
    - from: ImageGenerationSection.tsx
      to: DocEndpointSection + CodeExamplesTabs + ParamTable
      via: method, path, children (Code Examples h3 + tabs, Parameters h3 + rows)
    - from: CodeExamplesTabs.tsx
      to: docs-snippets.ts
      via: optional tabs prop; default chatCompletions* for backward compat
    - from: ParamTable
      to: image-params.ts, tts-params.ts, stt-params.ts
      via: rows prop (ParamRow[])
---

<objective>
Add NavyAI-style Code Examples (cURL, Python, Node.js, Fetch) and Parameters tables to the Image Generation, Text-to-Speech, and Speech-to-Text docs sections so they match the style of screenshots doc_09–doc_14 and Chat Completions.
</objective>

<context>
- Chat Completions already has: EndpointBadge, description, "Code Examples" h3 + CodeExamplesTabs (hardcoded), "Parameters" h3 + ParamTable(chatCompletionsParams).
- DocEndpointSection supports: id, title, subtitle?, method?, path?, description, code?, children? — use it with method/path and children for Code Examples + Parameters.
- Pollinations endpoints: Image GET /image/{prompt} (model param); TTS GET /audio/{text} or POST /v1/audio/speech (model, input, voice); STT POST /v1/audio/transcriptions (file, model).
- ParamRow: name, required, type, description (from components/docs/chat-completions-params.ts).
- Base URL: use same as docs-snippets (e.g. https://api.omnigenai.com or gen.pollinations.ai as appropriate).
</context>

<tasks>

<task type="auto">
  <name>Task 1: Reusable Code Examples and snippets for Image, TTS, STT</name>
  <files>components/docs/CodeExamplesTabs.tsx, components/docs/docs-snippets.ts</files>
  <action>
    - Extend CodeExamplesTabs to accept an optional prop `tabs: { id: string; label: string; code: string }[]`. When provided, render those tabs; when omitted, use existing chat completions tabs (chatCompletionsCurl, etc.) so ChatCompletionsSection remains unchanged.
    - In docs-snippets.ts add and export:
      - Image: imageCurl, imagePython, imageNode, imageFetch for GET /image/{prompt} (or POST if doc standard) with model/prompt. Use BASE consistent with existing (e.g. https://api.omnigenai.com).
      - TTS: ttsCurl, ttsPython, ttsNode, ttsFetch for POST /v1/audio/speech with model, input, voice (and optional output file in curl).
      - STT: sttCurl, sttPython, sttNode, sttFetch for POST /v1/audio/transcriptions with multipart file + model.
    - Keep snippet style consistent with existing chatCompletions* (Authorization header, same BASE if used).
  </action>
  <verify>
    <automated>grep -l "imageCurl\|ttsCurl\|sttCurl" components/docs/docs-snippets.ts && grep -q "tabs" components/docs/CodeExamplesTabs.tsx</automated>
  </verify>
  <done>CodeExamplesTabs accepts optional tabs; docs-snippets exports image*, tts*, stt* for all four languages; ChatCompletionsSection still works without changes.</done>
</task>

<task type="auto">
  <name>Task 2: Parameters tables for Image, TTS, STT</name>
  <files>components/docs/image-params.ts, components/docs/tts-params.ts, components/docs/stt-params.ts</files>
  <action>
    - Create image-params.ts: export ParamRow[] (re-export ParamRow from chat-completions-params or define same interface). Rows for image endpoint: e.g. prompt (required), model (optional, string), n (optional), size (optional) — align with Pollinations GET /image/{prompt} and any POST form.
    - Create tts-params.ts: ParamRow[] for TTS: model, input (required), voice, response_format (optional).
    - Create stt-params.ts: ParamRow[] for STT: file (required), model, language, response_format (optional).
    - Use same ParamRow shape as chat-completions-params (name, required, type, description).
  </action>
  <verify>
    <automated>test -f components/docs/image-params.ts && test -f components/docs/tts-params.ts && test -f components/docs/stt-params.ts && grep -q "ParamRow\|params" components/docs/image-params.ts components/docs/tts-params.ts components/docs/stt-params.ts</automated>
  </verify>
  <done>Three param files exist and export ParamRow[]; ParamTable can consume them.</done>
</task>

<task type="auto">
  <name>Task 3: Wire Image Generation, Text-to-Speech, Speech-to-Text sections</name>
  <files>components/docs/ImageGenerationSection.tsx, components/docs/TextToSpeechSection.tsx, components/docs/SpeechToTextSection.tsx</files>
  <action>
    - ImageGenerationSection: Use DocEndpointSection with id="image-generation", title="Image Generation", method="GET", path="/v1/images/generations" or path="/image/{prompt}" (match Pollinations GET /image/{prompt}), description (keep or refine), and children = (1) h3 "Code Examples" + CodeExamplesTabs with tabs from docs-snippets (imageCurl, imagePython, imageNode, imageFetch), (2) h3 "Parameters" + ParamTable rows={imageParams}. Import image params from image-params.ts.
    - TextToSpeechSection: Same pattern — DocEndpointSection with method="POST", path="/v1/audio/speech", description, children = Code Examples (CodeExamplesTabs with tts* snippets) + Parameters (ParamTable with ttsParams).
    - SpeechToTextSection: Same pattern — DocEndpointSection with method="POST", path="/v1/audio/transcriptions", description, children = Code Examples (CodeExamplesTabs with stt* snippets) + Parameters (ParamTable with sttParams).
    - Match ChatCompletionsSection styling: h3 "Code Examples" / "Parameters" with same classes (text-lg font-semibold text-white mt-8 mb-3 for Parameters).
  </action>
  <verify>
    <automated>grep -c "CodeExamplesTabs\|ParamTable" components/docs/ImageGenerationSection.tsx components/docs/TextToSpeechSection.tsx components/docs/SpeechToTextSection.tsx | awk -F: '{s+=$2} END {exit s>=6 ? 0 : 1}'</automated>
  </verify>
  <done>All three sections render endpoint badge, Code Examples tabs, and Parameters table; /docs shows full NavyAI-style content for image gen, TTS, and STT.</done>
</task>

</tasks>

<verification>
- Visit /docs and confirm Image Generation, Text-to-Speech, Speech-to-Text each have: heading, endpoint badge (method + path), "Code Examples" with cURL / Python / Node.js / Fetch tabs, and "Parameters" table.
- Chat Completions section still shows its existing Code Examples and Parameters without regression.
</verification>

<success_criteria>
- Image Generation, Text-to-Speech, Speech-to-Text sections include Code Examples (four tabs) and Parameters table.
- CodeExamplesTabs is reusable via optional tabs prop; existing Chat Completions usage unchanged.
- All new param files and snippet exports exist and are wired into the three sections.
</success_criteria>

<output>
None (quick plan; no SUMMARY required).
</output>
