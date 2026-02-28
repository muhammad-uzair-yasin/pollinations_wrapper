# Phase 3: Docs pages 6–18 — Context

**Gathered:** 2025-02-28
**Status:** Ready for planning
**Source:** User request — "the other docs page to 18"

## Phase Boundary

Implement the remaining docs sections so every sidebar item under API ENDPOINTS and RESOURCES has matching content on `/docs`. Sections to add (ids already in sidebar):

- **#embeddings** — Embeddings API
- **#image-generation** — Image Generation API
- **#text-to-speech** — Text-to-Speech API
- **#speech-to-text** — Speech-to-Text API
- **#moderations** — Moderations API
- **#responses** — Responses
- **#models** — Models API
- **#usage-statistics** — Usage Statistics
- **#discord** — Discord Community (link/embed or placeholder)
- **#available-models** — Available Models list/table
- **#pricing** — Pricing (table or tiers)

When the user provides screenshots (doc_06.png through doc_18.png), match layout and copy per screenshot. Until then, use placeholder content consistent with Chat Completions (heading, optional endpoint badge, description, optional code block, optional params table).

## Implementation Decisions

- **Branding:** OmniGenAI throughout.
- **Layout:** Same docs layout; add new sections below Vision Support in the same scrollable main column. Reuse EndpointBadge, CodeBlockWithCopy, ParamTable, and section heading styles from Phase 1.
- **File size:** No file over 500 lines. One component per section (e.g. EmbeddingsSection.tsx) or a shared DocEndpointSection component that takes section id, title, description, optional endpoint, optional code, optional params.
- **Scroll-spy:** Section ids must match docs-nav.ts hrefs; ScrollSpy already observes these ids.

## Specifics

- Base URL: https://api.omnigenai.com/v1
- Placeholder endpoint paths: /v1/embeddings, /v1/images/generations, /v1/audio/speech, /v1/audio/transcriptions, /v1/moderations, /v1/models, etc. (align with Pollinations/OpenAI-style when screenshots available)
- Screenshots: User will provide doc_06.png–doc_18.png; implement or refine when provided.

## Deferred

- Backend/real API; UI only. Code examples static.
