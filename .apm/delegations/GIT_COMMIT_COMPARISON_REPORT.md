# Git Commit Comparison Report

## 1. Commit Overview

Between commits `39642c7` and `adbfe41`, the project underwent **27 commits** representing a significant architectural evolution from a basic prototype to a production-ready Next.js 16 application with:

- Major migration to **next-intl internationalization** with locale-based routing
- Implementation of **backend API integrations** for products, brands, newsletter, and partner signup
- Addition of **Docker containerization** and CI/CD pipeline
- Introduction of **loading states and skeletons** using React Suspense
- Comprehensive **error handling utilities** for form validation
- **Tailwind CSS v4 migration** with design token system

Key commits include:
- `feat: Partner application form api integration`
- `feat: home page Featured products and Brands api integration`
- `feat: Newsletter api integration`
- `feat: Add skeleton for home page lists`
- `feat: Add error handling for forms`
- `refactor: Move translation fetch to section components`

## 2. Architectural Changes

### 2.1 Internationalization Architecture (Major Breaking Change)

The most significant architectural change is the migration from static routing to **next-intl locale-based routing**:

- **App directory restructure**: All routes moved from `src/app/` to `src/app/[locale]/`
- **New i18n infrastructure**: Added `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/i18n/config.ts`
- **Locale middleware**: Removed `middleware.ts` (20 lines deleted) - no longer needed with next-intl routing
- **Layout hierarchy**: New `src/app/[locale]/layout.tsx` for locale-scoped layouts

**Pattern to follow**: All new routes MUST be created under `src/app/[locale]/` directory structure.

### 2.2 Data Fetching Architecture

- **Server-side data fetching pattern established**: `src/features/home/services/home.server.ts` with `server-only` directive
- **Async component wrapper pattern**: Components now use Suspense with async data fetching in separate wrapper components
- Example: `FeaturedProductsSectionWithSuspense.tsx` wraps `FeaturedProductsSection` with data fetching

**Pattern to follow**: For features needing server data, create:
1. Service functions in `features/[feature]/services/*.server.ts`
2. Async wrapper component with Suspense boundary
3. Skeleton component for loading state

### 2.3 API URL Configuration Pattern

- Centralized API configuration in `src/config/api-urls.ts`
- **Dual API strategy**:
  - Internal Next.js API routes (`NEXT_API_URL`)
  - External backend API (`API_URL` from `NEXT_PUBLIC_API_URL` env var)
- Environment validation with console warnings

### 2.4 Component Organization Pattern

- **Feature-based separation**: UI components split from data fetching logic
- **Reusable card components**: `ProductCardFeature.tsx`, `BrandCardFeature.tsx` extracted as shared components
- **Translation prop drilling**: Sections now receive `translations` prop instead of fetching internally

## 3. New Reusable Assets

### 3.1 Utility Functions (`src/lib/utils.ts` - NEW FILE, 239 lines)

A comprehensive utility library for error handling:

- `cn()` - Tailwind class merging utility (clsx + tailwind-merge)
- `getMessage()` - Extract error messages from various API response formats (Django, FastAPI, NestJS, REST)
- `handleApiResponse()` - Type-safe API response handler
- `setBackendFieldErrors()` - Set React Hook Form field errors from backend responses
- `clearBackendFieldErrors()` - Clear form field errors

**Usage pattern**: Import these utilities for all form submissions requiring backend error handling.

### 3.2 Type Definitions (`src/types/` - NEW FILES)

- `api.ts` - `ApiResponse<T>`, `PaginatedResponse<T>` (Django REST Framework format)
- `brands.ts` - Brand, BrandCommitment, BrandImpact, BrandImage, BrandsResponse
- `product.ts` - Product, FeaturedProduct, FeaturedProductsResponse, Category, ProductImage
- `common.ts` - Common shared types
- `user.ts` - User-related types

**Pattern to follow**: All API responses should use `PaginatedResponse<T>` for list data. Types are organized by domain (product, brands, etc.).

### 3.3 Custom Hooks

- `src/hooks/use-switch-locale.ts` - Locale switching logic for next-intl routing
- Handles path reconstruction when switching languages

### 3.4 Reusable Feature Components

- `ProductCardFeature.tsx` - Standalone product card with sustainability badge, discount badge, favorite button
- `BrandCardFeature.tsx` - Brand display card with shop/explore buttons

### 3.5 Skeleton Components (Loading States)

- `FeaturedProductsSectionSkeleton.tsx`
- `BrandsSectionSkeleton.tsx`

**Pattern to follow**: Create skeleton components matching the layout of data components for Suspense fallbacks.

### 3.6 Suspense Wrapper Components

- `FeaturedProductsSectionWithSuspense.tsx`
- `BrandsSectionWithSuspense.tsx`

**Pattern to follow**:
```typescript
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

## 4. Configuration Changes

### 4.1 Next.js Configuration (`next.config.ts`)

- Added `next-intl/plugin` integration via `src/i18n/request.ts`
- Added `remotePatterns` for images to allow all HTTP/HTTPS sources

### 4.2 Tailwind CSS v4 Migration (`src/app/globals.css` - NEW FILE, 304 lines)

- **Complete migration to Tailwind CSS v4 syntax**
- Uses `@import 'tailwindcss'` and `@theme inline`
- Comprehensive design token system with CSS variables
- Dark mode support with `.dark` class
- Custom Sonner toast styling for all toast types (success, error, warning, info, loading)
- Custom animations: `fadeInUp` keyframe

### 4.3 Package Updates (`package.json`)

Key additions:
- `next-intl: ^4.7.0` - Internationalization
- `@tailwindcss/postcss: ^4` - Tailwind v4
- `tailwindcss: ^4` - Major version upgrade

### 4.4 Docker Configuration (NEW FILES)

- `Dockerfile` - Multi-stage Node.js 20 Alpine build
- `.dockerignore` - Optimized Docker build context
- `docker-compose.dev.yml` - Local development orchestration
- `entrypoint.sh` - Container startup script
- `.example.env` - Environment variable template

### 4.5 CI/CD Pipeline (NEW FILE)

- `.github/workflows/staging.yaml` - AWS ECR deployment pipeline for staging branch
- Builds Docker image and pushes to Amazon ECR
- Deploys to Kubernetes cluster in ap-southeast-1

### 4.6 Environment Configuration

- `NEXT_PUBLIC_API_URL` - Required for external API calls (products, partner, newsletter)
- Production validation with console warnings if missing

## 5. Manager Recommendations

### 5.1 Critical Updates to Implementation Plan

1. **Internationalization is mandatory**: All routes must use `[locale]` dynamic segment pattern
2. **API integration pattern**: External APIs use `NEXT_PUBLIC_API_URL`, internal APIs use relative paths
3. **Error handling standard**: Use utilities from `src/lib/utils.ts` for all form submissions

### 5.2 Patterns to Document for Future Tasks

1. **Server Component Data Fetching Pattern**:
   - Create `*.server.ts` service files with `server-only` directive
   - Use async wrapper components with Suspense
   - Pass translations as props from async wrapper

2. **TypeScript Type Organization**:
   - API types go in `src/types/[domain].ts`
   - Use `PaginatedResponse<T>` for all list endpoints
   - Import types from centralized location

3. **Form Error Handling Pattern**:
   - Use `getMessage()` for extracting error messages
   - Use `setBackendFieldErrors()` for field-specific errors
   - Use `clearBackendFieldErrors()` before new submissions

4. **Component Structure Pattern**:
   - Presentation components (receive props)
   - Async wrapper components (fetch data)
   - Skeleton components (loading states)

### 5.3 Breaking Changes to Note

1. **Middleware removed**: The `middleware.ts` file was deleted. All locale handling is now via next-intl routing.
2. **App directory structure**: All routes MUST be under `src/app/[locale]/`
3. **Translation fetch moved**: Translations now fetched in section components, not at page level

### 5.4 Environment Setup Requirements

- `.env.local` MUST include `NEXT_PUBLIC_API_URL` for external API features
- Docker development uses `docker-compose.dev.yml`
- Production builds require valid AWS credentials for ECR deployment

### 5.5 Suggested Documentation Updates

1. Add "Internationalization" section to project README explaining next-intl setup
2. Document the dual API strategy (internal vs external endpoints)
3. Add "Adding New Features" guide following the Suspense wrapper pattern
4. Document error handling utilities usage patterns
5. Add Docker development setup instructions
