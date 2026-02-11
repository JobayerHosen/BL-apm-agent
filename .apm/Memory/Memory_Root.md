# BaruLagi – APM Memory Root
**Memory Strategy:** Dynamic-MD
**Project Overview:** Sustainable fashion marketplace Next.js application (BaruLagi) - migrating from Vite prototype to production-ready Next.js 16 App Router app with RSC-first architecture.

---

## Phase 8 - Product Catalog & Search (Progress Update)

**Status:** In Progress (2026-02-11)
**Latest Completed:** Task 8.2

**Task 8.2 Outcome:**
- Reworked `app/api/products/route.ts` to support:
  - filter params (`gender`, `colors`, `sizes`, `priceRanges`, `conditions`, `subcategories`, `search`)
  - sort params (`newest`, `price-low`, `price-high`)
  - page-based pagination (`page`, `limit`) for infinite loading
  - color facet metadata for sidebar color counts
- Reworked `app/api/products/[id]/route.ts` to return product details with `relatedProducts`
- Expanded dummy dataset to 20+ products in `features/products/constants.ts` for realistic pagination/filter coverage
- Added TanStack Query integration:
  - `features/products/products.keys.ts`
  - `features/products/products.queries.ts`
  - `features/products/services/products.api.ts`
  - App-level `QueryProvider` wired in `app/[locale]/layout.tsx`
- Connected catalog UI (`ProductsCatalogClient`) to `useInfiniteQuery` with infinite-scroll loading and loading/error states

**Verification:**
- `npm run lint` passed (warnings only, no errors)
- `npm run build` passed

---

## Phase 1 – Foundation & Configuration Summary

**Status:** ✅ Completed (2025-01-14)
**Agent:** Agent_Setup (all 8 tasks)
**Manager:** Instance 1 → Instance 2 (handover after Task 1.6)

**Outcome:** Established complete project foundation with Next.js 16, TypeScript strict mode, Tailwind CSS v4, shadcn/ui components, ESLint/Prettier configuration, API route structure, Zustand state management, features-based directory structure, and next-intl internationalization with Indonesian/English support.

**Key Deliverables:**
- Next.js 16.1.1 with App Router configured
- React 19.2.3 with TypeScript strict mode and path aliases
- Tailwind CSS v4 with custom design tokens (colors, typography, spacing, radii)
- shadcn/ui with 18 UI components (button, card, badge, input, form, dialog, sheet, etc.)
- ESLint with Next.js 16 flat config + Prettier formatter
- API route structure with dummy endpoints and TypeScript types
- Zustand stores: cart, coins, UI (with localStorage persistence)
- 34 static pages across 5 route groups under [locale] directory
- 13 feature directories with components/hooks/services subdirectories
- next-intl configured with 200+ translation keys, locale routing (id default, /en for English)

**Memory Logs:**
- [Task 1.1 - Core Dependencies](phase-1-foundation/Task_1_1_Core_Dependencies_Configuration.md)
- [Task 1.2 - Design System](phase-1-foundation/Task_1_2_Design_System_Setup.md)
- [Task 1.3 - shadcn/ui](phase-1-foundation/Task_1_3_shadcn_ui_Initialization.md)
- [Task 1.4 - ESLint/Prettier](phase-1-foundation/Task_1_4_ESLint_Prettier_Configuration.md)
- [Task 1.5 - API Routes](phase-1-foundation/Task_1_5_API_Route_Structure_URL_Configuration.md)
- [Task 1.6 - State Management](phase-1-foundation/Task_1_6_State_Management_Infrastructure.md)
- [Task 1.7 - File Structure](phase-1-foundation/Task_1_7_File_Structure_Directories_Setup.md)
- [Task 1.8 - i18n Setup](phase-1-foundation/Task_1_8_Internationalization_Setup.md)

**Important Decisions:**
- Next.js 16 ESLint: Used native `defineConfig` from `eslint/config` instead of FlatCompat
- Toast component: Used sonner instead of deprecated shadcn toast
- localStorage persistence: Maintained for cart/coins stores; will refactor when real APIs added
- i18n routing: Using `localePrefix: 'never'` with cookie-based locale detection - same URLs for both languages, locale stored in cookie + localStorage

---

## Phase 2 – Layout System Summary

**Status:** ✅ Completed (2026-01-14)
**Agent:** Agent_Layout (all 6 tasks)
**Manager:** Instance 2 → Instance 3 (handover after Phase 2)

**Outcome:** Built complete layout system with Navbar, Footer, Avatar Menu, Mobile Navigation, and Home/Landing page. All layout components integrated into root layout with proper semantic HTML structure.

**Key Deliverables:**
- Navbar with navigation links, logo, search/cart triggers, auth-aware rendering (Login/Avatar)
- Footer with company info, quick links, customer service sections, social media icons
- Avatar Menu dropdown (Client Component) with user actions: Profile, Orders, Drops, Eco Coins, Logout
- MobileNav with Sheet drawer component and hamburger menu trigger
- Root layout integration with Navbar, Footer, proper spacing and semantic HTML
- Home/Landing page with hero, trust metrics, featured collections, CTAs
- Dummy APIs created for featured products and brands

**Memory Logs:**
- [Task 2.1 - Navbar](Phase_02_Layout_System/Task_2_1_Navbar.md)
- [Task 2.2 - Footer](Phase_02_Layout_System/Task_2_2_Footer.md)
- [Task 2.3 - Avatar Menu](Phase_02_Layout_System/Task_2_3_Avatar_Menu.md)
- [Task 2.4 - Mobile Navigation](Phase_02_Layout_System/Task_2_4_Mobile_Navigation.md)
- [Task 2.5 - Root Layout Integration](Phase_02_Layout_System/Task_2_5_Root_Layout_Integration.md)
- [Task 2.6 - Home/Landing Page](Phase_02_Layout_System/Task_2_6_Home_Landing_Page.md)

**Important Decisions:**
- tailwindcss-animate plugin added to globals.css for Radix UI animations
- Dummy APIs created for featured products and brands (to be replaced in Phase 14)
- Constants pattern established for data-driven content

---

## Phase 3 – Marketing Pages Summary

**Status:** ✅ Completed (2026-02-05)
**Agent:** Agent_About (Tasks 3.1-3.2), Agent_Support (Tasks 3.3-3.6)
**Manager:** Instance 7 → Instance 8 (handover during Task 3.3)

**Outcome:** Migrated all static content marketing pages from prototype: About pages (Our Story, Quality Process) and Support pages (FAQs, Shipping, Returns, Contact). All pages follow modular section component pattern with full English/Indonesian translations.

**Key Deliverables:**
- About/Our Story page with timeline, mission, and values sections
- About/Quality Process page with process steps and quality standards
- Support/FAQs page with accordion, search filtering (zustand + 300ms debounce), 20 FAQs across 5 categories
- Support/Shipping page with options, timeline table, process flow, 4 info cards
- Support/Returns page with policy, eligibility (AlertCard CVA variants), process flow, refund info
- Support/Contact page with React Hook Form + Zod validation, dummy API route, 8 section components
- Reusable components: Timeline (compound pattern), AlertCard (CVA variants)
- All content translated to EN/ID with ~500+ translation keys added

**Memory Logs:**
- [Task 3.1 - Our Story](Phase_03_Marketing_Pages/Task_3.1_Our_Story.md)
- [Task 3.2 - Quality Process](Phase_03_Marketing_Pages/Task_3_2_Quality_Process.md)
- [Task 3.3 - FAQs](Phase_03_Marketing_Pages/Task_3_3_FAQs.md)
- [Task 3.4 - Shipping](Phase_03_Marketing_Pages/Task_3_4_Shipping.md)
- [Task 3.5 - Returns](Phase_03_Marketing_Pages/Task_3_5_Returns.md)
- [Task 3.6 - Contact](Phase_03_Marketing_Pages/Task_3_6_Contact.md)

**Important Decisions:**
- Constants pattern preferred over API fetching for static content
- Framer Motion import: `import { motion } from 'framer-motion'` (NOT `motion/react`)
- shadcn Accordion: exact prototype version `@radix-ui/react-accordion@1.2.3` required
- Canonical Tailwind v4 classes: `bg-linear-to-*` (NOT `bg-gradient-to-*`), `shrink-0`
- AlertCard component created with CVA variants (success/danger) for reusable status cards
- Zod schema extracted to `features/support/schema.ts` for form validation
- All translations stored in locale files; Server uses `getTranslations()`, Client uses `useTranslations()` locally

---

## Phase 4 – Partner & Impact Pages Summary

**Status:** ✅ Completed (2026-01-28)
**Agent:** Agent_Partner (both tasks)

**Outcome:** Migrated Partner signup page and Impact page from prototype with modular Client Components, Framer Motion animations, next-intl translations, React Hook Form + Zod validation. Discovered critical next-intl architectural pattern for Server/Client Component boundaries.

**Key Deliverables:**
- Partner signup page with 6 section components (Hero, Stats, Why Partner, Benefits Grid, CTA, Signup Form)
- React Hook Form + Zod validation schema extracted to `features/partner/schema.ts`
- Partner dummy API route with toast notifications (Sonner)
- Impact page with 8 section components (Hero, Environmental Impact, Cities, Community, Fashion Heritage, Circular Pillars, Growth, CTA)
- Fixed visual mismatches based on user feedback (card borders, input styles, title formatting with line breaks)
- Full English/Indonesian translations with ~150+ new translation keys

**Memory Logs:**
- [Task 4.1 - Partner Page](Phase_04_Partner_Impact/Task_4_1_Partner_Page.md)
- [Task 4.2 - Impact Page](Phase_04_Partner_Impact/Task_4_2_Impact_Page.md)

**Important Decisions:**
- **CRITICAL ARCHITECTURAL DISCOVERY:** Server Components using `getTranslations()` cannot pass translation functions as props to Client Components. Client Components **must** use `useTranslations()` hook locally. This applies to all future implementations.
- Constants pattern maintained for static content
- Framer Motion import: `import { motion } from 'framer-motion'` (NOT `motion/react`)
- Zod schema extraction pattern: `features/[domain]/schema.ts` for form validation

---
