# Pollinations White-Label (Navy-Style)

## What This Is

A white-label API product that looks and behaves like [Navy API](https://api.navy/) (landing, playground, dashboard, API keys) but uses **Pollinations** under the hood. You rebrand it and offer it to your clients. First scope: text/chat; UI only to start — copy Navy pages one by one from screenshots, then plug in backend later.

## Core Value

Clients get a Navy-like experience (one API, docs, keys, playground) powered by Pollinations, under your brand.

## Current Milestone: v1.1 Dashboard from screenshots

**Goal:** Build all dashboard section pages one by one from screenshots in `screenshots/dashbaord_section/`, starting with the sidebar, so the app has a full Navy-style dashboard (shell + Overview, API Keys, Playground, Models, Analytics, Billing, Docs).

**Target features:**
- Dashboard sidebar (Navy-style: logo, MENU nav, active state, badges, Upgrade Plan, Command Palette ⌘K)
- Overview page (match overview_page.png)
- API Keys page (match apikye_page.png)
- Playground page in dashboard (match playground_page.png)
- Models page (match model_page.png)
- Analytics page (match analytic_page.png)
- Billing page(s) (match billing_page.png + billing_page_part_02.png)

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] **Landing page** — Navy-style hero, value props, quick start, CTA (screenshots to match)
- [ ] **Playground** — Chat UI for text models (Navy playground clone)
- [ ] **Dashboard** — Overview/analytics placeholder (Navy dashboard clone)
- [ ] **API keys page** — List/create/revoke keys (Navy dashboard#keys clone)
- [ ] **Professional Next.js structure** — Clear folders, no file > 500 lines, cache + state management
- [ ] **Backend (later)** — Node.js/Express or Python, Supabase DB + Supabase Auth, proxy to Pollinations; expandable for future Pollinations features

### Out of Scope

- Backend and real API calls in first part — UI only first
- Image/audio/video in v1 — start with text
- Non–Navy-style pages until Navy-equivalent set is done

## Context

- **Reference:** Navy API (https://api.navy/, playground, dashboard, dashboard#keys) — clone layout and flows; backend will be Pollinations.
- **Delivery:** Build one Navy page at a time; you provide screenshots per page; iterate until satisfied.
- **Auth/DB (later):** Supabase for database and authentication.

## Constraints

- **Frontend:** Next.js (App Router), TypeScript, Tailwind. Professional folder structure, no file over 500 lines.
- **State/cache:** Proper cache system and state management (e.g. TanStack Query + Zustand).
- **Backend (when added):** Expandable design so new Pollinations features can be added without rewrites.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Navy UI as reference | Clear target for white-label; copy pages then swap backend to Pollinations | — Pending |
| UI first, backend later | Ship visible progress; integrate Pollinations and Supabase once UI is approved | — Pending |
| Next.js + Supabase (auth/DB) | Matches your stack; Supabase for keys/users when backend is added | — Pending |
| Page-by-page from screenshots | You provide Navy screenshots; we match each page before moving on | — Pending |

---
*Last updated: 2026-02-28 after starting milestone v1.1*
