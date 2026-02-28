# Conventions

## File size

- **No file over 500 lines.** Split into smaller modules or components (e.g. `FeatureSection.tsx`, `FeatureSection.types.ts`, `useFeatureSection.ts`).

## Folder structure

```
app/                    # App Router routes
  layout.tsx
  page.tsx              # Landing
  globals.css
  playground/
  dashboard/
    keys/
components/             # Shared UI
  providers/            # Query, Auth, etc.
  ui/                   # Buttons, inputs, cards (add as needed)
  layout/               # Header, footer, sidebar (add as needed)
lib/                    # Pure utilities, API clients, query client
hooks/                  # Custom hooks (data + UI)
store/                  # Zustand stores
types/                  # Shared TypeScript types
```

## State and cache

- **Server state / API data:** TanStack Query (`@tanstack/react-query`). Use in `hooks/` (e.g. `useKeys.ts`).
- **Client UI state:** Zustand in `store/` (e.g. `use-app-store.ts`).
- **Query client:** Configured in `lib/query-client.ts`, wrapped in `components/providers/query-provider.tsx`.

## Naming

- **Components:** PascalCase, one per file.
- **Hooks:** `useSomething.ts`.
- **Stores:** `use-something-store.ts`.
- **Types:** Co-locate in `types/` or next to the feature.

## Adding a new Navy page

1. Add route under `app/` (e.g. `app/docs/page.tsx`).
2. Add components under `components/`; keep each file under 500 lines.
3. Add hooks in `hooks/` if the page fetches or manages server state.
4. Match UI to the screenshot for that page; iterate until satisfied.
