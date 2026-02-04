---
task_ref: "Task 3.2 - Sustainability"
agent_assignment: "Agent_About"
memory_log_path: ".apm/Memory/Phase_03_Marketing_Pages/Task_3.2_Sustainability.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Sustainability Page

## Task Reference

Implementation Plan: **Task 3.2 - Sustainability** assigned to **Agent_About**

## Context from Dependencies

**Same-Agent Context from Your Task 3.1 (Our Story):**

Reuse the patterns and components you established in Task 3.1:

**Key Outputs to Use:**

- Translation namespace pattern: `about` namespace in `en.json` and `id.json`
- Modular section components pattern: `features/about/components/[SectionName].tsx`
- Types and constants pattern: `features/about/types.ts`, `features/about/constants.ts`
- Reusable Timeline component: `src/components/Timeline.tsx` (compound pattern)
- Page structure: Server Component at `src/app/(locale)/[route]/page.tsx`
- Tailwind theme colors: `text-primary`, not `text-[#3b9eff]`; `accent` (#bfff00)
- Framer Motion animations with viewport detection

**File Locations Reference:**

- About components: `src/features/about/components/`
- Translation files: `src/i18n/locales/en.json`, `src/i18n/locales/id.json`
- Timeline component: `src/components/Timeline.tsx`

**next-intl Translation Rules (CRITICAL):**

| Component Type       | Translation Method             | Location                        |
| -------------------- | ------------------------------ | ------------------------------- |
| **Server Component** | `getTranslations('namespace')` | `next-intl/server`              |
| **Client Component** | `useTranslations('namespace')` | Local hook - **NOT from props** |

## Objective

Migrate Sustainability page from prototype to Next.js 16 as a static content Server Component with environmental impact content, hero section, and sustainability initiatives using next-intl translations.

## Detailed Instructions

Complete all items in one response:

1. **Verify prototype file** - The implementation plan references `lab/prototypes/BaruLagi/src/components/SustainabilityPage.tsx`. If this file doesn't exist, search for similar sustainability-themed pages (RecyclePage, RepurposePage, ResalePage, ImpactPage) or ask the user for clarification on the prototype source.

2. **Analyze prototype** - Study the prototype page for content structure, sections, images, layout, and visual styling. Note the environmental impact metrics, sustainability initiatives, and messaging.

3. **Extend translations** - Add sustainability translations to the existing `about` namespace in both:
   - `src/i18n/locales/en.json`
   - `src/i18n/locales/id.json`
   - Include translations for: hero, impact metrics, sustainability initiatives, CTA

4. **Create types and constants** - Extend or create:
   - `src/features/about/types.ts` - Add sustainability-related interfaces (ImpactMetric, Initiative, etc.)
   - `src/features/about/constants.ts` - Add sustainability data constants using Tailwind color strings (primary, accent)

5. **Create page** - Create the sustainability page as a **Server Component**:
   - Based on Task 3.1's route pattern, use `src/app/(locale)/about/sustainability/page.tsx`
   - Use `getTranslations('about')` from `next-intl/server`
   - Break down into modular section components in `features/about/components/`
   - Keep page.tsx minimal/compositional

6. **Implement content sections** - Create Client Components as needed (use `useTranslations('about')` locally):
   - Hero section with title, description, environmental imagery
   - Impact metrics section (waste diverted, water saved, CO2 reduced, etc.)
   - Sustainability initiatives sections
   - CTA section with links to /impact or /products

7. **Apply architectural rules**:
   - Use design tokens from `tailwind.config.ts` and `src/app/globals.css` - NO hard-coded colors
   - Use `text-primary`, `text-accent`, `bg-primary`, `bg-accent` instead of `#3b9eff` or `#bfff00`
   - Use Next/Image for all images
   - Use Next/Link for all links
   - No hard-coded values - use constants, states
   - Framer Motion animations with viewport detection (as in Task 3.1)
   - font-black weight for headings with clamp() font sizes
   - Keep files clean and compact

8. **Verify implementation**:
   - Page renders correctly at `/about/sustainability`
   - All sections display with proper styling
   - Translations switch correctly between ID/EN
   - Responsive design works
   - Navigation links work

## Expected Output

**Deliverables:**

- Sustainability page Server Component at appropriate route
- Section components in `src/features/about/components/`
- Extended `about` namespace in `src/i18n/locales/*.json`
- Extended types and constants in `features/about/`

**Success criteria:**

- Page visually matches prototype (if available)
- All content sections render correctly with proper styling
- Translations work in both languages
- Responsive design matches prototype
- No hard-coded colors (using Tailwind theme)
- Next/Image and Next/Link used throughout
- TypeScript compilation passes
- Prefer tailwind classes over style attribute

**File locations:**

- Page: `src/app/(locale)/about/sustainability/page.tsx` (or appropriate route)
- Components: `src/features/about/components/`
- Translations: `src/i18n/locales/*.json`

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_03_Marketing_Pages/Task_3.2_Sustainability.md`

Follow `.apm/guides/Memory_Log_Guide.md` instructions.

**Memory Log Approval Process (MANDATORY):**

1. **AWAIT USER CONFIRMATION** before proceeding to memory log
2. Prepare the Memory Log content following `.apm/guides/Memory_Log_Guide.md`
3. Present as a code block for user review
4. After confirmation, write the Memory Log

## Reporting Protocol

**After user confirms Memory Log**, you **MUST** output a **Final Task Report** code block.

- **Format:** Use the exact template provided in `.claude/commands/apm-3-initiate-implementation.md`
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager
