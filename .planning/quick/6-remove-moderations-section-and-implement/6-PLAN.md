---
phase: quick-6
plan: 6
type: execute
wave: 1
depends_on: []
files_modified:
  - app/docs/page.tsx
  - components/docs/docs-nav.ts
  - components/docs/ResponsesSection.tsx
  - components/docs/ModelsSection.tsx
  - components/docs/UsageStatisticsSection.tsx
  - components/docs/docs-snippets.ts
autonomous: true
requirements: []

must_haves:
  truths:
    - "Moderations section is removed from docs (no component, no nav, not rendered)."
    - "Responses section documents response format and streaming with code examples."
    - "Models section documents GET /v1/models with method, path, description, and code example(s)."
    - "Usage Statistics section documents usage/consumption (e.g. GET /account/usage) with method, path, description, and code example(s)."
  artifacts:
    - path: app/docs/page.tsx
      provides: "Docs page without ModerationsSection import or usage."
    - path: components/docs/docs-nav.ts
      provides: "Nav without Moderations item."
    - path: components/docs/ResponsesSection.tsx
      provides: "Responses section with meaningful content (description, code examples for streaming/response format)."
    - path: components/docs/ModelsSection.tsx
      provides: "Models section with EndpointBadge (GET /v1/models), description, CodeExamplesTabs."
    - path: components/docs/UsageStatisticsSection.tsx
      provides: "Usage Statistics section with EndpointBadge (GET /account/usage), description, CodeExamplesTabs."
    - path: components/docs/docs-snippets.ts
      provides: "Snippets for responses (streaming), models (GET), usage (GET)."
  key_links:
    - from: "components/docs/ModelsSection.tsx"
      to: "docs-snippets.ts"
      via: "import modelsCurl, modelsFetch (or equivalent)"
      pattern: "modelsCurl|modelsFetch|modelsNode"
    - from: "components/docs/UsageStatisticsSection.tsx"
      to: "docs-snippets.ts"
      via: "import usageCurl, usageFetch (or equivalent)"
      pattern: "usageCurl|usageFetch"
    - from: "components/docs/ResponsesSection.tsx"
      to: "DocEndpointSection"
      via: "CodeExamplesTabs for streaming/response example"
      pattern: "CodeExamplesTabs"
---

<objective>
Remove the Moderations section from the docs and implement the Responses, Models, and Usage Statistics sections with meaningful content matching the style of ImageGenerationSection / TextToSpeechSection / SpeechToTextSection (DocEndpointSection with EndpointBadge where applicable, Code Examples, Parameters only when the endpoint has request params).
</objective>

<context>
- app/docs/page.tsx currently renders ModerationsSection, ResponsesSection, ModelsSection, UsageStatisticsSection; the latter three are thin wrappers (id, title, short description only).
- Pattern: DocEndpointSection(id, title, method?, path?, description) + optional children: "Code Examples" (CodeExamplesTabs with tabs from docs-snippets), "Parameters" (ParamTable with rows from *-params.ts). GET list endpoints typically need no ParamTable.
- Pollinations: GET /v1/models lists models; account endpoints include GET /account/usage for usage/consumption. Responses = response format and streaming (conceptual; no single endpoint — use description + code examples for streaming, e.g. consuming SSE from chat completions).
- BASE in docs-snippets.ts: "https://api.omnigenai.com/v1". Account usage may be under a different base (e.g. same host /account/usage); confirm from codebase or use https://api.omnigenai.com/account/usage.
</context>

<tasks>

<task type="auto">
  <name>Task 1: Remove Moderations section</name>
  <files>components/docs/ModerationsSection.tsx, app/docs/page.tsx, components/docs/docs-nav.ts</files>
  <action>
    - Delete components/docs/ModerationsSection.tsx.
    - In app/docs/page.tsx: remove the import of ModerationsSection and remove the <ModerationsSection /> node from the JSX (keep order of other sections unchanged).
    - In components/docs/docs-nav.ts: remove the API ENDPOINTS item { label: "Moderations", href: "#moderations", icon: "check" } from the items array.
  </action>
  <verify>
    <automated>grep -L "ModerationsSection\|Moderations\|#moderations" app/docs/page.tsx components/docs/docs-nav.ts 2>/dev/null; test ! -f components/docs/ModerationsSection.tsx</automated>
  </verify>
  <done>Moderations no longer appears in docs page or sidebar; ModerationsSection.tsx is deleted.</done>
</task>

<task type="auto">
  <name>Task 2: Implement Responses section</name>
  <files>components/docs/ResponsesSection.tsx, components/docs/docs-snippets.ts</files>
  <action>
    - Responses section documents response format and streaming (no single endpoint). Use DocEndpointSection with id="responses", title="Responses", description explaining that API responses are JSON by default and chat completions support streaming via stream: true and SSE. Do not set method/path (no EndpointBadge).
    - Add a "Code Examples" subsection: CodeExamplesTabs with at least one tab (e.g. "Fetch" or "cURL") showing how to consume a streaming chat completion response (e.g. fetch with body stream: true, reading reader). Add to docs-snippets.ts: responsesStreamingFetch and optionally responsesStreamingCurl (or a single snippet showing SSE consumption). Export and use in ResponsesSection.
    - Use the same heading styles as other sections: "Code Examples" with className "text-lg font-semibold text-white mb-3". No Parameters table (response format is documented by example).
  </action>
  <verify>
    <automated>grep -q "CodeExamplesTabs\|responsesStreaming" components/docs/ResponsesSection.tsx && grep -q "responsesStreaming" components/docs/docs-snippets.ts</automated>
  </verify>
  <done>Responses section has meaningful description and at least one code example for streaming/response behavior; style matches other doc sections.</done>
</task>

<task type="auto">
  <name>Task 3: Implement Models and Usage Statistics sections</name>
  <files>components/docs/ModelsSection.tsx, components/docs/UsageStatisticsSection.tsx, components/docs/docs-snippets.ts</files>
  <action>
    - Models: DocEndpointSection with id="models", title="Models", method="GET", path="/v1/models", description "List available models and their capabilities." Add "Code Examples" with CodeExamplesTabs. In docs-snippets.ts add modelsCurl and modelsFetch (and optionally modelsNode) for GET request to BASE (or BASE.replace('/v1','') + '/v1/models'). Use BASE consistently; path in badge is /v1/models.
    - Usage Statistics: DocEndpointSection with id="usage-statistics", title="Usage Statistics", method="GET", path="/account/usage", description "View API usage and consumption metrics." Add "Code Examples" with CodeExamplesTabs. In docs-snippets.ts add usageCurl and usageFetch for GET to account usage URL. Use same host as other snippets; account path is typically /account/usage (e.g. https://api.omnigenai.com/account/usage if that is the project base).
    - Both sections: same structure as ImageGenerationSection (EndpointBadge, paragraph, "Code Examples" + CodeExamplesTabs). No ParamTable for these GET list/info endpoints unless they have query params; omit params files.
  </action>
  <verify>
    <automated>grep -q 'method="GET"' components/docs/ModelsSection.tsx && grep -q 'path="/v1/models"' components/docs/ModelsSection.tsx && grep -q "modelsCurl\|modelsFetch" components/docs/ModelsSection.tsx; grep -q 'path="/account/usage"' components/docs/UsageStatisticsSection.tsx && grep -q "usageCurl\|usageFetch" components/docs/UsageStatisticsSection.tsx; grep -qE "modelsCurl|modelsFetch|usageCurl|usageFetch" components/docs/docs-snippets.ts</automated>
  </verify>
  <done>Models section documents GET /v1/models with code examples; Usage Statistics section documents GET /account/usage with code examples; both match existing section style.</done>
</task>

</tasks>

<verification>
- Navigate to /docs and confirm Moderations is not in the sidebar or page.
- Confirm Responses, Models, and Usage Statistics sections show description and code example(s); Models and Usage Statistics show method/path badge.
</verification>

<success_criteria>
- Moderations removed (file deleted, removed from page and nav).
- Responses section has description + code example(s) for response format/streaming.
- Models section has GET /v1/models with description and code example(s).
- Usage Statistics section has GET /account/usage (or project-equivalent) with description and code example(s).
</success_criteria>

<output>
After completion, no SUMMARY required for quick plan; plan is self-contained.
</output>
