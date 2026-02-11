# Next Actions

Last updated: 2026-02-11

## Execution Order (recommended)
1. Baseline cleanup
- Fix lint error in `src/features/support/components/FaqsQuickLinks.tsx`.
- Normalize duplicate nav translation keys (`logout` vs `logOut`) and usages.
- Fix obvious broken nav links in `Navbar.tsx` and `MobileNav.tsx`.

2. Task 8.1 - Products Page UI (current priority)
- Implement `features/products/types.ts` and `features/products/constants.ts` with realistic static data.
- Create:
  - `features/products/components/ProductCard.tsx`
  - `features/products/components/ProductsGrid.tsx`
  - `features/products/components/ProductsFilters.tsx`
  - `features/products/components/ProductsSort.tsx`
  - `features/products/components/ProductsSearchBar.tsx`
  - `features/products/components/ProductsHeader.tsx`
  - `features/products/components/ProductsEmptyState.tsx`
  - `features/products/hooks/useProductFilters.ts`
- Replace products page stub in `src/app/[locale]/(shop)/products/page.tsx` with composition-first page.
- Confirm URL-synced filters/search/sort with 300ms debounce.

3. Task 8.2 - Products API + TanStack Query
- Align `/api/products` response shape to paginated query requirements.
- Add query-key and query-options modules in `features/products`.
- Add client query provider (if absent) and connect product listing to `useInfiniteQuery`.

4. Task 8.3 - Search Page
- Implement `src/app/[locale]/(shop)/products/search/page.tsx` using shared products components.
- Wire navbar search to correct route.

5. Task 8.4 - Product Details
- Implement `src/app/[locale]/(shop)/products/[id]/page.tsx` with gallery/info/related items and add-to-cart integration.

6. Then choose one stream
- Stream A (catalog-first): finish cart/wishlist/checkout to complete purchase flow.
- Stream B (platform-first): complete auth + protected routes + brands pages before cart flow.

## Done Criteria For Each Task
- Page matches prototype visuals.
- Layering rules are respected (`app` compose-only, logic in `features`).
- Translations added in both `en.json` and `id.json`.
- `npm run build` passes.
- `npm run lint` passes.
- Memory updated (`.codex-memory` and APM memory if in APM workflow).
