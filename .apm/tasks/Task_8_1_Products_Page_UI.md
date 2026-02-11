---
task_ref: "Task 8.1 - Products Page UI"
agent_assignment: "Agent_Catalog"
memory_log_path: "c:/Users/jobay/swe/findit/barulagi-projects/barulagi/.apm/Memory/Phase_08_Product_Catalog/Task_8_1_Products_Page_UI.md"
execution_type: "single-step"
dependency_context: false
ad_hoc_delegation: false
---

# APM Task Assignment: Products Page UI

## Task Reference
Implementation Plan: **Task 8.1 - Products Page UI** assigned to **Agent_Catalog**

## Objective
Build complete products page UI exactly matching prototype with types, translations, small component structure, and URL state management for filters/search/sort with debounce. **UI only - no API integration yet** (that's Task 8.2).

## Detailed Instructions
Complete all items in one response.

**1. Analyze Prototype Components:**
- Analyze `lab/prototypes/BaruLagi/src/components/WomenShopPage.tsx` for women's product grid layout
- Analyze `lab/prototypes/BaruLagi/src/components/MenShopPage.tsx` for men's product grid layout
- Note: Both files show how title renders differently based on gender filter
- Document all visual elements: grid columns, card spacing, image aspect ratios, badge placements, price formatting, filter layout

**2. TypeScript Types:**
- Use/extend existing `src/types/product.ts` with:
  - `Product` interface: id, name, slug, brand, category, gender, price, originalPrice, condition, size, ecoScore, images, description, inStock
  - `ProductFilter` interface: category, gender, priceRange, condition, brand, ecoScore, size, search
  - `ProductSort` type: 'price_asc' | 'price_desc' | 'new_arrivals' | 'sustainability'
- Export from `features/products/types.ts` as well for feature-level access

**3. Translations:**
- Add `products` namespace to `src/i18n/locales/en.json` and `src/i18n/locales/id.json`
- Include: page titles (All Products, Women, Men), filter labels, sort options, product card labels (condition, eco score), empty states, loading text
- Use `useTranslations('products')` in Client Components, `getTranslations('products')` in Server Components

**4. Create Components in `features/products/components/`:**
- `ProductCard.tsx` - Reusable card with:
  - Product image with hover effect
  - Brand name, product name
  - Price (original + discounted if applicable)
  - Condition badge
  - Eco score badge
  - Favorite/wishlist button
  - TypeScript props interface
- `ProductsGrid.tsx` - Grid layout component:
  - Responsive grid (2 cols mobile, 3-4 cols desktop)
  - Accepts products array prop
  - Maps to ProductCard components
- `ProductsFilters.tsx` - Filter sidebar/panel:
  - Category filter (checkboxes or chips)
  - Gender filter (Men/Women/All)
  - Price range filter
  - Condition filter
  - Brand filter
  - Eco score filter
  - Size filter
  - Clear all filters button
- `ProductsSort.tsx` - Sort dropdown:
  - Price: Low to High
  - Price: High to Low
  - New Arrivals
  - Sustainability Score
- `ProductsSearchBar.tsx` - Search input:
  - Search icon
  - Debounced input (300ms)
  - Clear button
- `ProductsHeader.tsx` - Page header:
  - Dynamic title based on gender filter ("Women's Collection", "Men's Collection", "All Products")
  - Product count
- `ProductsEmptyState.tsx` - Empty results component

**5. URL State Management:**
- Create `features/products/hooks/useProductFilters.ts`:
  - Use `useSearchParams` and `useRouter` for URL sync
  - Debounce filter changes (300ms) before updating URL
  - Parse filters from URL on initial load
  - Provide: filters, setFilter, clearFilters, sortBy, setSortBy, search, setSearch
- URL params should include: `?category=...&gender=...&sort=...&search=...&minPrice=...&maxPrice=...`

**6. Create Product Listing Page:**
- Create `app/[locale]/products/page.tsx` as **Server Component**:
  - Clean composition of components (no direct JSX implementation)
  - Import and render: ProductsHeader, ProductsFilters, ProductsSearchBar, ProductsSort, ProductsGrid
  - Wrap interactive parts in Client Component as needed
- Use **static placeholder data** for now (15-20 products) - defined in `features/products/constants.ts` or similar
- The page should be fully functional visually even without real API

**7. Verify Implementation:**
- UI matches prototype exactly (visual fidelity)
- Responsive layout works on mobile/desktop
- All filters update URL with debounce
- Sorting updates URL
- Search updates URL with debounce
- Page title changes based on gender filter
- TypeScript compilation passes
- Build passes (run `yarn build`)

## Expected Output
- `src/types/product.ts` - Extended Product types (or `features/products/types.ts`)
- `src/i18n/locales/en.json` & `id.json` - Products translations
- `src/features/products/components/ProductCard.tsx`
- `src/features/products/components/ProductsGrid.tsx`
- `src/features/products/components/ProductsFilters.tsx`
- `src/features/products/components/ProductsSort.tsx`
- `src/features/products/components/ProductsSearchBar.tsx`
- `src/features/products/components/ProductsHeader.tsx`
- `src/features/products/components/ProductsEmptyState.tsx`
- `src/features/products/hooks/useProductFilters.ts`
- `src/features/products/constants.ts` - Static placeholder product data
- `src/app/[locale]/products/page.tsx` - Clean page component
- Success: UI matches prototype, URL state syncs correctly, build passes

## Memory Logging
Upon completion, you **MUST** log work in: `c:/Users/jobay/swe/findit/barulagi-projects/barulagi/.apm/Memory/Phase_08_Product_Catalog/Task_8_1_Products_Page_UI.md`
Follow .apm/guides/Memory_Log_Guide.md instructions.

**Memory Log Approval Process (MANDATORY for all tasks):**
1. Prepare the Memory Log content following `.apm/guides/Memory_Log_Guide.md`
2. Present as a code block for user review
3. **AWAIT USER CONFIRMATION** before writing to file
4. After confirmation, write the Memory Log

## Reporting Protocol
**After user confirms Memory Log**, you **MUST** output a **Final Task Report** code block.
- **Format:** Use the exact template provided in your .claude/commands/apm-3-initiate-implementation.md instructions.
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager.

## Architectural Notes
- **UI only** - No API calls or TanStack Query in this task
- Follow RSC-first pattern: Server Component for page, Client Components for interactive parts (filters, sort, search)
- Use design tokens from `config/design-tokens.ts`
- Reference layout components from Phase 2: Navbar, Footer already integrated
- Follow `docs/GOOD_PRACTICES_RESEARCH.md` for component structure
- Small, focused components - each component < 150 lines
- Use `useTranslations('products')` in Client Components (never pass translation functions as props)
