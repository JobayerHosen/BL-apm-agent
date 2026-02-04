---
task_ref: "Task 2.6 - Home/Landing Page"
agent_assignment: "Agent_Layout"
memory_log_path: ".apm/Memory/Phase_02_Layout/Task_2.6_Home_Landing_Page.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Home/Landing Page

## Task Reference

Implementation Plan: **Task 2.6 – Home/Landing Page** assigned to **Agent_Layout**

## Context from Dependencies

This task depends on **Phase 1: Foundation & Configuration** (Agent_Setup) and **Tasks 2.1, 2.2** (Agent_Layout, same-agent).

**Integration Steps (complete in one response):**

1. Read [lab/prototypes/BaruLagi/src/components/HomePage.tsx](lab/prototypes/BaruLagi/src/components/HomePage.tsx) for hero section and content structure
2. Read [lab/prototypes/BaruLagi/src/components/Landing2.tsx](lab/prototypes/BaruLagi/src/components/Landing2.tsx) for additional landing page elements
3. Examine [barulagi-by-findit/src/app/layout.tsx](barulagi-by-findit/src/app/layout.tsx) to understand the locale structure
4. Review [components/ui/button.tsx](components/ui/button.tsx) for shadcn/ui Button component patterns

**Producer Output Summary (from Phase 1 & Tasks 2.1-2.2):**

- **Design Tokens:** Use established design tokens (colors, spacing, typography) from globals.css
- **shadcn/ui:** Button, Card, Badge, Separator components available
- **Route Structure:** App Router with route groups `(shop)`, `(marketing)`, etc.
- **i18n:** next-intl configured with cookie-based locale routing (localePrefix: 'never')
- **Layout:** Navbar and Footer integrated in root layout

**Integration Requirements:**

- Create as **Server Component** (static content, no client-side state)
- Use design tokens consistently with Navbar and Footer
- Apply translation keys for all text content
- Match prototype design exactly (hero, metrics, featured collections, CTAs)
- Create in the appropriate route group directory

## Objective

Migrate Home/Landing page from prototype with hero section, metrics, and featured collections.

## Detailed Instructions

Complete all items in one response.

1. **Analyze Prototype Home Pages:**

   - Read [lab/prototypes/BaruLagi/src/components/HomePage.tsx](lab/prototypes/BaruLagi/src/components/HomePage.tsx) for hero section, trust metrics, featured collections
   <!-- - Read [lab/prototypes/BaruLagi/src/components/Landing2.tsx](lab/prototypes/BaruLagi/src/components/Landing2.tsx) for promotional banners, CTAs -->
   - Extract key sections: hero with mission statement, trust metrics (items sold, happy members, rating), featured products carousel, promo banners

2. **Determine File Location:**

   - Check the App Router structure to determine where the home page should be created
   - Likely locations: `app/(shop)/page.tsx` or `app/page.tsx`
   - Verify the locale structure (may need to use `[locale]` or root page)

3. **Create Home/Landing Page Component:**

   - Create the page file as a **Server Component** (async function)
   - Use semantic HTML5 elements (section, article, figure)
   - Include sections based on prototype:
     - Hero section with mission statement and CTAs ("Shop Now", "Submit Old Clothes")
     - Trust metrics section (items sold, happy members, rating)
     - Featured products/categories carousel
     - Promotional banners
   - Use shadcn/ui Button components for CTAs
   - Apply design tokens for consistent styling

4. **Navigation & CTAs:**

   - Wire "Shop Now" button to navigate to products page (`/products` or `/(shop)/products`)
   - Wire "Submit Old Clothes" button to navigate to drops submit page (`/drops/submit` or `/(dashboard)/drops/submit`)
   - Ensure featured product cards link to product details pages

5. **Translation Support:**

   - Use `getTranslations` from next-intl/server for server-side translations
   - Add any missing translation keys to both [i18n/locales/en.json](i18n/locales/en.json) and [i18n/locales/id.json](i18n/locales/id.json)
   - Translate hero text, metrics labels, CTA buttons, section headings

6. **Design & Styling:**

   - Apply design tokens from globals.css for colors, spacing, typography
   - Ensure responsive behavior (mobile vs desktop layouts)
   - Use Tailwind utility classes for styling
   - Match prototype visual design exactly

7. **API Integration & Dummy Data:**

   - **IMPORTANT:** For this page-level task, identify any content that may come from backend APIs
   - Explicitly ask: "Should I implement dummy APIs for any of the following content?"
     - Featured products/categories data
     - Trust metrics (items sold, happy members, rating)
     - Promotional banners content
   - If user confirms, create dummy API routes following the established pattern (e.g., `app/api/home/featured-products/route.ts`)
   - Use Server Component data fetching with proper TypeScript types
   - Note: For static content that won't change, hardcoding is acceptable

8. **Verification:**
   - Ensure page compiles without TypeScript errors
   - Verify proper use of Server Component (no `useState`, `useEffect`)
   - Check that page renders correctly with Navbar and Footer
   - Verify CTAs navigate to proper routes
   - Confirm responsive behavior
   - If dummy APIs created, verify data fetching works correctly

## Expected Output

- **Deliverables:** Home/Landing page (e.g., `app/(shop)/page.tsx` or `app/page.tsx`) with hero, trust metrics, featured collections, and CTAs
- **Success criteria:** Page renders with proper content, matches prototype design, CTAs navigate correctly, uses design tokens consistently, integrates with Navbar/Footer, follows RSC-first pattern
- **File locations:**
  - Create: Appropriate page file based on route structure (determine during implementation)

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_02_Layout/Task_2.6_Home_Landing_Page.md`
Follow .apm/guides/Memory_Log_Guide.md instructions.

## Reporting Protocol

After logging, you **MUST** output a **Final Task Report** code block.

- **Format:** Use the exact template provided in your .claude/commands/apm-3-initiate-implementation.md instructions.
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager.
