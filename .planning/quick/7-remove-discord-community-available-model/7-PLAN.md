---
phase: quick-7
plan: 7
type: execute
wave: 1
depends_on: []
files_modified:
  - components/docs/docs-nav.ts
  - components/docs/ResourcesSection.tsx
  - app/docs/page.tsx
autonomous: true
---

<objective>
Remove Discord Community, Available Models, and Pricing from the docs: strip them from the sidebar nav and from the Resources content; remove or empty ResourcesSection so the docs page no longer shows these three sections.
</objective>

<context>
- components/docs/docs-nav.ts: RESOURCES section has three items (Discord Community, Available Models, Pricing).
- components/docs/ResourcesSection.tsx: Renders three sections (id="discord", id="available-models", id="pricing").
- app/docs/page.tsx: Renders <ResourcesSection />.
</context>

<tasks>

<task type="auto">
  <name>Task 1: Remove RESOURCES from docs nav</name>
  <files>components/docs/docs-nav.ts</files>
  <action>
    Remove the entire RESOURCES section from docsNavSections (the third element: title "RESOURCES" with the three items Discord Community, Available Models, Pricing). After removal, docsNavSections must still be a valid array with GETTING STARTED and API ENDPOINTS only.
  </action>
  <verify>
    <automated>grep -q "RESOURCES\|#discord\|#available-models\|#pricing" components/docs/docs-nav.ts && echo "FAIL: still present" || echo "OK"</automated>
  </verify>
  <done>Sidebar no longer shows RESOURCES or any of the three links.</done>
</task>

<task type="auto">
  <name>Task 2: Remove Resources content and usage</name>
  <files>components/docs/ResourcesSection.tsx, app/docs/page.tsx</files>
  <action>
    1) In ResourcesSection.tsx: Remove the three sections (discord, available-models, pricing). With no content left, make the component return null.
    2) In app/docs/page.tsx: Remove the ResourcesSection import and the <ResourcesSection /> usage so the docs page no longer renders it.
    Optionally delete components/docs/ResourcesSection.tsx after step 1 if you prefer not to keep an empty component file.
  </action>
  <verify>
    <automated>grep -L "ResourcesSection" app/docs/page.tsx && ! grep -q "id=\"discord\"\|id=\"available-models\"\|id=\"pricing\"" components/docs/ResourcesSection.tsx 2>/dev/null || test ! -f components/docs/ResourcesSection.tsx; echo "OK"
  </automated>
  </verify>
  <done>Docs page no longer shows Discord, Available Models, or Pricing sections; ResourcesSection is unused or removed.</done>
</task>

</tasks>

<verification>
- Docs sidebar has no RESOURCES block.
- Docs scrollable content has no Discord Community, Available Models, or Pricing sections.
</verification>

<success_criteria>
- docs-nav.ts has no RESOURCES section.
- ResourcesSection content removed and component unused (return null or file deleted); app/docs/page.tsx does not render ResourcesSection.
</success_criteria>

<output>
After completion, no SUMMARY required for quick plans.
</output>
