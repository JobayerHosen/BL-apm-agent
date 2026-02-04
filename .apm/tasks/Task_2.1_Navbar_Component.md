---
task_ref: "Task 2.1 - Navbar Component"
agent_assignment: "Agent_Layout"
memory_log_path: ".apm/Memory/Phase_02_Layout/Task_2.1_Navbar_Component.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Navbar Component

## Task Reference
Implementation Plan: **Task 2.1 – Navbar Component** assigned to **Agent_Layout**

## Context from Dependencies
This task depends on **Phase 1: Foundation & Configuration** (implemented by Agent_Setup).

**Integration Steps (complete in one response):**
1. Read [src/config/design-tokens.ts](src/config/design-tokens.ts) to understand design tokens (colors, spacing, typography)
2. Read [src/i18n/config.ts](src/i18n/config.ts) to understand locale configuration (default: 'id', locales: ['id', 'en'])
3. Read [components/ui/button.tsx](components/ui/button.tsx) to understand shadcn/ui button component patterns
4. Examine [tailwind.config.ts](tailwind.config.ts) to understand Tailwind v4 configuration
5. Study file structure: verify [components/layout/](components/layout/) directory exists

**Producer Output Summary:**
- **Path Aliases:** Configured in tsconfig.json - use `@/components`, `@/lib`, `@/features`, `@/config`
- **Design Tokens:** Extracted from prototype to [config/design-tokens.ts](config/design-tokens.ts) with named exports (colors, spacing, typography, radii)
- **shadcn/ui:** Initialized with button, dialog, sheet, and other UI components in [components/ui/](components/ui/)
- **File Structure:** Features-based directory structure created with [components/layout/](components/layout/) for layout components
- **i18n:** next-intl configured with cookie-based locale routing, `localePrefix: 'never'` (NO URL segments, Indonesian is default)

**Integration Requirements:**
- Use design tokens from [config/design-tokens.ts](config/design-tokens.ts) for all styling (no hardcoded values)
- Use path aliases for imports (e.g., `@/components/ui/button`)
- Create components in [components/layout/](components/layout/) directory as specified
- Use shadcn/ui components as base (button for auth triggers, etc.)
- **RSC-first:** Create as **Server Component** by default - only use Client Components for interactivity (dropdowns, modals)
- **No auth state management:** Use server-side session check (NextAuth not yet implemented - use placeholder logic for now)

**User Clarification Protocol:**
If the prototype Header component has client-side auth patterns that conflict with server-side session approach, ask User about the placeholder auth state logic to use.

## Objective
Extract and migrate Navbar from prototype with navigation links and auth-aware rendering.

## Detailed Instructions
Complete all items in one response.

1. **Analyze Prototype Header:**
   - Read [lab/prototypes/BaruLagi/src/components/Header.tsx](lab/prototypes/BaruLagi/src/components/Header.tsx) for structure, navigation items, logo placement, search trigger, cart trigger, auth button
   - Extract navigation structure: links to home, shop, brands, impact, about, support
   - Note responsive behavior: hamburger menu trigger on mobile, cart badge, search trigger

2. **Create Navbar Component:**
   - Create [components/layout/Navbar.tsx](components/layout/Navbar.tsx) as a **Server Component** by default
   - Use semantic HTML5 elements (header, nav)
   - Include: logo/branding, desktop navigation links, search trigger, cart trigger with badge, auth state-aware button (Login vs Avatar placeholder)
   - For auth state: use placeholder server-side session check (e.g., `const session = await getSession()` placeholder - will implement real NextAuth in Phase 5)
   - Add responsive behavior: show hamburger menu trigger on mobile (for Task 2.4 MobileNav integration)

3. **Use Design Tokens & shadcn/ui:**
   - Apply design tokens from [config/design-tokens.ts](config/design-tokens.ts) for colors, spacing, typography
   - Use shadcn/ui button component for interactive elements (search trigger, cart trigger, login button)
   - Ensure responsive classes use Tailwind utilities

4. **Navigation Links:**
   - Map routes to Next.js App Router structure:
     - Home → `/` or `/(shop)`
     - Shop → `/products` or `/(shop)/products`
     - Brands → `/brands` or `/(shop)/brands`
     - Impact → `/impact` or `/(marketing)/impact`
     - About → `/about/our-story` or `/(marketing)/about/our-story`
     - Support → `/support/contact` or `/(marketing)/support/contact`

5. **Verification:**
   - Ensure Navbar compiles without TypeScript errors
   - Verify proper use of Server Component (no `useState`, `useEffect`)
   - Confirm design tokens are used consistently

## Expected Output
- **Deliverables:** [components/layout/Navbar.tsx](components/layout/Navbar.tsx) with navigation structure, logo, search/cart triggers, and auth state awareness
- **Success criteria:** Navbar renders with proper links, uses design tokens, follows RSC-first pattern, and is ready for integration with root layout
- **File locations:**
  - Create: [components/layout/Navbar.tsx](components/layout/Navbar.tsx)

## Memory Logging
Upon completion, you **MUST** log work in: `.apm/Memory/Phase_02_Layout/Task_2.1_Navbar_Component.md`
Follow .apm/guides/Memory_Log_Guide.md instructions.

## Reporting Protocol
After logging, you **MUST** output a **Final Task Report** code block.
- **Format:** Use the exact template provided in your .claude/commands/apm-3-initiate-implementation.md instructions.
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager.
