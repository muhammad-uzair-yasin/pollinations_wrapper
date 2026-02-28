---
phase: quick-8
plan: 8
type: execute
wave: 1
depends_on: []
files_modified:
  - components/docs/DocEndpointSection.tsx
  - components/docs/AuthSection.tsx
  - components/docs/ChatCompletionsSection.tsx
  - components/docs/DocsIntroContent.tsx
autonomous: true
requirements: []

must_haves:
  truths:
    - "Each docs section is visually distinct (bordered, padded, subtle background)"
    - "Heading hierarchy (h1/h2/h3) and spacing are uniform across sections"
    - "Section containers use existing Tailwind/CSS vars (landing-card, landing-surface, accent-from)"
  artifacts:
    - path: components/docs/DocEndpointSection.tsx
      provides: Shared section wrapper for endpoint sections
      contains: "rounded-xl border border-white/10 bg-landing-card or bg-landing-surface"
    - path: components/docs/AuthSection.tsx
      provides: Authentication section with same card wrapper
    - path: components/docs/ChatCompletionsSection.tsx
      provides: Chat Completions section with same card wrapper
    - path: components/docs/DocsIntroContent.tsx
      provides: Introduction section with same card wrapper
  key_links:
    - from: app/docs/page.tsx
      to: "DocsIntroContent, AuthSection, ChatCompletionsSection, ..."
      via: "direct children"
    - from: components/docs/DocEndpointSection.tsx
      to: "EmbeddingsSection, ImageGenerationSection, TextToSpeechSection, SpeechToTextSection, ResponsesSection, ModelsSection, UsageStatisticsSection"
      via: "import and use"
---

<objective>
Add clear visual separation and consistent heading/styling to every section on the docs page so the UI looks professional: section card containers and uniform h1/h2/h3 spacing. No content/copy changes.
</objective>

<context>
- app/docs/page.tsx renders DocsIntroContent + AuthSection + ChatCompletionsSection + EmbeddingsSection + ImageGenerationSection + TextToSpeechSection + SpeechToTextSection + ResponsesSection + ModelsSection + UsageStatisticsSection as direct siblings.
- app/docs/layout.tsx already wraps children in `<div className="max-w-4xl mx-auto px-6">` — no new main wrapper needed.
- DocEndpointSection is used by EmbeddingsSection, ImageGenerationSection, TextToSpeechSection, SpeechToTextSection, ResponsesSection, ModelsSection, UsageStatisticsSection.
- AuthSection, ChatCompletionsSection, and DocsIntroContent's introduction block are standalone (no DocEndpointSection).
- Existing section pattern: `<section id="..." className="scroll-mt-24 mt-12">`, h2 `text-xl font-bold text-accent-from mb-2`.
- Use Tailwind only; vars: --landing-bg, --landing-card, --landing-surface, --accent-from (from app/globals.css).
</context>

<tasks>

<task type="auto">
  <name>Task 1: Section card wrapper and heading in DocEndpointSection</name>
  <files>components/docs/DocEndpointSection.tsx</files>
  <action>
    Wrap the section content in an inner container div so each DocEndpointSection-based section becomes a distinct block. Use a single, consistent section-card class pattern: rounded border, padding, subtle background (e.g. rounded-xl border border-white/10 bg-landing-card/80 or bg-landing-surface, px-6 py-5). Keep the outer &lt;section id={id} className="scroll-mt-24 mt-12"&gt; for scroll anchoring and spacing between sections. Put the card div inside it. Standardize h2: text-xl font-bold text-accent-from and use consistent bottom margin (e.g. mb-4) for the heading so spacing is uniform. Do not change props, copy, or children rendering—only add the wrapper and adjust section-level classes.
  </action>
  <verify>
    <automated>grep -q "rounded-xl border border-white/10" components/docs/DocEndpointSection.tsx && grep -q "scroll-mt-24" components/docs/DocEndpointSection.tsx</automated>
  </verify>
  <done>DocEndpointSection renders each section inside a bordered, padded, subtle-background card; h2 spacing is uniform.</done>
</task>

<task type="auto">
  <name>Task 2: Same section card and heading on standalone sections</name>
  <files>components/docs/AuthSection.tsx, components/docs/ChatCompletionsSection.tsx, components/docs/DocsIntroContent.tsx</files>
  <action>
    Apply the same section-card treatment to the three standalone section roots: (1) AuthSection — wrap the current section content in an inner div with the same classes as in DocEndpointSection (rounded-xl border border-white/10 bg-landing-card/80 or bg-landing-surface, px-6 py-5); keep &lt;section id="authentication" className="scroll-mt-24 mt-12"&gt;. (2) ChatCompletionsSection — same: inner wrapper div with those classes inside &lt;section id="chat-completions" className="scroll-mt-24 mt-12"&gt;. (3) DocsIntroContent — wrap only the introduction block (the &lt;section id="introduction" ...&gt; and its contents) in the same inner card div; keep the existing h1 "API Reference" and feature cards outside the introduction card. Use the same h2 style and margin as in DocEndpointSection (e.g. mb-4) for consistency. Do not change any section content or copy—only add wrappers and align heading margins.
  </action>
  <verify>
    <automated>grep -l "rounded-xl border border-white/10" components/docs/AuthSection.tsx components/docs/ChatCompletionsSection.tsx components/docs/DocsIntroContent.tsx | wc -l | xargs -I{} test {} -eq 3</automated>
  </verify>
  <done>AuthSection, ChatCompletionsSection, and the introduction block in DocsIntroContent each render inside the same style of section card with consistent heading spacing.</done>
</task>

</tasks>

<verification>
- Visit /docs and confirm each section (Introduction, Authentication, Chat Completions, Embeddings, Image Generation, etc.) is a distinct bordered, padded block with subtle background.
- Confirm h2s are visually consistent (size, color, spacing) across sections.
</verification>

<success_criteria>
- Every docs section has a visible container (rounded border, padding, subtle background) and clear separation from adjacent sections.
- Heading hierarchy and spacing are uniform; existing CSS vars (landing-card, landing-surface, accent-from) are used. No content/copy changes.
</success_criteria>

<output>
After execution, document briefly in .planning/quick/8-add-proper-heading-and-styling-in-each-s/8-SUMMARY.md what was changed (files, class names used).
</output>
