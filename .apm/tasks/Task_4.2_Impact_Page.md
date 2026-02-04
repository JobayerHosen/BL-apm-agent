---
task_ref: "Task 4.2 - Impact Page"
agent_assignment: "Agent_Partner"
memory_log_path: ".apm/Memory/Phase_04_Partner_Impact/Task_4_2_Impact_Page.md"
execution_type: "single-step"
dependency_context: false
ad_hoc_delegation: false
---

# APM Task Assignment: Impact Page

## Task Reference

Implementation Plan: **Task 4.2 - Impact Page** assigned to **Agent_Partner**

## Objective

Migrate Impact page from prototype with environmental impact metrics display.

## Detailed Instructions

Complete all items in one response.

1. **Analyze prototype ImpactPage:**

   - Read `lab/prototypes/BaruLagi/src/components/ImpactPage.tsx` for content structure and metrics sections
   - Identify all impact metrics displayed (e.g., waste diverted, water saved, CO2 reduced, items processed)
   - Note the layout structure and visual presentation of metrics

2. **Create Impact page:**

   - Create `app/(marketing)/impact/page.tsx` as a **Server Component**
   - Put impact data in `features/constants.ts` and import from there.
   - Render sections with shadcn Card components for metrics display
   - Use simple CSS-based displays for visualizing impact data (progress bars, stat cards, etc.)
   - Match prototype design exactly (font weights, spacing, colors, `border-black/10`)

3. **Verify functionality:**
   - Confirm page renders correctly at `/impact` route
   - Verify all impact metrics display properly
   - Ensure responsive behavior matches prototype
   - Test that navigation to/from the page works correctly

## Expected Output

- **Deliverables:**

  - `app/(marketing)/impact/page.tsx` - Impact page with metrics display
  - `features/impact/types.ts` - TypeScript types for impact data

- **Success criteria:**

  - Page is visually identical to prototype
  - All impact metrics display correctly from dummy API
  - Server-side data fetching follows architectural standards (no fetch in `app/`)
  - TypeScript compilation passes

- **File locations:**
  - Page: `app/(marketing)/impact/page.tsx`
  - Types: `features/impact/types.ts`

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_04_Partner_Impact/Task_4_2_Impact_Page.md`
Follow .apm/guides/Memory_Log_Guide.md instructions.

**Memory Log Approval Process (MANDATORY for all tasks):**

1. **AWAIT USER CONFIRMATION** before proceeding to memory log.
2. Prepare the Memory Log content following `.apm/guides/Memory_Log_Guide.md`
3. After confirmation, write the Memory Log

## Reporting Protocol

**After user confirms Memory Log**, you **MUST** output a **Final Task Report** code block.

- **Format:** Use the exact template provided in your .claude/commands/apm-3-initiate-implementation.md instructions.
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager.

---

**Architectural Standards (MANDATORY):**

- Reference: `docs/GOOD_PRACTICES_RESEARCH.md`
- Data fetching MUST be in `features/impact/services/impact.server.ts` (NOT in `app/`)
- Use `import "server-only"` in service files
- Page component MUST compose components, not implement logic directly
- Server Component by default (Client Component only if interactivity needed)
- Exact visual match required - match prototype font weights, spacing, colors, `border-black/10`
