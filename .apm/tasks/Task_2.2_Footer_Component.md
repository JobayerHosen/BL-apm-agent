---
task_ref: "Task 2.2 - Footer Component"
agent_assignment: "Agent_Layout"
memory_log_path: ".apm/Memory/Phase_02_Layout/Task_2.2_Footer_Component.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Footer Component

## Task Reference

Implementation Plan: **Task 2.2 – Footer Component** assigned to **Agent_Layout**

## Context from Dependencies

This task depends on **Phase 1: Foundation & Configuration** (Agent_Setup) and **Task 2.1** (Agent_Layout, same-agent).

**Integration Steps (complete in one response):**

1. Read [src/config/design-tokens.ts](src/config/design-tokens.ts), [tailwind.config.ts](tailwind.config.ts), and [src/app/global.css](src/app/global.css) to understand design tokens (colors, spacing, typography)
2. Read [src/i18n/config.ts](src/i18n/config.ts) to understand locale configuration
3. Read [components/layout/Navbar.tsx](components/layout/Navbar.tsx) to understand design patterns established for consistency
4. Examine [components/ui/separator.tsx](components/ui/separator.tsx) to understand shadcn/ui Separator component (use for footer sections)

**Producer Output Summary (from Phase 1 & Task 2.1):**

- **Design Tokens:** Use tailwind or [config/design-tokens.ts](config/design-tokens.ts) for colors, spacing, typography (no hardcoded values)
- **shadcn/ui:** Button, Separator, and other UI components available in [components/ui/](components/ui/)
- **Path Aliases:** Use `@/components`, `@/lib`, `@/config` for imports
- **i18n:** Use `getTranslations` from next-intl/server for server-side translations
- **Design Patterns from Task 2.1:** Semantic HTML, responsive classes, RSC-first approach

**Integration Requirements:**

- Create as **Server Component** (static content, no interactivity)
- Use design tokens consistently with Navbar for visual cohesion
- Apply translation keys for all text content
- Use shadcn/ui components where appropriate (Separator for section dividers)
- Ensure responsive behavior (mobile vs desktop layouts)

## Objective

Extract and migrate Footer from prototype with links and branding.

## Detailed Instructions

Complete all items in one response.

1. **Analyze Prototype Footer:**

   - Read [lab/prototypes/BaruLagi/src/components/Footer.tsx](lab/prototypes/BaruLagi/src/components/Footer.tsx) for structure, links sections, branding content, social media icons
   - Extract footer sections: company info, quick links, customer service, social media

2. **Create Footer Component:**

   - Create [components/layout/Footer.tsx](components/layout/Footer.tsx) as a **Server Component**
   - Use semantic HTML5 elements (footer, section, nav)
   - Include sections based on prototype:
     - Company info/branding (BaruLagi logo, tagline, description)
     - Quick links navigation (Shop, About, Support)
     - Customer service links
     - Social media icons/links
     - Copyright notice and legal links (Terms, Privacy)

3. **Use Design Tokens & shadcn/ui:**

   - Apply design tokens from [config/design-tokens.ts](config/design-tokens.ts) for colors, spacing, typography
   - Use shadcn/ui Separator component between footer sections if needed
   - Ensure responsive classes use Tailwind utilities

4. **Navigation Links:**

   - Map routes to Next.js App Router structure (same mapping as Navbar):
     - Shop → `/products` or `/(shop)/products`
     - Brands → `/brands` or `/(shop)/brands`
     - About → `/about/our-story` or `/(marketing)/about/our-story`
     - Support → `/support/contact` or `/(marketing)/support/contact`

5. **Translation Support:**

   - Use `getTranslations` from next-intl/server for server-side translations
   - Add any missing translation keys to both [i18n/locales/en.json](i18n/locales/en.json) and [i18n/locales/id.json](i18n/locales/id.json)

6. **Verification:**
   - Ensure Footer compiles without TypeScript errors
   - Verify proper use of Server Component (no `useState`, `useEffect`)
   - Confirm design tokens are used consistently with Navbar
   - Check responsive behavior for mobile vs desktop

## Expected Output

- **Deliverables:** [components/layout/Footer.tsx](components/layout/Footer.tsx) with footer sections, company info, quick links, and social media icons
- **Success criteria:** Footer renders with proper links, uses design tokens consistently with Navbar, has zero visual mismatch with prototype, follows RSC-first pattern, and is ready for integration with root layout
- **File locations:**
  - Create: [components/layout/Footer.tsx](components/layout/Footer.tsx)

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_02_Layout/Task_2.2_Footer_Component.md`
Follow .apm/guides/Memory_Log_Guide.md instructions.

## Reporting Protocol

After logging, you **MUST** output a **Final Task Report** code block.

- **Format:** Use the exact template provided in your .claude/commands/apm-3-initiate-implementation.md instructions.
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager.
