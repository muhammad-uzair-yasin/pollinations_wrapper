---
phase: 4-create-pricing-page-matching-screenshots
plan: 4
type: execute
wave: 1
depends_on: []
files_modified:
  - app/pricing/page.tsx
  - components/landing/PricingHero.tsx
  - components/landing/PricingCards.tsx
  - components/landing/PricingCTA.tsx
  - components/landing/ComparePlansTable.tsx
  - components/landing/TokenUsageSection.tsx
  - components/landing/PricingFAQ.tsx
autonomous: true
requirements: [PRICING-01]

must_haves:
  truths:
    - "User sees Navy-style pricing page at /pricing with Header and Footer"
    - "User sees hero 'Simple Pricing for Every Scale' with gradient on 'for Every Scale' and daily reset note"
    - "User sees six pricing cards (Free, Small, Basic, Plus, Max, Enterprise) in 2x3 grid with correct copy and CTAs"
    - "User sees CTA line (Discord upgrade) and 'All prices USD. No hidden fees.'"
    - "User sees Compare All Plans table (Feature, Free, Small, Basic, Plus, Max, Ultra) with Daily Tokens, RPM, Static/Premium/Claude rows"
    - "User sees How Token Usage Works (Chat & Text, Image, Audio) with gradient title and example links"
    - "User sees FAQ accordion (Frequently Asked Questions) with expandable items and gradient on 'Questions'"
  artifacts:
    - path: app/pricing/page.tsx
      provides: Route /pricing rendering full page with Header, sections, Footer
    - path: components/landing/PricingHero.tsx
      provides: Hero title, subtitle, allowance note
    - path: components/landing/PricingCards.tsx
      provides: Six pricing cards 2x3 grid
    - path: components/landing/ComparePlansTable.tsx
      provides: Comparison table
    - path: components/landing/TokenUsageSection.tsx
      provides: Three token-usage cards
    - path: components/landing/PricingFAQ.tsx
      provides: FAQ accordion
  key_links:
    - from: app/pricing/page.tsx
      to: components/landing/Header.tsx
      via: import and render
    - from: app/pricing/page.tsx
      to: components/landing/Footer.tsx
      via: import and render
    - from: app/pricing/page.tsx
      to: globals.css
      via: use bg-landing-bg, --accent-from/--accent-to for gradients
---

# Plan 4: Create pricing page matching screenshots/priicing_page.png

**Reference:** `screenshots/priicing_page.png` (NavyAI-style dark pricing: header, hero, 6 cards, CTA, comparison table, token usage, FAQ, footer)

**Goal:** Implement `/pricing` so it matches the screenshot: same layout, copy, gradient titles, and sections. Use existing landing Header/Footer and globals (--landing-bg, --accent-from, --accent-to). Header already links to `/pricing`.

---

## Task 1: Route, layout, hero, and pricing cards

**Files:** `app/pricing/page.tsx`, `components/landing/PricingHero.tsx`, `components/landing/PricingCards.tsx`, `components/landing/PricingCTA.tsx`

**Action:**
1. Create `app/pricing/page.tsx`: wrap in `min-h-screen bg-landing-bg text-white`, render `Header`, `<main>` with all sections (hero, cards, CTA, compare table, token usage, FAQ), then `Footer`. Use `max-w-6xl mx-auto px-4 sm:px-6` for content width.
2. **PricingHero:** Title "Simple Pricing" (white) + " for Every Scale" with gradient `bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent`. Subtitle: "From personal projects to enterprise solutions, find the perfect plan to power your AI applications." Note: "Allowances reset daily at midnight UTC."
3. **PricingCards:** Six cards in 2x3 grid (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`). Each card: dark background (`bg-landing-card` or `bg-landing-surface`), rounded, border. Data: Free ($0/day, 10k tokens/day, 20 RPM, "Get Started Free"); Small ($10/mo, 100k, 30 RPM, Premium models, "Upgrade Now"); Basic ($20/mo, 250k, 50 RPM, Premium models, "Upgrade Now"); Plus — badge "MOST POPULAR" (gradient pill), $40/mo, 500k, 80 RPM, Premium + Claude Guard, "Upgrade Now"); Max ($80/mo, 1M, 100 RPM, All models, "Upgrade Now"); Enterprise ("Contact Us", Custom limits, "Contact Sales"). Use checkmarks (green) for features; buttons: primary style for Free ("Get Started Free"), secondary for others ("Upgrade Now" / "Contact Sales").
4. **PricingCTA:** One line: "Ready to upgrade? Open a ticket in our Discord server" with "Discord server" as link. Below: "All prices are USD. No hidden fees."

**Verify:** `npm run build` succeeds. Open `/pricing` in browser: hero and six cards render; Plus shows "MOST POPULAR"; CTA and note visible.

**Done:** /pricing shows Header, hero with gradient phrase, six cards in 2x3 grid, and CTA block.

---

## Task 2: Compare All Plans table and How Token Usage Works

**Files:** `components/landing/ComparePlansTable.tsx`, `components/landing/TokenUsageSection.tsx`, `app/pricing/page.tsx`

**Action:**
1. **ComparePlansTable:** Section title "Compare" (white) + " All Plans" (gradient). Subtitle: "Detailed comparison of features across all pricing tiers." Table: columns Feature, Free, Small, Basic, Plus, Max, Ultra. Rows: Daily Tokens (10k, 100k, 250k, 500k, 1M, 2M), Requests Per Minute (20, 30, 50, 80, 100, 150), Static Models (check all), Premium Models (X for Free, check others), Claude Models (X for Free/Small/Basic, check Plus/Max/Ultra). Dark table styling; green checkmarks and red X where specified.
2. **TokenUsageSection:** Title "How" + " Token Usage " + "Works" (gradient on "Token Usage"). Subtitle: "Understand how your daily allowance is consumed across different model types." Three cards: (1) Chat & Text — text about tokens by input/output and multiplier, link "Example: GPT-3.5-Turbo multiplier"; (2) Image — "Base cost of 5,000 tokens per image.", link "DALL-E-3 - 5,000 tokens per image"; (3) Audio — "Base cost of 5,000 tokens per request.", link "Whisper - 5,000 tokens per request". Use simple icons or placeholders; highlight "5,000" in accent color.
3. Import and render `ComparePlansTable` and `TokenUsageSection` in `app/pricing/page.tsx` between CTA and FAQ.

**Verify:** On `/pricing`, scroll to Compare All Plans: table has 7 columns and correct cells. Token Usage section shows three cards with titles and links.

**Done:** Comparison table and token usage section match screenshot layout and copy.

---

## Task 3: FAQ accordion and Header active state

**Files:** `components/landing/PricingFAQ.tsx`, `app/pricing/page.tsx`, `components/landing/Header.tsx` (optional)

**Action:**
1. **PricingFAQ:** Section title "Frequently Asked " + "Questions" (gradient on "Questions"). Subtitle: "Everything you need to know about NavyAI pricing." Accordion: expandable items — "How does the daily token allowance work?", "Can I upgrade my plan anytime?", "Can I downgrade my plan?", "What payment methods do you accept?", "Is there a free trial for paid plans?", "What happens if I exceed my daily limit?", "Do you offer refunds?". Implement with local state (one open at a time or allow multiple). Each item: dark bar, question text, chevron; expand to show short answer (placeholder text acceptable). Style to match dark theme.
2. Add `PricingFAQ` to `app/pricing/page.tsx` after Token Usage.
3. **Header:** If not already present, add active state for Pricing link when pathname is `/pricing` (e.g. white/background highlight). Use `usePathname()` from `next/navigation` in a client component or pass active from layout; keep Header under 500 lines per CONVENTIONS.

**Verify:** FAQ section renders; each item expands/collapses. On `/pricing`, Pricing nav link is visually active. `npm run build` passes.

**Done:** FAQ accordion works; Pricing link highlighted on /pricing; page complete and matches screenshot structure.

---

## Verification

- Route `/pricing` returns 200 and renders full page.
- All sections present in order: Hero, Cards, CTA, Compare Table, Token Usage, FAQ.
- Gradient titles use `from-accent-from to-accent-to` (or CSS vars).
- No file over 500 lines (split if needed per CONVENTIONS).

## Success criteria

- User can open `/pricing` and see a Navy-style pricing page with Header and Footer.
- Hero, six pricing cards (Plus "MOST POPULAR"), CTA, comparison table (7 columns), token usage (3 cards), and FAQ accordion match screenshots/priicing_page.png in structure and copy.
- Styling uses --landing-bg, --accent-from, --accent-to; layout is responsive (2x3 grid on large screens).
