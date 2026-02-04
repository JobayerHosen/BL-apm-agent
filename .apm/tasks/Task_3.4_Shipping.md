---
task_ref: "Task 3.4 - Shipping"
agent_assignment: "Agent_Support"
memory_log_path: ".apm/Memory/Phase_03_Marketing_Pages/Task_3_4_Shipping.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Support Pages (Shipping)

## Task Reference

Implementation Plan: **Task 3.4 - Shipping** assigned to **Agent_Support**

## Context from Dependencies

**Phase 2 Layout Components Completed:**

- Navbar ([`components/layout/Navbar.tsx`](barulagi-by-findit/src/components/layout/Navbar.tsx)) — navigation structure, auth-aware rendering
- Footer ([`components/layout/Footer.tsx`](barulagi-by-findit/src/components/layout/Footer.tsx)) — footer links and branding
- MobileNav ([`components/layout/MobileNav.tsx`](barulagi-by-findit/src/components/layout/MobileNav.tsx)) — mobile navigation with Sheet component

**Reusable Assets:**

- Framer Motion for viewport animations
- Design tokens in `barulagi-by-findit/tailwind.config.ts`, `barulagi-by-findit/src/app/globals.css`
- Constants pattern established in [`features/about/constants.ts`](barulagi-by-findit/src/features/about/constants.ts) and [`features/support/constants.ts`](barulagi-by-findit/src/features/support/constants.ts)

**Reference Pattern:** Follow the modular section pattern from [`app/[locale]/about/quality-process/page.tsx`](barulagi-by-findit/src/app/[locale]/about/quality-process/page.tsx) and [`app/[locale]/support/faq/page.tsx`](barulagi-by-findit/src/app/[locale]/support/faq/page.tsx)

## Objective

Migrate the Shipping info page from prototype to Next.js as a static content page with shipping options, delivery timeline table, and shipping process steps.

## Detailed Instructions

**Complete all items in one response.**

**1. Analyze the prototype:**

- Read [`lab/prototypes/BaruLagi/src/components/ShippingPage.tsx`](../lab/prototypes/BaruLagi/src/components/ShippingPage.tsx)
- Extract all shipping content: options (3 types), delivery locations (5 areas), process steps (4), important information (4 cards)
- Note hero section, free shipping banner, options grid, timeline table, process flow, info cards, CTA section

**2. Create constants file (preferred over API fetching per user preference):**

- Extend `features/support/constants.ts` with shipping data
- Export `SHIPPING_OPTIONS` constant (Standard, Express, Next Day)
- Export `DELIVERY_LOCATIONS` constant (5 Indonesian regions)
- Export `SHIPPING_PROCESS` constant (4 steps: Order Confirmed, Quality Check, Dispatched, Delivered)
- Export `SHIPPING_INFO_CARDS` constant (Processing Time, Store Pickup, Customs & Duties, Eco-Friendly Packaging)
- Include TypeScript types for shipping structures

**3. Extract Shipping section components:**

- Create `features/support/components/ShippingHeroSection.tsx` — hero with badge, title, description
- Create `features/support/components/ShippingFreeBanner.tsx` — free shipping banner (yellow gradient)
- Create `features/support/components/ShippingOptions.tsx` — 3 shipping option cards grid
- Create `features/support/components/ShippingTimelineTable.tsx` — delivery times by location table
- Create `features/support/components/ShippingProcess.tsx` — 4-step process flow with connector lines
- Create `features/support/components/ShippingInfoCards.tsx` — 4 important info cards
- Create `features/support/components/ShippingCTASection.tsx` — CTA section (Contact Support, View FAQs)

**4. Create main page component:**

- Create `app/[locale]/support/shipping/page.tsx` as Server Component
- Use `getTranslations()` from `next-intl/server` for translations
- Compose section components (no direct JSX implementation in page)
- Use Next/Link for navigation (Contact, FAQ links)
- Follow existing pattern from `/support/faq/page.tsx`

**5. Follow architectural standards:**

- Server Component by default (no interactivity needed)
- Use `text-accent` for accent color (Tailwind theme)
- No hard-coded values, no style attributes
- Minimal page JSX — modular components only
- Use design tokens from Tailwind config

**6. Translation approach:**

- Server: Use `getTranslations()` in page component
- Store translatable content in locale files (`i18n/locales/en.json`, `id.json`)
- Add all shipping-related translations to both locale files

## Expected Output

**Deliverables:**

- `features/support/constants.ts` — extended with shipping data constants
- `features/support/components/ShippingHeroSection.tsx`
- `features/support/components/ShippingFreeBanner.tsx`
- `features/support/components/ShippingOptions.tsx`
- `features/support/components/ShippingTimelineTable.tsx`
- `features/support/components/ShippingProcess.tsx`
- `features/support/components/ShippingInfoCards.tsx`
- `features/support/components/ShippingCTASection.tsx`
- `app/[locale]/support/shipping/page.tsx`
- `i18n/locales/en.json` — updated with shipping translations
- `i18n/locales/id.json` — updated with shipping translations

**Success criteria:**

- Page renders at `/support/shipping` route (and `/en/support/shipping`)
- All shipping options display correctly with pricing
- Delivery timeline table renders properly
- Shipping process flow shows with connector lines
- Important info cards display
- Visual fidelity matches prototype
- TypeScript compilation passes
- Build passes

**File locations:**

- Feature directory: `barulagi-by-findit/src/features/support/`
- Page route: `barulagi-by-findit/src/app/[locale]/support/shipping/`

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_03_Marketing_Pages/Task_3_4_Shipping.md`

Follow `.apm/guides/Memory_Log_Guide.md` instructions.

**Memory Log Approval Process (MANDATORY):**

1. Prepare the Memory Log content following `.apm/guides/Memory_Log_Guide.md`
2. Present as a code block for user review
3. **AWAIT USER CONFIRMATION** before writing to file
4. After confirmation, write the Memory Log

## Reporting Protocol

**After user confirms Memory Log**, you **MUST** output a **Final Task Report** code block.

**Format:** Use the exact template from `.claude/commands/apm-3-initiate-implementation.md`

**Perspective:** Write from the User's perspective so they can copy-paste back to the Manager.
