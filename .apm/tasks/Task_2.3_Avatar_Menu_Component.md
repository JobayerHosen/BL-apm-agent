---
task_ref: "Task 2.3 - Avatar Menu Component"
agent_assignment: "Agent_Layout"
memory_log_path: ".apm/Memory/Phase_02_Layout/Task_2.3_Avatar_Menu_Component.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Avatar Menu Component

## Task Reference
Implementation Plan: **Task 2.3 – Avatar Menu Component** assigned to **Agent_Layout**

## Context from Dependencies
This task depends on **Phase 1: Foundation & Configuration** (Agent_Setup) and **Task 2.1** (Agent_Layout, same-agent).

**Integration Steps (complete in one response):**
1. Read [components/layout/Navbar.tsx](components/layout/Navbar.tsx) to understand where Avatar Menu will be integrated (auth state section)
2. Examine [components/ui/dropdown-menu.tsx](components/ui/dropdown-menu.tsx) to understand shadcn/ui Dropdown Menu component structure
3. Read [lib/auth/session.ts](lib/auth/session.ts) to understand the Session interface and placeholder implementation

**Producer Output Summary (from Task 2.1):**
- **Navbar Integration Point:** Avatar Menu will replace the avatar placeholder in Navbar when user is authenticated
- **Session Interface:** `Session` type with `user` object containing `name`, `email`, `image` properties
- **Auth State Pattern:** Navbar uses `const session = await getSession()` placeholder (returns null until Phase 5)
- **Design Tokens:** Use established patterns (text-primary, bg-accent, etc.)

**Integration Requirements:**
- Create as **Client Component** (dropdown toggle state required)
- Accept user data as props from parent Server Component (Navbar)
- Use shadcn/ui Dropdown Menu component for the dropdown
- Include menu items: Profile, Orders, Drops, Eco Coins, Logout
- Handle logout placeholder (will implement real NextAuth signOut in Phase 5)

## Objective
Create Avatar Menu dropdown component with user actions (profile, orders, drops, coins, logout).

## Detailed Instructions
Complete all items in one response.

1. **Create Avatar Menu Component:**
   - Create [components/layout/AvatarMenu.tsx](components/layout/AvatarMenu.tsx) as a **Client Component**
   - Accept user data as props: `name`, `email`, `image` (optional avatar URL)
   - Use shadcn/ui Dropdown Menu component for the dropdown trigger and content

2. **Avatar Trigger:**
   - Display user avatar (if image provided) or fallback to user initials
   - Use Avatar component from shadcn/ui if available, or create custom avatar display
   - Show chevron/down arrow indicator to indicate dropdown functionality

3. **Dropdown Menu Items:**
   - **Profile:** Links to `/profile` or `/(dashboard)/profile`
   - **Orders:** Links to `/orders` or `/(dashboard)/orders`
   - **Drops:** Links to `/drops` or `/(dashboard)/drops`
   - **Eco Coins:** Links to `/rewards` or `/(dashboard)/rewards` with coin balance display
   - **Logout:** Placeholder function (will implement NextAuth signOut in Phase 5)

4. **Design & Styling:**
   - Apply design tokens consistent with Navbar (text-primary, hover states)
   - Use icons from lucide-react for menu items (User, Package, Recycle, Coins, LogOut)
   - Ensure proper spacing and hover states for menu items
   - Show user name and email in dropdown header

5. **TypeScript Types:**
   - Define props interface for user data: `AvatarMenuProps`
   - Include proper types for menu item actions and navigation

6. **Verification:**
   - Ensure AvatarMenu compiles without TypeScript errors
   - Verify proper use of Client Component (marked with `'use client'`)
   - Test dropdown open/close functionality
   - Confirm menu items navigate to correct routes

## Expected Output
- **Deliverables:** [components/layout/AvatarMenu.tsx](components/layout/AvatarMenu.tsx) with dropdown functionality and user data props
- **Success criteria:** Avatar Menu dropdown opens/closes correctly, menu items navigate to proper routes, displays user info, follows RSC-first pattern (Client Component with props from Server Component)
- **File locations:**
  - Create: [components/layout/AvatarMenu.tsx](components/layout/AvatarMenu.tsx)

## Memory Logging
Upon completion, you **MUST** log work in: `.apm/Memory/Phase_02_Layout/Task_2.3_Avatar_Menu_Component.md`
Follow .apm/guides/Memory_Log_Guide.md instructions.

## Reporting Protocol
After logging, you **MUST** output a **Final Task Report** code block.
- **Format:** Use the exact template provided in your .claude/commands/apm-3-initiate-implementation.md instructions.
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager.
