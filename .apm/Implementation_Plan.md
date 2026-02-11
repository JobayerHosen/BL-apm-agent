# BaruLagi – APM Implementation Plan

**Memory Strategy:** Dynamic-MD
**Last Modification:** Restructured Phase 8 tasks: 8.1 (UI only), 8.2 (API + TanStack Query), 8.3 (Search), 8.4 (Details)
**Project Overview:** Sustainable fashion marketplace Next.js application (BaruLagi) - migrating from Vite prototype to production-ready Next.js 16 App Router app with RSC-first architecture. Complete dev plan: Foundation, Layout, Marketing pages, Partner & Impact, Brands, Auth, Shared UI extraction, Product Catalog, Drops, Dashboard/Rewards, Cart/Checkout, Orders, Profile, Backend API Integration.

## Development Philosophy

**End Goal:** A codebase where:

- UIs match prototype exactly (visual fidelity)
- State management is implemented correctly
- API integration follows best practices with well-organized components, fetchers, queries, utilities, etc.
- Clean, standard project structure

### Architectural Standards (MANDATORY)

**Reference:** `docs/GOOD_PRACTICES_RESEARCH.md` - All agents MUST follow these rules

**Two Core Principles:**

1. **Exact Visual Match:** UIs must match prototype exactly.
2. **Architectural Best Practices:** Follow layered responsibility model strictly
   **Layered Responsibility Model:**
   | Layer | Purpose | Must NOT contain |
   |-------|---------|------------------|
   | `app/` | Routing, layouts, composition | Business logic, fetch logic |
   | `features/` | Domain logic, data access, actions | Route concerns |
   | `components/` | Shared UI primitives | Domain logic |
   | `lib/` | Infra (auth, fetch, env, permissions) | UI, feature logic |
   | `store/` | UI-only client state | Server data, auth |
   | `middleware` | Auth gating, redirects | Fetching business data |

**Component Rules:**

- Pages compose components, never implement logic directly
- Server Components by default; Client Components only for interactivity
- Small, focused components; extract repeated patterns to `features/{domain}/components/`
- Data fetching in `features/{domain}/services/*.server.ts` (outside `app/`)

### Current Architecture Patterns (from git migration 39642c7..adbfe41)

**next-intl Internationalization (CRITICAL):**

| Aspect                  | Pattern                                                            |
| ----------------------- | ------------------------------------------------------------------ |
| **Route Structure**     | ALL routes MUST be under `src/app/[locale]/` (NOT `src/app/`)      |
| **i18n Infrastructure** | `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/i18n/config.ts` |
| **Locale Middleware**   | Removed — handled by next-intl routing                             |
| **Translation Method**  | Server: `getTranslations()` from `next-intl/server`                |
|                         | Client: `useTranslations()` locally (NEVER from props)             |

**Server Data Fetching Pattern:**

```typescript
// 1. Service file with server-only directive
// features/[feature]/services/*.server.ts
import "server-only";

export async function getData() {
  // Fetch from API (internal or external)
  return data;
}

// 2. Async wrapper component with Suspense
async function Content() {
  const t = await getTranslations('namespace');
  const data = await getData();
  return <Component data={data} translations={t} />;
}

export function ComponentWithSuspense() {
  return (
    <Suspense fallback={<Skeleton />}>
      <Content />
    </Suspense>
  );
}
```

**Error Handling Pattern (from `src/lib/utils.ts`):**

| Utility                              | Purpose                                   |
| ------------------------------------ | ----------------------------------------- |
| `getMessage(error)`                  | Extract error messages from API responses |
| `handleApiResponse<T>()`             | Type-safe API response handler            |
| `setBackendFieldErrors(form, error)` | Set React Hook Form field errors          |
| `clearBackendFieldErrors(form)`      | Clear form field errors before submission |

**API Configuration Pattern:**

| Type                 | URL Pattern            | Environment Variable     |
| -------------------- | ---------------------- | ------------------------ |
| Internal Next.js API | Relative path `/api/*` | None                     |
| External Backend API | `NEXT_PUBLIC_API_URL`  | Required in `.env.local` |

**TypeScript Type Organization:**

- API types: `src/types/[domain].ts` (e.g., `product.ts`, `brands.ts`)
- List responses: Use `PaginatedResponse<T>` (Django REST Framework format)
- Import from centralized location

**Component Structure Pattern:**

1. **Presentation Component** — Receives props, renders UI
2. **Async Wrapper** — Fetches data, passes props to presentation
3. **Skeleton Component** — Loading state for Suspense fallback

**Data Fetching Rules:**
| Use case | Correct approach |
|----------|------------------|
| Static/SSR page data | Server Component + fetch in `features/` services |
| Auth-protected data | Server Component + session check |
| Filter/search/pagination | Client Component + TanStack Query |
| Mutations | Server Actions |

**Mental Model:**

- Server owns data
- Client owns interaction
- Features own logic
- App owns routing
- Auth never touches client state

**API Integration Strategy:**

- Until backend APIs are available, use **dummy APIs as placeholders**
- For every page-level task, Implementation Agent must explicitly identify content that may come from backend and ask whether to implement dummy API for that part
- Manager Agent tracks all implemented dummy APIs and adds corresponding tasks to **Phase 13: Backend API Integration** at the end of this plan
- When backend APIs become available, Phase 13 tasks will replace dummy implementations with real API calls

---

## Phase 1: Foundation & Configuration

Establish the complete project foundation with all tooling, configuration, and infrastructure required for subsequent development. This phase creates the technical baseline for migrating the prototype to a production Next.js 16 application.

### Task 1.1 – Core Dependencies & Configuration - Agent_Setup ✓

**Status:** COMPLETED (2025-01-14)
**Agent:** Agent_Setup

**Objective:** Install all required dependencies and configure Next.js 16, TypeScript, and path aliases.

**Output:** Updated `package.json`, `next.config.ts`, `tsconfig.json` with all dependencies installed and verified working.

**Guidance:** Follow Next.js 16 documentation for App Router configuration. Ensure path aliases match the file structure specification (`@/components`, `@/lib`, `@/features`, etc.).

1. Install all required dependencies: React 19, Next.js 16, Tailwind CSS v4, TypeScript, next-intl, TanStack Query, React Hook Form, Zod, Zustand, NextAuth, and dev dependencies (ESLint, Prettier, types)
2. Configure `next.config.ts` for Next.js 16 App Router with required plugins (next-intl, etc.)
3. Configure `tsconfig.json` with strict mode enabled and path aliases (`@/components`, `@/lib`, `@/features`, `@/config`, `@/types`, `@/hooks`, `@/store`)
4. Update `package.json` scripts to include development (`dev`), build (`build`), and lint (`lint`) commands
5. Verify setup by running `yarn dev` and confirming Next.js starts without errors

### Task 1.2 – Tailwind CSS & Design System Setup - Agent_Setup ✓

**Status:** COMPLETED (2025-01-14)
**Agent:** Agent_Setup

**Objective:** Configure Tailwind CSS v4, extract design tokens from prototype, and set up global styles.

**Output:** `tailwind.config.ts`, `src/app/globals.css` with design tokens, and `src/config/design-tokens.ts`.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/index.css` for design tokens. Extract to named exports for reusability. Maintain visual fidelity to prototype while improving organization. **Depends on: Task 1.1 Output**

1. Analyze prototype styles (`lab/prototypes/BaruLagi/src/index.css`) for design tokens: colors (primary, secondary, accent), spacing scale, typography (font families, sizes, weights), border radius values
2. Extract design tokens to `config/design-tokens.ts` - organize into named exports (colors, spacing, typography, radii) for reusability across components
3. Configure `tailwind.config.ts` to use Tailwind v4 with custom design tokens mapped to Tailwind utilities
4. Update `app/globals.css` to include Tailwind directives, custom CSS variables, and any base styles from prototype
5. Verify Tailwind configuration by checking that utility classes render correctly in the browser

### Task 1.3 – shadcn/ui Initialization - Agent_Setup ✓

**Status:** COMPLETED (2025-01-14)
**Agent:** Agent_Setup

**Objective:** Initialize shadcn/ui and add base UI components used across the application.

**Output:** `components.json`, shadcn/ui configuration, and base UI components in `components/ui/`.

**Guidance:** Use `npx shadcn@latest add <component>` for each component. Add components incrementally and verify each installation. **Depends on: Task 1.1 Output**

1. Initialize shadcn/ui with `npx shadcn@latest init` - configure to use `components/ui` directory, Tailwind CSS, and TypeScript
2. Add commonly used UI components: button, card, badge, separator, skeleton (use `npx shadcn@latest add <component>` for each)
3. Add form and input components: input, label, form, textarea, select, checkbox, radio-group
4. Add feedback and overlay components: dialog, sheet, drawer, toast (sonner), alert, tooltip

### Task 1.4 – ESLint & Prettier Configuration - Agent_Setup ✓

**Status:** COMPLETED (2025-01-14)
**Agent:** Agent_Setup
**Note:** Used Next.js 16 native flat config format (better approach than specified FlatCompat)

**Objective:** Configure ESLint with Next.js 16 rules and set up Prettier formatter.

**Output:** `eslint.config.mjs`, `.prettierrc`, `.prettierignore` with appropriate rules.

**Guidance:** Follow Next.js 16 ESLint configuration format. Configure Prettier to match common conventions (singleQuote, trailingComma, etc.). **Depends on: Task 1.1 Output**

- Configure `eslint.config.mjs` with Next.js 16 recommended rules, TypeScript rules, and custom rules for the project (enforce proper imports, no console logs in production, etc.)
- Create `.prettierrc` with formatting preferences (tab width, semi, singleQuote, trailingComma, etc.) and `.prettierignore` to exclude build artifacts and dependencies
- Verify ESLint and Prettier work by running lint and format commands on the existing codebase

### Task 1.5 – API Route Structure & URL Configuration - Agent_Setup ✓

**Status:** COMPLETED (2025-01-14)
**Agent:** Agent_Setup

**Objective:** Create API route structure for dummy data and set up central API URL configuration.

**Output:** `app/api/` directory structure, `config/api-urls.ts`, `lib/fetch/types.ts`, and initial dummy API routes.

**Guidance:** Follow the "simple API routes with central URL file" approach. Create feature-based subdirectories. Use TypeScript types for all API contracts. **Depends on: Task 1.1 Output**

1. Create API directory structure under `app/api/` with organized subdirectories: `auth/`, `products/`, `cart/`, `orders/`, `drops/`, `rewards/`, `brands/`, `impact/`
2. Create `config/api-urls.ts` as single source of truth for API endpoints - export constant `API_URLS` object grouped by feature (auth, products, cart, etc.) with TypeScript types
3. Create `lib/fetch/types.ts` with shared API response types (`ApiResponse<T>`, `ApiError`, etc.) for type safety across all API calls
4. Create initial dummy API route handlers for products (`app/api/products/route.ts`) and auth (`app/api/auth/[...nextauth]/route.ts` placeholder) - return dummy data with proper TypeScript types

### Task 1.6 – State Management Infrastructure - Agent_Setup ✓

**Status:** COMPLETED (2025-01-14)
**Agent:** Agent_Setup
**Note:** localStorage persistence maintained for current phase; will refactor to sync with server APIs when added

**Objective:** Set up Zustand stores for client-side state (cart, coins, UI).

**Output:** `store/cart.store.ts`, `store/coins.store.ts`, `store/ui.store.ts`, `store/index.ts`.

**Guidance:** Create stores for UI state only (no auth state - use server-side session). Include TypeScript types for all state and actions. **Depends on: Task 1.1 Output**

- Create `store/cart.store.ts` with cart state (items, total, add/remove/update operations) using Zustand - include TypeScript types for CartItem, CartState
- Create `store/coins.store.ts` with coin balance state (balance, transactions, earn/spend operations) - include TypeScript types for Transaction, CoinsState
- Create `store/ui.store.ts` for UI state (modal open/close, sidebar toggle, filter panel) - include TypeScript types for UIState
- Create `store/index.ts` that exports all stores for easy imports and includes shared TypeScript interfaces

### Task 1.7 – File Structure & Directories Setup - Agent_Setup ✓

**Status:** COMPLETED (2025-01-14)
**Agent:** Agent_Setup

**Objective:** Create the complete features-based directory structure as specified in `file-structure.md`.

**Output:** Complete directory tree with all required folders and placeholder files.

**Guidance:** Follow the provided `barulagi-by-findit/file-structure.md` exactly. Create all route groups, feature directories, and supporting infrastructure. **Depends on: Task 1.1 Output**

1. Create App Router route groups under `app/`: `(auth)/`, `(cart)/`, `(dashboard)/`, `(marketing)/`, `(shop)/` - each with `layout.tsx` where appropriate (auth gates for protected groups)
2. Create features directory structure under `features/`: `products/`, `cart/`, `checkout/`, `orders/`, `drops/`, `rewards/`, `favourites/`, `brands/`, `impact/`, `profile/`, `about/`, `dashboard/`, `support/` - each with subdirectories: `components/`, `hooks/`, `services/`, `types.ts`, `constants.ts`
3. Create shared components directories: `components/ui/` (already created by shadcn), `components/layout/`, `components/common/`
4. Create lib infrastructure directories: `lib/auth/`, `lib/fetch/` (with `server.ts`, `client.ts`, `types.ts`), `lib/utils/`
5. Create config directory with placeholder files: `config/constants.ts`, `config/permissions.ts`, `config/site.ts`, `config/categories.ts`
6. Create additional directories: `hooks/` (cross-feature hooks), `types/` (global types), `i18n/` (locales: `en.json`, `id.json`)

### Task 1.8 – Internationalization Setup - Agent_Setup ✓

**Status:** COMPLETED (2025-01-14)
**Agent:** Agent_Setup
**Note:** Using `localePrefix: 'as-needed'` - Indonesian (default) has no prefix, English uses `/en`

**Objective:** Configure next-intl for Indonesian/English language support.

**Output:** next-intl configuration, locale files (`i18n/locales/en.json`, `i18n/locales/id.json`), and `middleware.ts`.

**Guidance:** Follow next-intl documentation for Next.js 16 App Router. Extract common translations from prototype. **Depends on: Task 1.1 Output**

1. Install next-intl package: `npm install next-intl`
2. Create `i18n/config.ts` with locale configuration (default: 'id', locales: ['id', 'en']) and `i18n/request.ts` with request configuration for Next.js 16
3. Create locale files `i18n/locales/en.json` and `i18n/locales/id.json` with common translations (navigation, buttons, errors, etc.) - extract key translation strings from prototype
4. Create `middleware.ts` in project root with next-intl middleware to handle locale detection and routing
5. Update root layout (`app/layout.tsx`) to use next-intl provider and verify language switching works

---

## Phase 2: Layout System

Build the core layout components used across all pages including Home/Landing. This phase creates the visual framework with Navbar, Footer, Home page, Avatar Menu, and Mobile Navigation, establishing the design system and user navigation patterns for the entire application.

### Task 2.1 – Navbar Component - Agent_Layout ✓

**Status:** COMPLETED (2026-01-14)
**Agent:** Agent_Layout

**Objective:** Extract and migrate Navbar from prototype with navigation links and auth-aware rendering.

**Output:** `components/layout/Navbar.tsx` with navigation structure, logo, search/cart triggers, and auth state awareness.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/Header.tsx`. Create as Server Component by default. Use server-side session for auth state (no client-side auth tokens). **Depends on: Phase 1 Completion**

1. Analyze prototype Header component for structure, navigation items, logo placement, search trigger, cart trigger, auth button
2. Create `components/layout/Navbar.tsx` as a Server Component by default - extract navigation structure from prototype with links to home, shop, brands, impact, about, support
3. Add auth-aware rendering: show "Login" button when not authenticated, show Avatar Menu when authenticated (use server-side session check, not client state)
4. Add responsive behavior: show hamburger menu trigger on mobile, cart badge, search trigger
5. Verify Navbar renders correctly at the top of the page with proper links and auth state

### Task 2.2 – Footer Component - Agent_Layout ✓

**Status:** COMPLETED (2026-01-14)
**Agent:** Agent_Layout

**Objective:** Extract and migrate Footer from prototype with links and branding.

**Output:** `components/layout/Footer.tsx` with footer sections, company info, quick links, and social media icons.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/Footer.tsx`. Create as Server Component (static content). **Depends on: Phase 1 Completion**

1. Analyze prototype Footer component for structure, links sections, branding content, social media icons
2. Create `components/layout/Footer.tsx` as a Server Component - extract footer sections: company info, quick links, customer service, social media
3. Organize footer content using design tokens and reusable components where applicable - ensure links match route structure
4. Verify Footer renders correctly at the bottom of the page with proper styling and responsive behavior

### Task 2.3 – Avatar Menu Component - Agent_Layout ✓

**Status:** COMPLETED (2026-01-14)
**Agent:** Agent_Layout

**Objective:** Create Avatar Menu dropdown component with user actions (profile, orders, drops, coins, logout).

**Output:** `components/layout/AvatarMenu.tsx` with dropdown functionality and user data props.

**Guidance:** Create as Client Component (dropdown toggle state). Fetch user data server-side in parent, pass as props. Use shadcn dropdown menu. **Depends on: Phase 1 Completion, Task 2.1 Output by Agent_Layout**

1. Create `components/layout/AvatarMenu.tsx` as a Client Component (needs dropdown toggle state) - accept user data as props from parent Server Component
2. Fetch user data server-side in parent component (session, user name, avatar URL) - pass as props to AvatarMenu
3. Implement dropdown toggle using shadcn/ui dropdown menu or popover component - include menu items: Profile, Orders, Drops, Eco Coins, Logout
4. Add proper TypeScript types for user props and menu item actions
5. Verify Avatar Menu dropdown opens/closes correctly and menu items navigate to correct routes

### Task 2.4 – Mobile Navigation - Agent_Layout ✓

**Status:** COMPLETED (2026-01-14)
**Agent:** Agent_Layout
**Note:** Added tailwindcss-animate plugin to globals.css for Radix UI animations

**Objective:** Extract and migrate Mobile Navigation with hamburger menu and mobile-friendly navigation.

**Output:** `components/layout/MobileNav.tsx` with slide-out drawer and mobile menu items.

**Guidance:** Create as Client Component (drawer state). Use shadcn/ui Sheet component. Wire to hamburger trigger from Navbar. **Depends on: Phase 1 Completion, Task 2.1 Output**

1. Analyze prototype Header for mobile menu structure - identify which navigation items appear in mobile view
2. Create `components/layout/MobileNav.tsx` as a Client Component (needs drawer state) - use shadcn/ui Sheet component for slide-out drawer
3. Implement drawer open/close state - wire hamburger trigger from Navbar to open MobileNav drawer
4. Populate mobile menu items with same navigation links as Navbar - organize into sections if needed
5. Verify MobileNav drawer opens on mobile devices and closes on item click or outside click

### Task 2.5 – Root Layout Integration - Agent_Layout ✓

**Status:** COMPLETED (2026-01-14)
**Agent:** Agent_Layout
**Note:** Layout already integrated from previous tasks - verification only

**Objective:** Integrate all layout components into root layout with proper structure.

**Output:** Updated `app/layout.tsx` with Navbar, Footer, and proper content layout.

**Guidance:** Use semantic HTML (header, main, footer). Ensure proper spacing for page content. **Depends on: Task 2.1, Task 2.2, Task 2.3, Task 2.4 Output**

- Update `app/layout.tsx` to include Navbar at the top and Footer at the bottom - use proper semantic HTML (header, main, footer)
- Add proper spacing and container structure - ensure main content area has appropriate padding to account for fixed header if needed
- Verify layout renders correctly with Navbar and Footer in place, and that page content flows between them properly

### Task 2.6 – Home/Landing Page - Agent_Layout ✓

**Status:** COMPLETED (2026-01-14)
**Agent:** Agent_Layout
**Note:** Created dummy APIs for featured products and brands

**Objective:** Migrate Home/Landing page from prototype with hero section, metrics, and featured collections.

**Output:** `app/[locale]/page.tsx` with hero, trust metrics, featured collections, and CTAs.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/HomePage.tsx` and `Landing2.tsx`. Create as Server Component. Use design tokens. **Depends on: Phase 1 Completion, Task 2.1, Task 2.2 Output**

1. Analyze prototype HomePage and Landing2 components for hero section, metrics/trust badges, featured collections, promotional banners, CTAs
2. Create `app/[locale]/page.tsx` as a Server Component - migrate key sections: hero with mission statement and CTAs, trust metrics (items sold, happy members, rating), featured products carousel, promo banners
3. Implement CTA buttons for "Shop Now" and "Submit Old Clothes" that link to appropriate pages
4. Use design tokens for consistent styling, ensure responsive behavior for hero and grid layouts
5. Verify page renders correctly, CTAs navigate to proper routes, and layout integrates with Navbar/Footer

### Task 2.6.1 – Refactor Home Page (Architectural Fix) - Agent_Layout

**Status:** NOT STARTED
**Agent:** Agent_Layout

**Objective:** Refactor home page to follow `docs/GOOD_PRACTICES_RESEARCH.md` - extract components, move data fetching to services, maintain visual fidelity.

**Output:** Refactored home page with proper architecture: `features/home/` structure, extracted section components, service layer for data fetching.

**Guidance:** **CRITICAL:** This is an architectural refactoring task. MUST follow `docs/GOOD_PRACTICES_RESEARCH.md` rules exactly. Visual output MUST NOT change - only internal structure. **Depends on: Task 2.6 Output**

**Architectural Rules to Follow:**

- Data fetching MUST be in `features/home/services/home.server.ts` (NOT in `app/`)
- Sections MUST be extracted to `features/home/components/` (HeroSection, HowItWorksSection, ImpactStatsSection, DropOffSection, BrandsSection, FeaturedProductsSection, NewsletterSection)
- Page component MUST only compose components (no direct JSX implementation)
- All components MUST be Server Components by default (except NewsletterForm which is already Client)
- Use `server-only` import in service files

1. **Create feature directory structure:**
   - `features/home/components/` - for all section components
   - `features/home/services/` - for data fetching
   - `features/home/types.ts` - for home-specific types

2. **Extract data fetching to service layer:**
   - Create `features/home/services/home.server.ts` with `import "server-only"`
   - Move fetch logic for featured products and brands into `getFeaturedProducts()` and `getBrands()` functions
   - Create `getHomeData()` function that fetches all data in parallel
   - Export types for home page data

3. **Extract section components:**
   - `HeroSection.tsx` - Hero section with CTAs and trust metrics
   - `HowItWorksSection.tsx` - Circular flow layout (desktop) + stacked (mobile)
   - `ImpactStatsSection.tsx` - Impact statistics bar
   - `DropOffSection.tsx` - Drop-off feature with benefits
   - `BrandsSection.tsx` - Partner brands carousel
   - `FeaturedProductsSection.tsx` - Featured products grid
   - `components/home/newsletter-form.tsx`

4. **Create main page component:**
   `app/[locale]/page.tsx` should
   - Import `getHomeData` from service
   - Call `getHomeData()` to fetch data
   - Render section components with data props
   - No direct JSX implementation (composition only)

5. **Verify visual fidelity:**
   - Compare before/after - output MUST be identical
   - Check all font weights, colors, spacing are preserved
   - Test responsive behavior unchanged
   - Verify CTAs and navigation still work

**Files to Create:**

- `features/home/services/home.server.ts`
- `features/home/types.ts`
- `features/home/components/HeroSection.tsx`
- `features/home/components/HowItWorksSection.tsx`
- `features/home/components/ImpactStatsSection.tsx`
- `features/home/components/DropOffSection.tsx`
- `features/home/components/BrandsSection.tsx`
- `features/home/components/FeaturedProductsSection.tsx`

**Success Criteria:**

- Page is visually identical to before refactoring
- All fetch logic is in `features/home/services/home.server.ts`
- Each section component is < 200 lines
- TypeScript compilation passes
- Build passes

---

## Phase 3: Marketing Pages

Migrate static content pages from prototype (About and Support sections). This phase delivers straightforward content pages with lower complexity, establishing the marketing and support content infrastructure for the application.

### Task 3.1 – About Pages (Our Story) - Agent_About ✓

**Status:** COMPLETED (2026-01-28)
**Agent:** Agent_About
**Note:** Page created at `/about` route with reusable Timeline component using compound pattern

**Objective:** Migrate Our Story page from prototype to Next.js.

**Output:** `app/[locale]/about/page.tsx` with hero, story timeline, mission, and values sections.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/OurStoryPage.tsx`. Create as Server Component. Use design tokens. **Depends on: Phase 2 Completion**

1. Analyze `lab/prototypes/BaruLagi/src/components/OurStoryPage.tsx` for content structure, sections, images, and layout
2. Create `app/[locale]/about/page.tsx` as a Server Component - extract page sections: hero, story timeline, mission, values
3. Migrate content from prototype - use design tokens for styling, ensure responsive behavior, optimize images
4. Verify page renders correctly with proper navigation and links work

### Task 3.2 – About Pages (Quality Process) - Agent_About ✓

**Status:** COMPLETED (2026-01-30)
**Agent:** Agent_About
**Note:** User reorganized features/about/ folder with data in constants pattern

**Objective:** Migrate Quality Process page from prototype to Next.js.

**Output:** `app/[locale]/about/quality-process/page.tsx` with quality assurance content.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/QualityProcessPage.tsx`. Create as Server Component. **Depends on: Phase 2 Completion**

1. Analyze `lab/prototypes/BaruLagi/src/components/QualityProcessPage.tsx` for content structure and quality process information
2. Create `app/[locale]/about/quality-process/page.tsx` as a Server Component - extract sections: hero, process steps, quality standards
3. Migrate content from prototype - use design tokens, ensure responsive layout
4. Verify page renders correctly and navigation works

### Task 3.3 – Support Pages (FAQs) - Agent_Support ✓

**Status:** COMPLETED (2026-02-04)
**Agent:** Agent_Support
**Note:** Created shadcn/ui Accordion, zustand store for debounced search (300ms), FAQ content translated to EN/ID, smooth animations

**Objective:** Migrate FAQs page from prototype to Next.js with accordion functionality.

**Output:** `app/[locale]/support/faq/page.tsx` with accordion-style FAQ items.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/FAQsPage.tsx`. Use shadcn accordion. **Depends on: Phase 2 Completion**

1. Analyze `lab/prototypes/BaruLagi/src/components/FAQsPage.tsx` for FAQ categories, questions, and answers
2. Create `app/[locale]/support/faq/page.tsx` as a Server Component - extract FAQ content by category
3. Use shadcn accordion component for FAQ items - may need Client Component wrapper for accordion state
4. Verify page renders correctly and accordion expand/collapse works

### Task 3.4 – Support Pages (Shipping) - Agent_Support ✓

**Status:** COMPLETED (2026-02-05)
**Agent:** Agent_Support
**Note:** 7 section components created; fixed framer-motion import error; shipping options, timeline table, process flow implemented; translated to EN/ID

**Objective:** Migrate Shipping info page from prototype to Next.js.

**Output:** `app/[locale]/support/shipping/page.tsx` with shipping policies and information.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/ShippingPage.tsx`. Create as Server Component. **Depends on: Phase 2 Completion**

1. Analyze `lab/prototypes/BaruLagi/src/components/ShippingPage.tsx` for shipping policy content and structure
2. Create `app/[locale]/support/shipping/page.tsx` as a Server Component - extract sections: shipping options, delivery times, costs
3. Migrate content from prototype - use design tokens for consistent styling
4. Verify page renders correctly with proper formatting

### Task 3.5 – Support Pages (Returns) - Agent_Support ✓

**Status:** COMPLETED (2026-02-05)
**Agent:** Agent_Support
**Note:** Created reusable AlertCard component (CVA variants: success/danger); fixed ShippingInfoCards translation path; used canonical Tailwind classes (bg-linear-to-\*); all content translated

**Objective:** Migrate Returns info page from prototype to Next.js.

**Output:** `app/[locale]/support/returns/page.tsx` with return policy content.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/ReturnsPage.tsx`. Create as Server Component. **Depends on: Phase 2 Completion**

1. Analyze `lab/prototypes/BaruLagi/src/components/ReturnsPage.tsx` for return policy content and structure
2. Create `app/[locale]/support/returns/page.tsx` as a Server Component - extract sections: return conditions, process, refunds
3. Migrate content from prototype - use design tokens for consistent styling
4. Verify page renders correctly with proper formatting

### Task 3.6 – Support Pages (Contact) - Agent_Support ✓

**Status:** COMPLETED (2026-02-05)
**Agent:** Agent_Support
**Note:** Contact form with React Hook Form + Zod; 8 section components; dummy API route; Zod schema extracted to schema.ts; full translations; Phase 3 COMPLETE

**Objective:** Migrate Contact page from prototype to Next.js with functional contact form.

**Output:** `app/[locale]/support/contact/page.tsx` with contact information and form.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/ContactPage.tsx`. Use React Hook Form + Zod.
ref: src\features\partner\components\PartnerSignupForm.tsx
**Depends on: Phase 2 Completion**

1. Analyze `lab/prototypes/BaruLagi/src/components/ContactPage.tsx` for contact form fields, contact information, and layout
2. Create `app/[locale]/support/contact/page.tsx` as a Server Component - extract contact info section and form
3. Create contact form using React Hook Form + Zod validation - fields: name, email, subject, message
4. Create dummy API route `app/api/contact/route.ts` for form submission - return dummy success response
5. Use constants file for contacts, etc.
6. Verify page renders correctly and form submission works with proper validation

---

## Phase 4: Partner & Impact Pages

Migrate Partner signup page and Impact page from prototype. This phase delivers medium-complexity pages with forms and metrics visualization.

### Task 4.1 – Partner Page - Agent_Partner ✓

**Status:** COMPLETED (2026-01-28)
**Agent:** Agent_Partner

**Objective:** Migrate Partner page from prototype with signup form.

**Output:** `app/[locale]/partner/page.tsx` with partner benefits and signup form.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/PartnerPage.tsx`. Use React Hook Form + Zod validation. **Depends on: Phase 2 Completion**

1. Analyze prototype PartnerPage for content structure, partner benefits sections, signup form fields
2. Create `app/api/partner/route.ts` - dummy API route for partner signup form submission
3. Create `app/[locale]/partner/page.tsx` as Server Component - extract sections: hero with CTA, benefits list, requirements, signup form. Breakdown page sections into smaller components.
4. Implement signup form using React Hook Form + Zod validation - fields may include: business name, contact email, phone, business type, message
5. Verify page renders correctly, form validation works, submission shows success message

### Task 4.2 – Impact Page - Agent_Partner ✓

**Status:** COMPLETED (2026-01-17)
**Agent:** Agent_Partner
**Note:** Discovered critical next-intl architectural pattern: Server Components use getTranslations(), Client Components use useTranslations() locally (never pass translation functions as props)

**Objective:** Migrate Impact page from prototype with environmental impact metrics.

**Output:** `app/[locale]/impact/page.tsx` with impact metrics display.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/ImpactPage.tsx`. Create impact API with dummy data. **Depends on: Phase 2 Completion**

1. Analyze prototype ImpactPage for content structure and metrics sections
2. Create `app/api/impact/route.ts` - dummy API returning impact metrics (waste diverted, water saved, CO2 reduced, items processed)
3. Create `app/[locale]/impact/page.tsx` as Server Component - fetch impact data from API, render sections with shadcn cards for metrics
4. Use simple CSS-based displays for visualizing impact data
5. Verify page renders correctly, impact metrics display properly

---

## Phase 5: Brands Pages

Migrate Brands listing and Brand profile pages from prototype. This phase delivers data-aware pages with dynamic content and dummy API integration.

### Task 5.1 – Brands Listing Page - Agent_Brands

**Objective:** Migrate Brands listing page from prototype.

**Output:** `app/[locale]/brands/page.tsx` with brand cards grid.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/BrandsPage.tsx`. Create Server Component with API fetching. **Depends on: Phase 2 Completion**

1. Analyze prototype BrandsPage for grid layout and brand card structure
2. Create `app/api/brands/route.ts` - dummy API route returning array of brand objects with id, name, slug, logo, description, category, productCount, sustainabilityScore
3. Create `features/brands/types.ts` - define Brand interface with all properties
4. Create `app/[locale]/brands/page.tsx` as Server Component - fetch brands from API, render grid layout with brand cards
5. Verify page renders correctly with dummy data, brand cards display properly, responsive grid works

### Task 5.2 – Brand Details Page - Agent_Brands

**Objective:** Migrate Brand details page from prototype.

**Output:** `app/[locale]/brands/[id]/page.tsx` with brand profile and products.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/BrandPage.tsx`. Create Server Component with dynamic routing. **Depends on: Task 5.1 Output**

1. Analyze prototype BrandPage for hero section, brand story layout, sustainability metrics, product grid structure
2. Create `app/api/brands/[id]/route.ts` - dummy API route returning single brand with full details and related products array
3. Create `app/[locale]/brands/[id]/page.tsx` as Server Component - fetch brand by id from API, render sections: hero with logo, brand story, sustainability metrics, featured products grid
4. Add navigation back to brands listing page and links to product detail pages
5. Verify page renders for different brand IDs, all sections display correctly, navigation works

---

## Phase 6: Authentication System

Implement the complete authentication system with NextAuth and two-step email+OTP modal flow. This phase builds the auth infrastructure from scratch (prototype has no auth) with proper session management and protected route middleware.

### Task 6.1 – NextAuth & Auth API Routes - Agent_Auth

**Objective:** Set up NextAuth.js and create dummy auth API routes for email/OTP authentication.

**Output:** `lib/auth/auth.ts`, NextAuth API route, auth API routes, session helper functions.

**Guidance:** Use Credentials provider with dummy email/OTP verification. Configure JWT sessions. Create session helpers for Server Components. **Depends on: Phase 1 Completion**

1. Create `lib/auth/auth.ts` with NextAuth configuration - Credentials provider for dummy email/OTP, JWT session strategy, callbacks
2. Create `app/api/auth/[...nextauth]/route.ts` NextAuth API route handler
3. Create auth API routes: `app/api/auth/check-email/route.ts`, `send-otp/route.ts`, `verify-otp/route.ts`, `register/route.ts` - dummy endpoints returning success
4. Create `lib/auth/session.ts` with session helper functions for Server Components
5. Verify NextAuth configuration works, auth API routes return proper responses

### Task 6.2 – Auth Modal Component - Agent_Auth

**Objective:** Create two-step email+OTP modal component with validation and NextAuth integration.

**Output:** `components/layout/AuthModal.tsx` with Step 1 (email) and Step 2 (OTP), integrated with Navbar.

**Guidance:** Use React Hook Form + Zod for validation. Call dummy auth APIs. Call NextAuth signIn on OTP verification. **Depends on: Task 6.1 Output, Phase 2 Completion**

1. Create `components/layout/AuthModal.tsx` as Client Component - use shadcn Dialog, implement Step 1 with email input (React Hook Form + Zod validation), transition to Step 2 on success
2. Implement Step 2 with 6-digit OTP input (individual boxes or single input with formatting), Zod validation, form submission calling dummy verify-otp API
3. Integrate NextAuth signIn callback with dummy credential verification - create session, close modal on success
4. Update Navbar to fetch server-side session, wire "Login" button to open modal, conditionally render Avatar Menu when authenticated
5. Verify auth flow: clicking Login opens modal, email submission shows OTP step, OTP verification authenticates user, Navbar updates to show Avatar Menu

### Task 6.3 – Protected Route Middleware - Agent_Auth

**Objective:** Configure middleware to protect dashboard and cart routes.

**Output:** Updated `middleware.ts` with auth guards for protected routes.

**Guidance:** Check for valid NextAuth session. Redirect unauthenticated users to home. Configure public routes. **Depends on: Task 6.1 Output**

- Update `middleware.ts` to protect dashboard and cart routes - check for valid session, redirect to home if not authenticated
- Configure public routes (home, shop, brands, about, support) to not require authentication
- Verify protected routes redirect unauthenticated users and authenticated users can access dashboard and cart

---

## Phase 7: Shared UI Components Extraction

Extract and create reusable UI components based on prototype patterns. This phase identifies common patterns from implemented pages and extracts them into shared components for consistency and reduced duplication. **Note: Implementation Agents will report usability requirements to Manager Agent, who will coordinate with SharedUI agent for extraction.**

### Task 7.1 – Filter & Tab Components - Agent_SharedUI

**Objective:** Extract filter and tab components based on patterns from implemented product catalog pages.

**Output:** Filter components in `components/common/filters/`, tab components in `components/common/tabs/`.

**Guidance:** Analyze implemented product pages for filter/tab patterns. Extract to Client Components for interactivity. Use shadcn as base. **Depends on: Phases 1-6 Completion, usability requirements from Agent_Catalog**

1. Analyze implemented product catalog pages for filter patterns (sidebar filters, filter chips, multi-select dropdowns) and tab usage patterns
2. Create filter components: `FilterSidebar.tsx`, `FilterChips.tsx`, `MultiSelectFilter.tsx` - collapsible filters, active state display, remove functionality
3. Create tab components: `TabNavigation.tsx` with variants (`TabsWithContent.tsx`, `TabsAsLinks.tsx` if needed)
4. Ensure components work with keyboard navigation, have proper ARIA attributes, integrate with React Hook Form and TanStack Query
5. Verify extracted components maintain visual fidelity and functional behavior

### Task 7.2 – Card & Modal Components - Agent_SharedUI

**Objective:** Extract card and modal wrapper components based on patterns from implemented pages.

**Output:** Card components in `components/common/cards/`, modal wrappers in `components/common/modals/`.

**Guidance:** Analyze implemented pages for card/modal patterns. Ensure responsive design. Use design tokens. **Depends on: Phases 1-6 Completion, usability requirements from multiple agents**

1. Analyze implemented pages for card patterns (ProductCard, BrandCard, ContentCard) and modal usage patterns (sizes, behaviors, close patterns)
2. Create card components: `ProductCard.tsx`, `BrandCard.tsx`, `ContentCard.tsx` - with hover effects, responsive grids, design token usage
3. Create modal wrappers: `ModalWrapper.tsx`, `ConfirmDialog.tsx`, `FormModal.tsx` - standardized sizes, close behavior, backdrop patterns
4. Create progress/wizard components: `ProgressBar.tsx`, `StepIndicator.tsx`, `WizardProgress.tsx` for multi-step flows
5. Verify all components are responsive, accessible, and maintain consistent styling

### Task 7.3 – Form Input Components - Agent_SharedUI

**Objective:** Extract custom form input components based on patterns from implemented forms.

**Output:** Form inputs in `components/common/forms/`: SearchInput, QuantitySelector, FileUpload, etc.

**Guidance:** Analyze implemented forms for custom input patterns. Integrate with React Hook Form. Add TypeScript types. **Depends on: Phases 1-6 Completion, usability requirements from multiple agents**

1. Analyze implemented forms for custom input patterns: search inputs, quantity selectors, file uploads, etc.
2. Create `SearchInput.tsx` - search input with icon, debounced handling, clear button
3. Create `QuantitySelector.tsx` - quantity input with increment/decrement buttons, min/max validation
4. Create `FileUpload.tsx` - file upload with drag-drop, preview, remove functionality
5. Verify all form components integrate with React Hook Form, have proper TypeScript types, and accessibility

---

## Phase 8: Product Catalog & Search

Build the product catalog with filters, search, and product details. This phase implements TanStack Query for client-side data fetching, advanced filter state management, and search functionality, establishing the core e-commerce patterns for the application.

### Task 8.1 – Products Page UI - Agent_Catalog

**Objective:** Build complete products page UI exactly matching prototype with types, translations, small component structure, and URL state management for filters/search/sort with debounce.

**Output:** Products listing page with clean component structure, TypeScript types, translations, URL-synced filters/sort/search (debounced).

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/WomenShopPage.tsx` and `MenShopPage.tsx`. Two files show how title renders differently based on gender filter. Focus on UI only - use static placeholder data for now (API integration in Task 8.2). **Depends on: Phase 1 Completion, Phase 2 Completion**

1. **Types:** Use/extend `types/product.ts` - Product, ProductFilter, ProductSort interfaces
2. **Translations:** Add `products` namespace to `src/i18n/locales/en.json` and `id.json`
3. **Components:** Create small, focused components in `features/products/components/`:
   - `ProductCard.tsx` - Reusable product card with image, price, badges
   - `ProductsGrid.tsx` - Product grid layout
   - `ProductsFilters.tsx` - Filter sidebar/panel (category, price, condition, brand, eco score, size)
   - `ProductsSort.tsx` - Sort dropdown
   - `ProductsSearchBar.tsx` - Search input
   - `ProductsHeader.tsx` - Page title that changes based on filter (Men/Women/All)
4. **Page:** Create `app/[locale]/products/page.tsx` - Clean Server Component composing all section components
5. **URL State:** Filters, sort, search must reflect in URL with debounce (300ms)
   - Use `useSearchParams` and `useRouter` for URL sync
   - Debounce filter/search changes before updating URL
6. Verify UI matches prototype exactly, responsive layout works, URL state syncs correctly

### Task 8.2 – Products API & TanStack Query - Agent_Catalog

**Objective:** Create dummy product APIs and implement TanStack Query with infinite scroll pagination.

**Output:** Dummy product API routes, TanStack Query setup, infinite scroll product loading.

**Guidance:** Follow `docs/TANSTACK_QUERY.md` for query keys, options, and infinite scroll patterns. **Depends on: Task 8.1 Output**

1. **Dummy API Routes:**
   - `app/api/products/route.ts` - GET with filtering/sorting/pagination support
   - `app/api/products/[id]/route.ts` - Single product with related products
   - Generate 20-30 dummy products with variety (categories, brands, prices, conditions, eco scores, sizes)
2. **TanStack Query Setup:**
   - Create `lib/fetch/client.ts` - QueryClient configuration (if not exists)
   - Create `features/products/products.keys.ts` - Query keys factory
   - Create `features/products/products.queries.ts` - Query options factory with `infiniteQueryOptions`
3. **Infinite Scroll:**
   - Implement `useInfiniteQuery` with pagination
   - Add IntersectionObserver for auto-load on scroll
   - Show loading skeleton during fetch
4. **Integration:**
   - Connect Task 8.1 UI components to TanStack Query hooks
   - Pass filter/sort/search params from URL to query
5. Verify infinite scroll works, filters update query correctly, loading states display properly

### Task 8.3 – Search Page - Agent_Catalog

**Objective:** Implement search functionality with debounced input and search results page.

**Output:** Search in Navbar and `app/[locale]/products/search/page.tsx` with TanStack Query.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/SearchPage.tsx`. Debounce input. URL state for search query. Reuse components from Task 8.1. **Depends on: Task 8.1, Task 8.2 Output, Phase 2 Completion**

1. Analyze prototype SearchPage for search results layout
2. Update products API to support `q` search parameter
3. Create `features/products/hooks/useSearch.ts` - custom hook with debounced search (300ms), URL state sync, TanStack Query
4. Create `app/[locale]/products/search/page.tsx` - search results page reusing ProductCard and ProductsGrid
5. Integrate search input in Navbar - navigate to search page on submit
6. Verify search debounces, results update, clear search resets

### Task 8.4 – Product Details Page - Agent_Catalog

**Objective:** Migrate product details page with image gallery, product info, related products.

**Output:** `app/[locale]/products/[id]/page.tsx` with complete product details and add to cart.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/ProductPage.tsx`. Dynamic route [id]. Image gallery with zoom. **Depends on: Task 8.1, Task 8.2 Output, Phase 2 Completion**

1. Analyze prototype ProductPage for structure: image gallery, info sections, badges, reviews, related products
2. Create product details API route returning single product with full details and related products array
3. Create `app/[locale]/products/[id]/page.tsx` - Server Component fetching product by id, rendering all sections
4. Migrate sections: image gallery with zoom/lightbox, product info (title, price, description, size, condition), eco score badge, sustainability metrics, add to cart button, related products grid
5. Verify page renders for different product IDs, image gallery zoom works, add to cart updates cart state, related products link correctly

---

## Phase 9: Drop-off & Recycling

Implement the drop-off wizard for users to submit old clothes. This phase builds the multi-step drop-off flow with coin estimation, tracking, and status management.

### Task 9.1 – Drop-off Wizard & API - Agent_Drops

**Objective:** Create drop-off wizard with item details, categorization, and drop method selection.

**Output:** `app/[locale]/dashboard/drops/submit/page.tsx` multi-step wizard, drop-off API routes.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/DropSubmission.tsx`. Multi-step form with progress indicator. Dummy APIs. **Depends on: Phase 6 Completion, Phase 2 Completion**

1. Analyze prototype DropSubmission for wizard steps, form fields, progress indicator, coin estimation display
2. Create drop-off API routes: `app/api/drops/estimate/route.ts`, `submit/route.ts` - return coin estimates, create drop submissions
3. Create `app/[locale]/dashboard/drops/submit/page.tsx` - multi-step wizard (item details → categories → drop method → confirm)
4. Implement progress indicator (WizardProgress component from Phase 7), form validation (React Hook Form + Zod), coin estimation display
5. Verify wizard steps progress correctly, coin estimates update based on inputs, submission creates drop record

### Task 9.2 – Drop Tracking Page - Agent_Drops

**Objective:** Create drop tracking page showing submission status and timeline.

**Output:** `app/[locale]/dashboard/drops/page.tsx` with drop list, status timeline, and detail views.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/TrackingPage.tsx`. Server Component with API fetching. **Depends on: Task 9.1 Output, Phase 2 Completion**

1. Analyze prototype TrackingPage for drop list layout, status badges, timeline display, audit log
2. Create `app/api/drops/route.ts` and `app/api/drops/[id]/route.ts` - dummy APIs returning drop submissions with status history
3. Create `app/[locale]/dashboard/drops/page.tsx` - Server Component fetching user's drops, displaying cards with status, linking to detail pages
4. Create `app/[locale]/dashboard/drops/[id]/page.tsx` - drop detail with status timeline (waiting → in transit → sorting → completed), coin earnings, audit log
5. Verify pages render correctly with dummy data, status timeline displays progression, navigation works

---

## Phase 10: Dashboard, Wallet & Rewards

Build member dashboard, Eco Coins wallet, and rewards system. This phase implements the user dashboard with transactions, achievements, vouchers, and rewards catalog.

### Task 10.1 – Member Dashboard - Agent_Dashboard

**Objective:** Create member dashboard with transactions, achievements, and activity feed.

**Output:** `app/[locale]/dashboard/dashboard/page.tsx` with user stats, transactions, achievements.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/MemberDashboard.tsx`. Server Component with API fetching. **Depends on: Phase 6 Completion, Phase 2 Completion**

1. Analyze prototype MemberDashboard for dashboard layout, stats sections, transaction history, achievements display
2. Create dashboard API routes: `app/api/dashboard/stats/route.ts`, `transactions/route.ts`, `achievements/route.ts`
3. Create `app/[locale]/dashboard/dashboard/page.tsx` - Server Component fetching dashboard data, rendering sections: coin balance overview, transactions list, achievements, activity feed
4. Implement transaction filtering (by type, date range) and achievement badges with progress indicators
5. Verify dashboard renders correctly, data displays properly, filters work

### Task 10.2 – Rewards Catalog - Agent_Dashboard

**Objective:** Create rewards catalog with redeem functionality.

**Output:** `app/[locale]/dashboard/rewards/page.tsx` with rewards catalog.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/RewardsPage.tsx`. Catalog with redeem functionality. **Depends on: Task 10.1 Output, Phase 2 Completion**

1. Analyze prototype RewardsPage for rewards catalog layout and redemption flow
2. Create rewards API routes: `app/api/rewards/catalog/route.ts`, `redeem/route.ts`
3. Create `app/[locale]/dashboard/rewards/page.tsx` - Server Component fetching rewards catalog, displaying available rewards (vouchers, credits, products) with coin costs
4. Implement redeem functionality - clicking redeem deducts coins and adds reward to user's vouchers
5. Verify rewards catalog displays correctly, redemption updates coin balance, success message shows

### Task 10.3 – Vouchers Management - Agent_Dashboard

**Objective:** Create voucher management page showing user's vouchers.

**Output:** `app/[locale]/dashboard/vouchers/page.tsx` with user vouchers list.

**Guidance:** Based on rewards catalog structure. Show active, expired, and used vouchers. **Depends on: Task 10.2 Output**

1. Create `app/api/vouchers/route.ts` - dummy API returning user's vouchers with status (active, expired, used)
2. Create `app/[locale]/dashboard/vouchers/page.tsx` - Server Component fetching user's vouchers, displaying in organized sections
3. Show voucher details: code, discount type, value, expiry date, status
4. Add ability to copy voucher code for active vouchers
5. Verify vouchers display correctly with proper status indicators, copy functionality works

---

## Phase 11: Cart, Wishlist & Checkout

Implement shopping cart, wishlist, and multi-step checkout flow. This phase builds the e-commerce transaction flow with cart management, address selection, and order placement.

### Task 11.1 – Cart - Agent_Cart

**Objective:** Create shopping cart functionality with Zustand state management.

**Output:** Cart drawer/page with add/remove/update functionality, using Zustand cart store.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/CartDrawer.tsx`. Use Zustand store. **Depends on: Phase 1 Completion (Zustand), Phase 8 Completion (products), Phase 2 Completion**

1. Analyze prototype CartDrawer for cart layout, item display, quantity controls, operations
2. Update `store/cart.store.ts` if needed for cart operations
3. Create cart API route: `app/api/cart/route.ts` for CRUD operations
4. Create cart drawer component or page (based on prototype) - display cart items, quantity controls, remove buttons, subtotal, coin earning estimate, checkout button
5. Verify cart operations work (add/remove/update), cart state persists, checkout button navigates to checkout

### Task 11.2 – Wishlist - Agent_Cart

**Objective:** Create wishlist functionality with add/remove capabilities.

**Output:** `app/[locale]/favourites/page.tsx` with product grid and remove functionality.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/FavouritesPage.tsx`. Use Zustand store or API. **Depends on: Phase 1 Completion (Zustand), Phase 8 Completion (products), Phase 2 Completion**

1. Analyze prototype FavouritesPage for wishlist layout and item display
2. Create wishlist API route: `app/api/favorites/route.ts` for add/remove/list operations
3. Create `app/[locale]/favourites/page.tsx` as Server Component - fetching favorites, displaying product grid with remove functionality
4. Add "Add to Wishlist" button on product detail pages (Task 8.5)
5. Verify wishlist operations work, items persist, add/remove functionality works correctly

### Task 11.3 – Checkout Flow - Agent_Cart

**Objective:** Create multi-step checkout flow with shipping, delivery, payment, and review.

**Output:** `app/[locale]/cart/checkout/[step]/page.tsx` for shipping, delivery, payment, review steps.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/CheckoutPage.tsx`. Multi-step with progress indicator. Dummy APIs. **Depends on: Task 11.1 Output, Phase 2 Completion, Phase 10.2 Completion (for coin redemption)**

1. Analyze prototype CheckoutPage for checkout steps, form fields, progress indicator, order summary
2. Create checkout API routes: `app/api/checkout/validate-step/route.ts`, `submit-order/route.ts` - dummy validation and order creation
3. Create `app/[locale]/cart/checkout/shipping/page.tsx` - address selection or new address form (React Hook Form + Zod)
4. Create `app/[locale]/cart/checkout/delivery/page.tsx` - courier selection, delivery options with pricing
5. Create `app/[locale]/cart/checkout/payment/page.tsx` - payment method selection, coin redemption option
6. Create `app/[locale]/cart/checkout/review/page.tsx` - order summary, all details review, place order button
7. Verify multi-step flow works, progress indicator updates, form validation works, order creation succeeds, navigation to order confirmation

---

## Phase 12: Orders & Order Management

Implement order history, order details, and order tracking functionality. This phase builds the post-purchase experience with order viewing, tracking, and cancellation/return flows.

### Task 12.1 – Orders List - Agent_Orders

**Objective:** Create order history page showing user's orders.

**Output:** `app/[locale]/dashboard/orders/page.tsx` with order list and status.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/OrdersPage.tsx`. Server Component with API fetching. **Depends on: Phase 11.3 Completion, Phase 2 Completion**

1. Analyze prototype OrdersPage for order list layout, order card structure
2. Create orders API route: `app/api/orders/route.ts` - returning user's orders with status, items, tracking
3. Create `app/[locale]/dashboard/orders/page.tsx` - Server Component fetching orders, displaying cards with order number, date, status, total, actions
4. Add filtering and sorting options for orders
5. Verify order list displays correctly, filters work, order cards link to detail pages

### Task 12.2 – Order Details - Agent_Orders

**Objective:** Create order details page with tracking information.

**Output:** `app/[locale]/dashboard/orders/[id]/page.tsx` with complete order information.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/OrderConfirmationPage.tsx`. Server Component with API fetching. **Depends on: Task 12.1 Output**

1. Analyze prototype OrderConfirmationPage for order details sections
2. Create orders API route: `app/api/orders/[id]/route.ts` - returning order details with items, shipping, tracking
3. Create `app/[locale]/dashboard/orders/[id]/page.tsx` - Server Component fetching order details, displaying order info, items, shipping details, progress timeline
4. Add actions for reorder, contact support
5. Verify order details display correctly, timeline shows order progress, actions work

### Task 12.3 – Cancel/Return Flows - Agent_Orders

**Objective:** Implement order cancellation and return request functionality.

**Output:** Cancel and return flows with forms, confirmation dialogs, and status updates.

**Guidance:** Use React Hook Form + Zod. Confirmation dialogs from Phase 7. API integration. **Depends on: Task 12.2 Output, Phase 7 Completion**

1. Create cancel/return API routes: `app/api/orders/[id]/cancel/route.ts`, `orders/[id]/return/route.ts` - dummy endpoints updating order status
2. Implement cancel flow on order details page - cancel button opens confirmation dialog, form for reason selection, API call updates status
3. Implement return flow with return request form - reason selection, item selection, photo upload, comments
4. Update order details page to show cancel/return eligibility based on order status, display cancel/return history
5. Verify cancel/return flows work, orders show updated status, confirmation dialogs function correctly

---

## Phase 13: Profile & Account Settings

Implement user profile, address book, and account settings functionality. This phase builds the account management experience with profile editing, address management, and preferences.

### Task 13.1 – Profile & Address Book - Agent_Profile

**Objective:** Create profile page with editable user info and address book management.

**Output:** `app/[locale]/dashboard/profile/page.tsx` with profile editing and address book CRUD operations.

**Guidance:** Analyze `lab/prototypes/BaruLagi/src/components/ProfilePage.tsx`. React Hook Form + Zod. API integration. **Depends on: Phase 6 Completion, Phase 2 Completion**

1. Analyze prototype ProfilePage for profile sections, editable fields, address book layout
2. Create profile API routes: `app/api/profile/route.ts`, `addresses/route.ts`, `addresses/[id]/route.ts` - dummy endpoints for profile and address CRUD
3. Create `app/[locale]/dashboard/profile/page.tsx` - Server Component fetching profile data and addresses, displaying editable profile section (name, photo, contact) and address book
4. Implement profile editing form with React Hook Form + Zod - fields for name, email, phone, avatar upload
5. Implement address book CRUD - list addresses, add new address form (React Hook Form + Zod), edit/delete actions
6. Verify profile loads correctly, editing updates profile data, address book operations work, changes persist

### Task 13.2 – Account Settings - Agent_Profile

**Objective:** Create account settings page with preferences and security settings.

**Output:** `app/[locale]/dashboard/settings/page.tsx` with notification preferences and security options.

**Guidance:** Based on common account settings patterns. Toggle switches for preferences. Password change form. **Depends on: Task 13.1 Output, Phase 2 Completion**

1. Create account settings API route: `app/api/settings/route.ts` - dummy endpoint for saving preferences
2. Create `app/[locale]/dashboard/settings/page.tsx` - Server Component with settings sections: notification preferences (email, push, SMS), language preference, privacy settings
3. Implement settings forms with toggle switches, dropdowns, and save functionality - use React Hook Form + Zod where appropriate
4. Add password change section with current password, new password, confirmation fields
5. Verify settings load correctly, changes save, password change works, language preference updates UI

---

## Phase 14: Backend API Integration

Replace all dummy API implementations with real backend API calls. This phase will be executed when backend APIs become available. Tasks are added dynamically as dummy APIs are implemented during development.

**Status:** NOT STARTED - 3 dummy APIs tracked so far

### Task 14.1 – Replace Featured Products API - Agent_Backend

**Source:** Created in Task 2.6 (Home/Landing Page)
**Dummy API:** `app/api/products/featured/route.ts`
**Data Structure:** FeaturedProduct interface (id, name, slug, brand, price, originalPrice, condition, size, images, ecoScore)
**Purpose:** Returns 4 featured products for home page display

**Objective:** Replace dummy featured products API with real backend integration.

### Task 14.2 – Replace Brands API - Agent_Backend

**Source:** Created in Task 2.6 (Home/Landing Page)
**Dummy API:** `app/api/brands/route.ts`
**Data Structure:** Brand interface (id, name, slug, logo, productCount)
**Purpose:** Returns 8 brands for home page carousel and brands listing page

**Objective:** Replace dummy brands API with real backend integration.

### Task 14.3 – Replace Partner Signup API - Agent_Backend

**Source:** Created in Task 4.1 (Partner Page)
**Dummy API:** `app/api/partner/route.ts`
**Data Structure:** PartnerSignupResponse (applicationId, status, estimatedResponseTime)
**Purpose:** Handles partner signup form submission with validation

**Objective:** Replace dummy partner signup API with real backend integration.

---

**Manager Agent Responsibilities:**

- After each page-level task completion, review Memory Log for dummy API implementations
- Add corresponding "Replace X API with real backend" task to this phase
- Track all dummy APIs that need to be replaced

---

## Appendix: Agent Summary

| Agent               | Phases | Task Count | Domain Focus                                                            |
| ------------------- | ------ | ---------- | ----------------------------------------------------------------------- |
| **Agent_Setup**     | 1      | 8          | Project foundation, configuration, infrastructure                       |
| **Agent_Layout**    | 2      | 6          | Layout components, Navbar, Footer, Home page                            |
| **Agent_About**     | 3      | 3          | About static content pages (Our Story, Sustainability, Quality Process) |
| **Agent_Support**   | 3      | 4          | Support static content pages (FAQs, Shipping, Returns, Contact)         |
| **Agent_Partner**   | 4      | 2          | Partner signup page, Impact page                                        |
| **Agent_Brands**    | 5      | 2          | Brands listing, Brand details pages                                     |
| **Agent_Auth**      | 6      | 3          | NextAuth, Auth modal, Protected routes, Session management              |
| **Agent_SharedUI**  | 7      | 3          | Shared UI components extraction (filters, tabs, cards, modals, forms)   |
| **Agent_Catalog**   | 8      | 4          | Product API/types/listing (combined), filtering, search, details        |
| **Agent_Drops**     | 9      | 2          | Drop-off wizard, Drop tracking                                          |
| **Agent_Dashboard** | 10     | 3          | Member dashboard, Rewards catalog, Vouchers management                  |
| **Agent_Cart**      | 11     | 3          | Cart, Wishlist, Checkout flow                                           |
| **Agent_Orders**    | 12     | 3          | Orders list, Order details, Cancel/Return                               |
| **Agent_Profile**   | 13     | 2          | Profile editing, Address book, Account settings                         |

**Total:** 14 Phases, 14 Agents, 50 Tasks (Phase 14 tasks added dynamically)

---

## Implementation Notes

- **Prototype is source of truth:** All UI must match prototype exactly. No agent should write UI not present in prototype.
- **RSC-first architecture:** Default to Server Components. Use Client Components only for interactivity (forms, modals, stateful UI).
- **Shared UI extraction (Phase 6):** Implementation agents report usability requirements to Manager Agent, who coordinates with Agent_SharedUI for extraction.
- **Dummy APIs:** All API routes return dummy data. Real API integration will happen progressively when backend APIs are available.
- **User orchestration:** You (the user) control implementation order. Manager Agent follows your direction on which phase/task to work on next.
- **Progressive enhancement:** Each phase builds on previous ones. Dependencies are clearly marked in task guidance.
- **Memory Log approval (ALL tasks):** Implementation Agents MUST AWAIT USER CONFIRMATION before proceeding with the memory log and reporting. This ensures quality and accuracy of project records.
