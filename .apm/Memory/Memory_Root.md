# BaruLagi – APM Memory Root
**Memory Strategy:** Dynamic-MD
**Project Overview:** Sustainable fashion marketplace Next.js application (BaruLagi) - migrating from Vite prototype to production-ready Next.js 16 App Router app with RSC-first architecture.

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