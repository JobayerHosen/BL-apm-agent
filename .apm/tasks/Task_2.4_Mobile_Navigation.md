---
task_ref: "Task 2.4 - Mobile Navigation"
agent_assignment: "Agent_Layout"
memory_log_path: ".apm/Memory/Phase_02_Layout/Task_2.4_Mobile_Navigation.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Mobile Navigation

## Task Reference
Implementation Plan: **Task 2.4 – Mobile Navigation** assigned to **Agent_Layout**

## Context from Dependencies
This task depends on **Phase 1: Foundation & Configuration** (Agent_Setup) and **Task 2.1** (Agent_Layout, same-agent).

**Integration Steps (complete in one response):**
1. Read [components/layout/Navbar.tsx](components/layout/Navbar.tsx) to understand the mobile menu trigger button (Menu icon)
2. Examine [components/ui/sheet.tsx](components/ui/sheet.tsx) to understand shadcn/ui Sheet component structure (if not installed, install it)
3. Read [lab/prototypes/BaruLagi/src/components/Header.tsx](lab/prototypes/BaruLagi/src/components/Header.tsx) for mobile menu structure from prototype

**Producer Output Summary (from Task 2.1):**
- **Mobile Menu Trigger:** Navbar has a Menu button that opens the mobile navigation drawer
- **Navigation Links:** Same links as desktop (Women, Men, Kids, Brands, Partner, Impact)
- **Session State:** Navbar uses `const session = await getSession()` placeholder
- **Design Tokens:** Use established patterns (text-primary, hover states, etc.)

**Integration Requirements:**
- Create as **Client Component** (drawer open/close state required)
- Use shadcn/ui Sheet component for slide-out drawer
- Wire mobile menu trigger from Navbar to open the Sheet
- Include same navigation links as desktop Navbar
- Include language switcher and auth section for mobile users
- Close drawer on navigation item click or outside click

## Objective
Extract and migrate Mobile Navigation with hamburger menu and mobile-friendly navigation.

## Detailed Instructions
Complete all items in one response.

1. **Install shadcn/ui Sheet (if needed):**
   - Check if [components/ui/sheet.tsx](components/ui/sheet.tsx) exists
   - If not, install: `npx shadcn@latest add sheet`

2. **Create Mobile Navigation Component:**
   - Create [components/layout/MobileNav.tsx](components/layout/MobileNav.tsx) as a **Client Component**
   - Use shadcn/ui Sheet component with side="left" for slide-out drawer
   - Implement open/close state control

3. **Mobile Menu Content:**
   - Include navigation links: Women, Men, Kids, Brands, Partner with Us, Impact
   - Add section dividers for visual organization
   - Include mobile language switcher (or reuse NavbarLanguageSwitcher)
   - Include auth section: Login button when not authenticated, Profile link when authenticated
   - Add close button (X) in header

4. **Design & Styling:**
   - Apply design tokens consistent with Navbar (text-primary, bg-background, etc.)
   - Use proper spacing for mobile touch targets (larger tap areas)
   - Add visual feedback (hover states, active states) for menu items
   - Ensure drawer slides in from left smoothly

5. **Integration with Navbar:**
   - The Navbar mobile menu trigger should open the MobileNav Sheet
   - This requires creating a shared state or callback mechanism
   - Options: Use a Zustand store (ui.store.ts) or create a context provider
   - Implement the chosen approach and wire the trigger to open the drawer

6. **Route Mapping:**
   - Use same route mapping as Navbar:
     - Women → `/products/women` or `/(shop)/products/women`
     - Men → `/products/men` or `/(shop)/products/men`
     - Kids → `/products/kids` or `/(shop)/products/kids`
     - Brands → `/brands` or `/(shop)/brands`
     - Partner → `/partner` or `/(marketing)/partner`
     - Impact → `/impact` or `/(marketing)/impact`

7. **Translation Support:**
   - Use `useTranslations` from next-intl for client-side translations
   - Reuse existing translation keys from Navbar

8. **Verification:**
   - Ensure MobileNav compiles without TypeScript errors
   - Verify proper use of Client Component
   - Test drawer open/close functionality
   - Confirm menu items navigate to correct routes
   - Verify drawer closes on item click or outside click

## Expected Output
- **Deliverables:** [components/layout/MobileNav.tsx](components/layout/MobileNav.tsx) with slide-out drawer and mobile menu items
- **Success criteria:** MobileNav drawer opens on mobile devices, closes on item click or outside click, menu items navigate to proper routes, integrates with Navbar mobile menu trigger
- **File locations:**
  - Create: [components/layout/MobileNav.tsx](components/layout/MobileNav.tsx)
  - May modify: [components/layout/Navbar.tsx](components/layout/Navbar.tsx) for wiring the trigger

## Memory Logging
Upon completion, you **MUST** log work in: `.apm/Memory/Phase_02_Layout/Task_2.4_Mobile_Navigation.md`
Follow .apm/guides/Memory_Log_Guide.md instructions.

## Reporting Protocol
After logging, you **MUST** output a **Final Task Report** code block.
- **Format:** Use the exact template provided in your .claude/commands/apm-3-initiate-implementation.md instructions.
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager.
