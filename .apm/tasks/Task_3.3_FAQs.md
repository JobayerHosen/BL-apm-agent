---
task_ref: "Task 3.3 - FAQs"
agent_assignment: "Agent_Support"
memory_log_path: ".apm/Memory/Phase_03_Marketing_Pages/Task_3_3_FAQs.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Support Pages (FAQs)

## Task Reference

Implementation Plan: **Task 3.3 - FAQs** assigned to **Agent_Support**

## Context from Dependencies

**Phase 2 Layout Components Completed:**

- Navbar ([`components/layout/Navbar.tsx`](barulagi-by-findit/src/components/layout/Navbar.tsx)) — navigation structure, auth-aware rendering
- Footer ([`components/layout/Footer.tsx`](barulagi-by-findit/src/components/layout/Footer.tsx)) — footer links and branding
- MobileNav ([`components/layout/MobileNav.tsx`](barulagi-by-findit/src/components/layout/MobileNav.tsx)) — mobile navigation with Sheet component

**Reusable Assets:**

- shadcn/ui Accordion component (already installed)
- Framer Motion for viewport animations
- Design tokens in `barulagi-by-findit\tailwind.config.ts`, `barulagi-by-findit\src\app\globals.css`
- Constants pattern established in [`features/about/constants.ts`](barulagi-by-findit/src/features/about/constants.ts)

**Reference Pattern:** Follow the modular section pattern from [`app/[locale]/about/quality-process/page.tsx`](barulagi-by-findit/src/app/[locale]/about/quality-process/page.tsx)

## Objective

Migrate the FAQs page from prototype to Next.js with accordion functionality, search filtering, and quick links section.

## Detailed Instructions

**Complete all items in one response.**

**1. Analyze the prototype:**

- Read [`lab/prototypes/BaruLagi/src/components/FAQsPage.tsx`](../lab/prototypes/BaruLagi/src/components/FAQsPage.tsx)
- Extract all FAQ content (5 categories, 20 FAQs total)
- Note hero section, search bar, quick links, "Still Need Help?" CTA

**2. Create constants file (preferred over API fetching per user preference):**

- Create `features/support/constants.ts` with FAQ categories data
- Export `FAQ_CATEGORIES` constant with all 5 categories (General, Orders, Shipping, Returns, Account)
- Export `FAQ_QUICK_LINKS` constant for quick links section
- Include TypeScript types for FAQ and Category structures

**3. Extract FAQ section components:**

- Create `features/support/components/FaqsHeroSection.tsx` — hero with badge, title, search bar
- Create `features/support/components/FaqsQuickLinks.tsx` — quick links cards grid
- Create `features/support/components/FaqsAccordion.tsx` — Client Component wrapper for accordion state. Write re-usable according with compound pattern.
- Create `features/support/components/FaqsContactSection.tsx` — "Still Need Help?" CTA

**4. Create main page component:**

- Create `app/[locale]/support/faq/page.tsx` as Server Component
- Use `getTranslations()` from `next-intl/server` for translations
- Compose section components (no direct JSX implementation in page)
- Use Next/Image and Next/Link for navigation
- Search functionality should use URL state (search param) for shareability

**5. Follow architectural standards:**

- Server Component by default; Client Component only for accordion state
- Use `text-accent` for accent color (Tailwind theme)
- No hard-coded values, no style attributes
- Minimal page JSX — modular components only
- Use design tokens from [`config/design-tokens.ts`](barulagi-by-findit/src/config/design-tokens.ts)

**6. Translation approach:**

- Server: Use `getTranslations()` in page component
- Client: Use `useTranslations()` locally in accordion component (never pass as props)
- Store translatable content in locale files (`i18n/locales/en.json`, `id.json`)

## Expected Output

**Deliverables:**

- `features/support/constants.ts` — FAQ data constants
- `features/support/components/FaqsHeroSection.tsx`
- `features/support/components/FaqsSearchBar.tsx` (Client Component, locally filters accordion items. use zustand)
- `features/support/components/FaqsQuickLinks.tsx`
- `features/support/components/FaqsAccordion.tsx` (Client Component, consume search key from zustand and filter)
- `features/support/components/FaqsContactSection.tsx`
- `app/[locale]/support/faq/page.tsx`

**Success criteria:**

- Page renders at `/support/faq` route (and `/en/support/faq`)
- Accordion expand/collapse works correctly
- Search filters FAQs by question and answer
- Quick links navigate correctly (Shipping, Returns, Contact, Quality Process)
- Visual fidelity matches prototype
- TypeScript compilation passes
- Build passes

**File locations:**

- Feature directory: `barulagi-by-findit/src/features/support/`
- Page route: `barulagi-by-findit/src/app/[locale]/support/faq/`

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_03_Marketing_Pages/Task_3_3_FAQs.md`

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
