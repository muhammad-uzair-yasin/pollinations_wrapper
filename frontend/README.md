# Pollinations White-Label (Navy-Style)

White-label API product that mirrors [Navy API](https://api.navy/) UI (landing, playground, dashboard, keys) with Pollinations under the hood. Built for offering to your clients under your brand.

## Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind
- **State:** Zustand (client), TanStack Query (server/cache)
- **Later:** Supabase (auth + DB), Node/Express or Python backend proxying to Pollinations

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Route | Purpose |
|-------|---------|
| `/` | Landing (Navy-style) |
| `/playground` | Chat playground |
| `/dashboard` | Dashboard |
| `/dashboard/keys` | API keys |

## Conventions

- No file over 500 lines — see [CONVENTIONS.md](./CONVENTIONS.md).
- UI is built page-by-page from Navy screenshots; share a screenshot and we iterate until it matches.

## Planning

Project context and decisions: [.planning/PROJECT.md](.planning/PROJECT.md).
