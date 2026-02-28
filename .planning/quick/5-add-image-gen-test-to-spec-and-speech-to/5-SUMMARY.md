---
phase: quick-5
plan: 1
subsystem: docs
tags: [docs, api-reference, code-examples, param-table, image, tts, stt]

requires: []
provides:
  - Code Examples (cURL, Python, Node.js, Fetch) for Image Generation, TTS, STT
  - Parameters tables for Image, TTS, STT
  - Reusable CodeExamplesTabs with optional tabs prop
affects: []

tech-stack:
  added: []
  patterns: [DocEndpointSection + EndpointBadge + CodeExamplesTabs + ParamTable]

key-files:
  created:
    - components/docs/image-params.ts
    - components/docs/tts-params.ts
    - components/docs/stt-params.ts
  modified:
    - components/docs/CodeExamplesTabs.tsx
    - components/docs/docs-snippets.ts
    - components/docs/ImageGenerationSection.tsx
    - components/docs/TextToSpeechSection.tsx
    - components/docs/SpeechToTextSection.tsx

key-decisions:
  - "Image Generation documented as POST /v1/images/generations (not GET) to match screenshots doc_09–doc_14"

requirements-completed: []

duration: ~5min
completed: "2026-02-28"
---

# Quick Task 5: Add Image Gen Test to Spec and Speech-To Summary

**NavyAI-style Code Examples and Parameters tables for Image Generation (POST /v1/images/generations), Text-to-Speech, and Speech-to-Text docs sections.**

## Performance

- **Tasks:** 3
- **Files created:** 3 (image-params, tts-params, stt-params)
- **Files modified:** 5 (CodeExamplesTabs, docs-snippets, ImageGenerationSection, TextToSpeechSection, SpeechToTextSection)

## Accomplishments

- CodeExamplesTabs accepts optional `tabs` prop; when omitted, keeps existing chat completions tabs (ChatCompletionsSection unchanged).
- docs-snippets: image* (POST /v1/images/generations), tts* (POST /v1/audio/speech), stt* (POST /v1/audio/transcriptions) in cURL, Python, Node.js, Fetch.
- ParamRow[] for image (prompt, model, n, size), TTS (model, input, voice, response_format), STT (file, model, language, response_format).
- ImageGenerationSection, TextToSpeechSection, SpeechToTextSection each use DocEndpointSection with method/path, "Code Examples" + CodeExamplesTabs, "Parameters" + ParamTable.

## Task Commits

1. **Task 1: Reusable Code Examples and snippets for Image, TTS, STT** — `815e53d` (feat)
2. **Task 2: Parameters tables for Image, TTS, STT** — `ef68858` (feat)
3. **Task 3: Wire Image Generation, Text-to-Speech, Speech-to-Text sections** — `5086d25` (feat)

## Decisions Made

- Image Generation endpoint shown as **POST /v1/images/generations** (not GET /image/{prompt}) to match screenshots doc_09–doc_14 and NavyAI-style API reference.

## Deviations from Plan

None — plan executed as written; endpoint choice for Image (POST /v1/images/generations) was per user/screenshot requirement.

## Self-Check

- [x] image-params.ts, tts-params.ts, stt-params.ts exist
- [x] CodeExamplesTabs has optional tabs; docs-snippets exports image*, tts*, stt*
- [x] All three sections use CodeExamplesTabs and ParamTable with correct method/path

---
*Quick Task 5 — Completed: 2026-02-28*
