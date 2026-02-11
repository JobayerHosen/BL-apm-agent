# Next Actions

Last updated: 2026-02-11

## Execution Order (recommended)
1. Baseline cleanup
- Normalize duplicate nav translation keys (`logout` vs `logOut`) and usages.
- Fix obvious broken nav links in `Navbar.tsx` and `MobileNav.tsx`.

2. Task 8.3 - Search Page (current priority)
- Implement `src/app/[locale]/(shop)/products/search/page.tsx` using shared products components.
- Wire navbar search to correct route.

3. Task 8.4 - Product Details
- Implement `src/app/[locale]/(shop)/products/[id]/page.tsx` with gallery/info/related items and add-to-cart integration.

4. Then choose one stream
- Stream A (catalog-first): finish cart/wishlist/checkout to complete purchase flow.
- Stream B (platform-first): complete auth + protected routes + brands pages before cart flow.

## Recently Completed
- Task 8.2 completed:
  - `/api/products` now supports filters, sorting, pagination, and richer dummy dataset.
  - Added TanStack Query provider and products query modules (keys/queries/service).
  - Products catalog now uses `useInfiniteQuery` with infinite scroll loading.

## Done Criteria For Each Task
- Page matches prototype visuals.
- Layering rules are respected (`app` compose-only, logic in `features`).
- Translations added in both `en.json` and `id.json`.
- `npm run build` passes.
- `npm run lint` passes.
- Memory updated (`.codex-memory` and APM memory if in APM workflow).
