---
task_ref: "Task 3.2 - Quality Process"
agent_assignment: "Agent_About"
memory_log_path: ".apm/Memory/Phase_03_Marketing_Pages/Task_3_2_Quality_Process.md"
execution_type: "single-step"
dependency_context: false
ad_hoc_delegation: false
---

# APM Task Assignment: Quality Process Page

## Task Reference

Implementation Plan: **Task 3.2 - About Pages (Quality Process)** assigned to **Agent_About**

## Objective

Migrate Quality Process page from prototype to Next.js as a Server Component.

## Detailed Instructions

**Complete all items in one response.**

1. **Analyze the prototype:**
   - Read `lab/prototypes/BaruLagi/src/components/QualityProcessPage.tsx` to understand content structure, sections, quality process information, and layout

2. **Create the page:**
   - Create `app/(marketing)/about/quality-process/page.tsx` as a **Server Component**
   - Extract page sections from prototype (hero, process steps, quality standards, etc.)
   - Use design tokens from `tailwind.config.ts` (e.g., `text-accent`, `text-primary`, not hex colors)
   - Use Tailwind classes instead of style attributes
   - Use Next.js `Image` component from `next/image`, not `<img>` tags
   - Use Next.js `Link` component from `next/link`, not `<a>` tags

3. **Styling requirements:**
   - Framer Motion animations with viewport detection (similar to 4.2 patterns)
   - Typography: `font-black`, `font-semibold`, `clamp()` for responsive sizing
   - No hard-coded values — use constants, states, or design tokens

4. **Verify the page:**
   - Check that the page renders correctly
   - Ensure navigation links work
   - Confirm responsive behavior on mobile and desktop

## Expected Output

- **Deliverable:** `app/(marketing)/about/quality-process/page.tsx` with quality assurance content
- **Success criteria:** Page renders correctly, exactly matches prototype visually, navigation works
- **Code quality:** follows standard code organization and component structure according to the proposed directories. ref: `app/(marketing)/impact/page.tsx`
- **File locations:**
  - `app/(marketing)/about/quality-process/page.tsx`

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_03_Marketing_Pages/Task_3_2_Quality_Process.md`

Follow `.apm/guides/Memory_Log_Guide.md` instructions.

**Memory Log Approval Process (MANDATORY):**

1. **AWAIT USER CONFIRMATION** before proceeding to 2
2. Prepare the Memory Log content following `.apm/guides/Memory_Log_Guide.md`
3. Present as a code block for user review
4. After confirmation, write the Memory Log

## Reporting Protocol

**After user confirms Memory Log**, you **MUST** output a **Final Task Report** code block.

- **Format:** Use the exact template provided in `.claude/commands/apm-3-initiate-implementation.md`
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager
