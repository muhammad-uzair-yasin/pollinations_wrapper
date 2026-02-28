---
mode: quick
directory: .planning/quick/4-create-models-page-like-screenshots
description: Create models page like screenshots/models_page.png
---

# Plan 4: Models page (like models_page.png)

**Reference:** `screenshots/models_page.png` — dark-themed Models/Marketplace page with category cards, search/filters, and model grid.

**Goal:** Add a `/models` route that matches the screenshot: category bar (ALL, CHAT, IMAGE, SPEECH, AUDIO, MODERATION, EMBEDDING), search + All Types / All Providers dropdowns, count + grid/list toggle, and a grid of model cards (icon, name, provider, tags, +number, expand arrow).

**Constraints:** Use existing DocsHeader and dark theme (landing-bg, landing-card, accent). Keep page and components within file size limits; use mock data for models.

---

## Task 1: Models route and layout

**Files:** `app/models/layout.tsx`, `app/models/page.tsx`, `components/models/ModelsPageContent.tsx`

**Action:**
- Create `app/models/layout.tsx`: DocsHeader + full-width content wrapper (same pattern as playground layout, no sidebar).
- Create `app/models/page.tsx`: render `ModelsPageContent` (client component).
- Create `ModelsPageContent`: container that renders CategoryCards, SearchFilterBar, and ModelsGrid; manage filter/search/view state locally.

**Verify:** `/models` loads with header and empty content area; no console errors.

**Done:** Models route exists and shows header + content shell.

---

## Task 2: Category cards and search/filter bar

**Files:** `components/models/CategoryCards.tsx`, `components/models/SearchFilterBar.tsx`, `lib/models-data.ts` (or inline counts)

**Action:**
- CategoryCards: horizontal row of 7 cards (ALL, CHAT, IMAGE, SPEECH, AUDIO, MODERATION, EMBEDDING) with icon, count, label. ALL selected by default; click updates selected category and notifies parent (callback or context).
- SearchFilterBar: search input "Search models...", "All Types" dropdown, "All Providers" dropdown, "X of Y models" text, grid/list view toggle (icons). Callbacks for search, type, provider, view.
- Add mock category counts (e.g. 182, 139, 23, 10, 4, 3, 3) and pass to CategoryCards.

**Verify:** Category cards and filter bar render; selecting a category and typing in search updates state (can log or pass to grid).

**Done:** Category bar and filter bar match screenshot layout and behavior.

---

## Task 3: Model cards grid

**Files:** `components/models/ModelCard.tsx`, `components/models/ModelsGrid.tsx`, `types/models.ts`, mock data in `lib/models-data.ts`

**Action:**
- types/models.ts: `Model` type (id, name, provider, type/category, tags: capability + tier e.g. chat, image, Premium, Plus, Max, Free, versionOrCount number).
- lib/models-data.ts: mock array of ~15–20 models (e.g. claude-haiku-4.5, codestral-2508, command-r, etc.) with provider, tags, +number.
- ModelCard: icon by type, model name, provider, tags as badges (chat=blue, image=pink, Premium/Plus/Max/Free with distinct colors), +N top-right, chevron-down right. Rounded dark card.
- ModelsGrid: receives filtered models list and view mode (grid/list); grid = 3-col responsive grid, list = single column; map to ModelCard.

**Verify:** Grid shows model cards with correct styling; list view shows same cards in single column.

**Done:** Model grid and cards match screenshot; filtering by category/search narrows list (filter logic in ModelsPageContent or a small hook).

---

## Success criteria

- `/models` page loads with DocsHeader and dark theme.
- Category bar shows 7 categories with counts; one selectable.
- Search bar, All Types, All Providers, count "X of Y models", grid/list toggle present.
- Model cards show icon, name, provider, tags (chat/image + tier), +number, expand arrow.
- Filtering by category and search reduces visible models; count updates.
