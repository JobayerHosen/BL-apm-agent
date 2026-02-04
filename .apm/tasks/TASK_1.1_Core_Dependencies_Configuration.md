# TASK 1.1 – Core Dependencies & Configuration

**Task ID:** 1.1
**Phase:** 1 – Foundation & Configuration
**Agent:** Agent_Setup
**Assigned:** 2025-01-14
**Status:** Pending

---

## Project Context

**Project:** BaruLagi – Sustainable Fashion Marketplace
**Tech Stack:** Next.js 16, React 19, TypeScript (strict), Tailwind CSS v4, App Router, RSC-first architecture
**Workspace Root:** `c:\Users\jobay\swe\findit\barulagi-projects\barulagi\barulagi-by-findit\`

**Business Overview:** Circular economy fashion marketplace where users buy preloved items, earn Eco Coins through drop-offs, redeem rewards, and track environmental impact.

---

## Current State Analysis

**Already Installed:**

- Next.js 16.1.1
- React 19.2.3
- TypeScript 5 (strict mode enabled)
- Tailwind CSS v4
- ESLint with Next.js config

**Path Aliases (Current):**

- `@/*` → `./src/*` (already configured in tsconfig.json)

**Still Needed:**

- next-intl (i18n)
- TanStack Query (@tanstack/react-query)
- React Hook Form
- Zod
- Zustand
- NextAuth.js
- Prettier
- Additional path aliases for specific directories

---

## Objective

Install remaining core dependencies and complete Next.js 16 configuration with all required path aliases for the features-based file structure.

---

## Expected Output

1. Updated `package.json` with all dependencies installed
2. Updated `tsconfig.json` with complete path aliases
3. Updated `next.config.ts` with required plugins
4. Verification that `npm run dev` starts without errors

---

## Step-by-Step Instructions

### 1. Install Missing Dependencies

Install the following packages:

```bash
npm install next-intl @tanstack/react-query react-hook-form zod zustand next-auth@beta
npm install -D prettier
```

### 2. Update Path Aliases in tsconfig.json

Extend the existing `@/*` path alias to include specific directories. Update the `paths` section:

```json
"paths": {
  "@/*": ["./src/*"],
  "@/components/*": ["./src/components/*"],
  "@/lib/*": ["./src/lib/*"],
  "@/features/*": ["./src/features/*"],
  "@/config/*": ["./src/config/*"],
  "@/types/*": ["./src/types/*"],
  "@/hooks/*": ["./src/hooks/*"],
  "@/store/*": ["./src/store/*"]
}
```

### 3. Configure next.config.ts

Add next-intl plugin configuration. The file should include:

```typescript
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  /* config options here */
};

export default withNextIntl(nextConfig);
```

### 4. Verify Scripts in package.json

Ensure these scripts exist (they should already be present):

- `dev`: `next dev`
- `build`: `next build`
- `lint`: `eslint`

### 5. Verification

Run `npm run dev` and confirm:

- Next.js starts without errors
- No missing dependency warnings
- TypeScript compilation succeeds

---

## Important Notes

- **DO NOT** create any source files yet – this task is about dependencies and configuration only
- **Preserve** existing configurations (Tailwind v4, ESLint, strict TypeScript)
- **Workspace Root** is `barulagi-by-findit/` subdirectory
- All future development will happen under `src/` directory

---

## Reference Documents

- Implementation Plan: `.apm/Implementation_Plan.md`
- File Structure: `barulagi-by-findit/file-structure.md`
- Setup Practices: `docs/SETUP_GOOD_PRACTICES.md`
- Prototype: `lab/prototypes/BaruLagi/`

---

## Completion Checklist

- [ ] All dependencies installed successfully
- [ ] tsconfig.json has extended path aliases
- [ ] next.config.ts has next-intl plugin
- [ ] `npm run dev` starts without errors
- [ ] No TypeScript or build errors

---

## Next Steps

After completing this task, report back to the Manager Agent with:

1. Confirmation of successful installation
2. Any warnings or issues encountered
3. Ready for Task 1.2 (Tailwind CSS & Design System Setup)
