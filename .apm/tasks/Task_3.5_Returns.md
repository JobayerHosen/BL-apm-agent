---
task_ref: "Task 3.5 - Returns"
agent_assignment: "Agent_Support"
memory_log_path: ".apm/Memory/Phase_03_Marketing_Pages/Task_3_5_Returns.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Support Pages (Returns)

## Task Reference

Implementation Plan: **Task 3.5 - Returns** assigned to **Agent_Support**

## Context from Dependencies

**Phase 2 Layout Components Completed:**

- Navbar ([`components/layout/Navbar.tsx`](barulagi-by-findit/src/components/layout/Navbar.tsx)) — navigation structure, auth-aware rendering
- Footer ([`components/layout/Footer.tsx`](barulagi-by-findit/src/components/layout/Footer.tsx)) — footer links and branding
- MobileNav ([`components/layout/MobileNav.tsx`](barulagi-by-findit/src/components/layout/MobileNav.tsx)) — mobile navigation with Sheet component

**Reusable Assets:**

- Framer Motion for viewport animations (use `framer-motion` import, NOT `motion/react`)
- Design tokens in `barulagi-by-findit/tailwind.config.ts`, `barulagi-by-findit/src/app/globals.css`
- Constants pattern established in [`features/support/constants.ts`](barulagi-by-findit/src/features/support/constants.ts)

**Reference Pattern:** Follow the modular section pattern from [`app/[locale]/support/shipping/page.tsx`](barulagi-by-findit/src/app/[locale]/support/shipping/page.tsx)

**Agent_Support Handover Context:**
- Prefers exact prototype implementations
- Use Tailwind utility classes over inline styles
- All content must be translated to EN/ID
- Framer Motion import: `import { motion } from 'framer-motion'` (NOT `motion/react`)

## Objective

Migrate the Returns info page from prototype to Next.js as a static content page with return policy, return process steps, eligibility conditions, and refund information.

## Detailed Instructions

**Complete all items in one response.**

**1. Analyze the prototype:**

- Read [`lab/prototypes/BaruLagi/src/components/ReturnsPage.tsx`](../lab/prototypes/BaruLagi/src/components/ReturnsPage.tsx)
- Extract all returns content: eligibility, timeframes, conditions, process steps, refund information
- Note hero section, policy sections, process flow, eligibility cards, CTA section

**2. Create constants file (preferred over API fetching per user preference):**

- Extend `features/support/constants.ts` with returns data
- Export `RETURN_POLICY` constant (7-day policy, eligibility, conditions)
- Export `RETURN_PROCESS` constant (steps: Request Return, Ship Item, Inspection, Refund)
- Export `RETURN_ELIGIBILITY` constant (what can/can't be returned)
- Export `REFUND_INFO_CARDS` constant (refund methods, timing, Eco Coins deduction)
- Include TypeScript types for returns structures

**3. Extract Returns section components:**

- Create `features/support/components/ReturnsHeroSection.tsx` — hero with badge, title, description
- Create `features/support/components/ReturnsPolicySection.tsx` — return policy overview
- Create `features/support/components/ReturnsEligibility.tsx` — eligibility criteria cards
- Create `features/support/components/ReturnsProcess.tsx` — return process steps flow
- Create `features/support/components/ReturnsRefundInfo.tsx` — refund information cards
- Create `features/support/components/ReturnsCTASection.tsx` — CTA section (Contact Support, View FAQs)

**4. Create main page component:**

- Create `app/[locale]/support/returns/page.tsx` as Server Component
- Use `getTranslations()` from `next-intl/server` for translations
- Compose section components (no direct JSX implementation in page)
- Use Next/Link for navigation (Contact, FAQ links)
- Follow existing pattern from `/support/shipping/page.tsx`

**5. Follow architectural standards:**

- Server Component by default (no interactivity needed)
- Use `text-accent` for accent color (Tailwind theme)
- No hard-coded values, no style attributes
- Minimal page JSX — modular components only
- Use design tokens from Tailwind config
- **CRITICAL:** Use `import { motion } from 'framer-motion'` (NOT `motion/react`)

**6. Translation approach:**

- Server: Use `getTranslations()` in page component
- Store translatable content in locale files (`i18n/locales/en.json`, `id.json`)
- Add all returns-related translations to both locale files

## Expected Output

**Deliverables:**

- `features/support/constants.ts` — extended with returns data constants
- `features/support/components/ReturnsHeroSection.tsx`
- `features/support/components/ReturnsPolicySection.tsx`
- `features/support/components/ReturnsEligibility.tsx`
- `features/support/components/ReturnsProcess.tsx`
- `features/support/components/ReturnsRefundInfo.tsx`
- `features/support/components/ReturnsCTASection.tsx`
- `app/[locale]/support/returns/page.tsx`
- `i18n/locales/en.json` — updated with returns translations
- `i18n/locales/id.json` — updated with returns translations

**Success criteria:**

- Page renders at `/support/returns` route (and `/en/support/returns`)
- Return policy displays correctly with all conditions
- Return process flow shows with proper steps
- Eligibility criteria cards display
- Refund information cards display
- Visual fidelity matches prototype
- TypeScript compilation passes
- Build passes

**File locations:**

- Feature directory: `barulagi-by-findit/src/features/support/`
- Page route: `barulagi-by-findit/src/app/[locale]/support/returns/`

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_03_Marketing_Pages/Task_3_5_Returns.md`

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
