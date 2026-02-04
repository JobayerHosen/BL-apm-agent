---
task_ref: "Task 2.6.1 - Refactor Home Page (Architectural Fix)"
agent_assignment: "Agent_Layout"
memory_log_path: ".apm/Memory/Phase_02_Layout/Task_2.6.1_Refactor_Home_Page.md"
execution_type: "multi-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Refactor Home Page (Architectural Fix)

## Task Reference
Implementation Plan: **Task 2.6.1 - Refactor Home Page (Architectural Fix)** assigned to **Agent_Layout**

## Context from Dependencies

Building on your Task 2.6 work, the current home page implementation at [`app/(shop)/page.tsx`](barulagi-by-findit/src/app/(shop)/page.tsx) has all logic dumped inline (~880 lines). This violates the architectural standards defined in [`docs/GOOD_PRACTICES_RESEARCH.md`](docs/GOOD_PRACTICES_RESEARCH.md).

**Issues with Current Implementation:**
- Data fetching logic is directly in the page component (violates "app/ must not contain fetch logic")
- All sections are implemented as inline JSX (violates "pages compose components")
- No separation between presentation and data layer
- Difficult to test, maintain, and reuse components

**Your Previous Outputs (Task 2.6):**
- Created `app/api/products/featured/route.ts` - GET endpoint returning 4 featured products
- Created `app/api/brands/route.ts` - GET endpoint returning 8 brands
- Created `components/home/newsletter-form.tsx` - Client Component for newsletter (this is correct, keep as-is)
- Created translation keys in `i18n/locales/en.json` and `id.json`

## Objective

Refactor the home page to follow [`docs/GOOD_PRACTICES_RESEARCH.md`](docs/GOOD_PRACTICES_RESEARCH.md) architectural standards while maintaining exact visual fidelity.

**CRITICAL:** Visual output MUST NOT change - only internal structure.

## Detailed Instructions

Complete in **3 exchanges**, one step per response. **AWAIT USER CONFIRMATION** before proceeding to each subsequent step.

### Step 1: Create Feature Structure & Service Layer

1. **Read the good practices guide:**
   - Read [`docs/GOOD_PRACTICES_RESEARCH.md`](docs/GOOD_PRACTICES_RESEARCH.md) completely
   - Pay special attention to sections 1-5 (Layered Responsibility, RSC Rules, Data Fetching, API Organization)

2. **Create the feature directory structure:**
   ```
   features/home/
   ├── components/
   ├── services/
   └── types.ts
   ```

3. **Create `features/home/types.ts`:**
   - Export `HomeData` interface containing `featuredProducts` and `brands`
   - Re-export types from API routes if needed

4. **Create `features/home/services/home.server.ts`:**
   - Add `import "server-only"` at the top
   - Create `getFeaturedProducts()` function - fetch from `API_URLS.products.featured`
   - Create `getBrands()` function - fetch from `API_URLS.brands.list`
   - Create `getHomeData()` function - fetches both in parallel using `Promise.all`
   - Export all functions with proper TypeScript types

5. **Verify TypeScript compilation** passes

**Stop after Step 1. AWAIT USER CONFIRMATION before proceeding to Step 2.**

### Step 2: Extract Section Components

1. **Create `features/home/components/HeroSection.tsx`:**
   - Extract hero section JSX from current page (lines 67-225 approximately)
   - Accept `translations` prop (use `getTranslations` result)
   - Return only the hero section markup
   - Keep all inline styles, font weights, colors exactly as-is

2. **Create `features/home/components/HowItWorksSection.tsx`:**
   - Extract "How It Works" section (circular desktop + stacked mobile)
   - Accept `translations` prop
   - Preserve all SVG arrows, positioning, animations

3. **Create `features/home/components/ImpactStatsSection.tsx`:**
   - Extract impact statistics bar section
   - Accept `translations` prop

4. **Create `features/home/components/DropOffSection.tsx`:**
   - Extract drop-off feature section with benefits
   - Accept `translations` prop

5. **Create `features/home/components/BrandsSection.tsx`:**
   - Extract partner brands carousel section
   - Accept `brands` array prop and `translations` prop
   - Use existing Carousel component from shadcn/ui

6. **Create `features/home/components/FeaturedProductsSection.tsx`:**
   - Extract featured products grid section
   - Accept `featuredProducts` array prop and `translations` prop
   - Use existing Card component from shadcn/ui

7. **Verify TypeScript compilation** passes for all components

**Stop after Step 2. AWAIT USER CONFIRMATION before proceeding to Step 3.**

### Step 3: Create Home Component & Final Verification

1. **Create `features/home/components/Home.tsx`:**
   - This is the main home page component (composition layer)
   - Import `getHomeData` from `features/home/services/home.server`
   - Import all section components
   - Keep `getTranslations` call at the top
   - Call `getHomeData()` to fetch data
   - Render all section components with data props
   - No direct JSX implementation (composition only)
   - Component should be < 100 lines

2. **Refactor `app/(shop)/page.tsx` to re-export:**
   - Replace entire content with simple re-export:
   ```tsx
   export { default } from '@/features/home/components/Home';
   export { metadata } from '@/features/home/components/Home';
   ```
   - Page should be < 5 lines

3. **Verify visual fidelity:**
   - Run `npm run dev`
   - Compare page with current implementation - output MUST be identical
   - Check all font weights (600-900) are preserved
   - Check `border-black/10` is preserved
   - Test responsive behavior on mobile/desktop
   - Verify all CTAs navigate correctly

4. **Clean up:**
   - Remove any unused imports
   - Run `npm run build` to verify build passes
   - Fix any TypeScript or linting errors

5. **Present Memory Log draft for approval:**
   - Prepare the Memory Log content following `.apm/guides/Memory_Log_Guide.md`
   - Include all created/modified files
   - Include visual verification results
   - Include any issues encountered
   - **DO NOT write to file yet** - present as a code block for user review
   - **AWAIT USER CONFIRMATION** before writing to `.apm/Memory/Phase_02_Layout/Task_2.6.1_Refactor_Home_Page.md`

6. **After user confirmation:**
   - Write Memory Log to file
   - Output Final Task Report

**Stop after Step 3. Report completion.**

## Expected Output

- **Deliverables:**
  - `features/home/types.ts` - Home data types
  - `features/home/services/home.server.ts` - Data fetching with `server-only`
  - `features/home/components/Home.tsx` - Main home page component (composition of sections)
  - `features/home/components/HeroSection.tsx` - Hero section
  - `features/home/components/HowItWorksSection.tsx` - How it works section
  - `features/home/components/ImpactStatsSection.tsx` - Impact stats section
  - `features/home/components/DropOffSection.tsx` - Drop-off section
  - `features/home/components/BrandsSection.tsx` - Brands carousel
  - `features/home/components/FeaturedProductsSection.tsx` - Featured products
  - Refactored `app/(shop)/page.tsx` - Simple re-export (< 5 lines)

- **Success Criteria:**
  - Visual output is identical to before refactoring
  - All fetch logic is in `features/home/services/home.server.ts`
  - `app/(shop)/page.tsx` is a simple re-export (< 5 lines)
  - `features/home/components/Home.tsx` is composition-only (< 100 lines)
  - Each section component is < 200 lines
  - TypeScript compilation passes
  - Build passes

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_02_Layout/Task_2.6.1_Refactor_Home_Page.md`

**Process:**
1. Prepare Memory Log content following `.apm/guides/Memory_Log_Guide.md` instructions
2. Present as a code block for user review
3. **AWAIT USER CONFIRMATION** before writing to file
4. After confirmation, write the Memory Log

Include:
- All created/modified files
- Visual verification results (before/after comparison)
- Any issues encountered during refactoring

## Reporting Protocol

**After user confirms Memory Log**, you **MUST** output a **Final Task Report** code block.

**Format:**
```markdown
---
## Task 2.6.1 - Refactor Home Page: COMPLETED

### Files Created:
- [file paths]

### Files Modified:
- [file paths]

### Visual Verification:
- [confirmation that output is identical]

### Build Status:
- [TypeScript/Build results]

### Next Steps:
- Ready to proceed with Phase 3
---
```
