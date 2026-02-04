# TASK 1.3 – shadcn/ui Initialization

**Task ID:** 1.3
**Phase:** 1 – Foundation & Configuration
**Agent:** Agent_Setup
**Assigned:** 2025-01-14
**Status:** Pending

---

## Project Context

**Project:** BaruLagi – Sustainable Fashion Marketplace
**Tech Stack:** Next.js 16, React 19, TypeScript (strict), Tailwind CSS v4, App Router, RSC-first architecture
**Workspace Root:** `c:\Users\jobay\swe\findit\barulagi-projects\barulagi\barulagi-by-findit\`

---

## Current State

**Completed in Tasks 1.1-1.2:**
- ✅ Next.js 16.1.1, React 19.2.3, TypeScript strict mode
- ✅ Tailwind CSS v4 configured with custom design system
- ✅ Design tokens extracted (colors, typography, spacing, radii)
- ✅ Global styles with light/dark mode (`src/app/globals.css`)
- ✅ Path aliases configured
- ✅ All dependencies installed

**Project Structure:**
```
barulagi-by-findit/
├── src/
│   ├── app/
│   │   └── globals.css        # Created in Task 1.2
│   ├── config/
│   │   └── design-tokens.ts    # Created in Task 1.2
│   └── locale/
│       └── i18n/
│           └── request.ts      # Created in Task 1.1
├── tailwind.config.ts          # Updated in Task 1.2
└── components.json             # DOES NOT EXIST - will be created
```

---

## Objective

Initialize shadcn/ui and add base UI components used across the application. shadcn/ui is a component library that provides accessible, customizable UI components built with Radix UI and Tailwind CSS.

---

## Expected Output

1. `components.json` – shadcn/ui configuration file
2. `src/components/ui/` – Directory with installed UI components
3. Updated `tailwind.config.ts` – Integration with shadcn/ui CSS variables
4. Updated `src/app/globals.css` – Additional CSS variables for shadcn/ui

---

## Components to Install

### Common UI Components:
- button
- card
- badge
- separator
- skeleton

### Form Components:
- input
- label
- form
- textarea
- select
- checkbox
- radio-group

### Feedback & Overlay Components:
- dialog
- sheet
- drawer
- toast (using sonner)
- alert
- tooltip

---

## Step-by-Step Instructions

### 1. Initialize shadcn/ui

Run the shadcn/ui init command:

```bash
npx shadcn@latest init
```

**Interactive Configuration:**
- **Style:** Default
- **Base color:** Slate (or match your primary color)
- **CSS variables:** Yes
- **Tailwind config:** tailwind.config.ts (already exists)
- **Components path:** src/components/ui
- **Utils path:** src/lib/utils.ts

The init command will:
1. Create `components.json` configuration file
2. Create `src/lib/utils.ts` with `cn()` utility function
3. Update `tailwind.config.ts` with shadcn/ui paths
4. Add CSS variables to `src/app/globals.css`

### 2. Install Common UI Components

After init completes, install each component individually:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add badge
npx shadcn@latest add separator
npx shadcn@latest add skeleton
```

### 3. Install Form Components

```bash
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add form
npx shadcn@latest add textarea
npx shadcn@latest add select
npx shadcn@latest add checkbox
npx shadcn@latest add radio-group
```

### 4. Install Feedback & Overlay Components

```bash
npx shadcn@latest add dialog
npx shadcn@latest add sheet
npx shadcn@latest add drawer
npx shadcn@latest add toast
npx shadcn@latest add alert
npx shadcn@latest add tooltip
```

**Note:** For toast, shadcn/ui will ask which provider to use. Select **sonner** (recommended).

### 5. Verify Installation

1. Check that `src/components/ui/` contains all installed components
2. Verify `components.json` exists with correct paths
3. Verify `src/lib/utils.ts` was created with `cn()` function
4. Run `npm run dev` and ensure no errors

### 6. Test Component Usage (Optional)

Create a simple test to verify components work:

```tsx
// In any page or component
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function TestPage() {
  return (
    <div className="p-4">
      <Button>Click me</Button>
      <Card className="mt-4 p-4">Card content</Card>
    </div>
  );
}
```

---

## Important Notes

- **Component locations:** All components go in `src/components/ui/`
- **Tailwind v4:** shadcn/ui should work with Tailwind v4, but verify CSS variables are compatible
- **Design tokens:** shadcn/ui uses CSS variables that should integrate with your existing design system
- **Incremental installation:** Install components one at a time to catch any errors early
- **No customization yet:** Don't customize components yet – use defaults initially, customize after Phase 2 (Layout) when usage patterns are clear

---

## Reference Documents

- Implementation Plan: `.apm/Implementation_Plan.md`
- Design Tokens: `src/config/design-tokens.ts`
- Tailwind Config: `tailwind.config.ts`
- shadcn/ui Documentation: https://ui.shadcn.com/

---

## Completion Checklist

- [ ] `components.json` created with correct paths
- [ ] `src/lib/utils.ts` created with `cn()` function
- [ ] All 18 UI components installed successfully
- [ ] `src/components/ui/` directory populated with components
- [ ] `tailwind.config.ts` includes shadcn/ui paths
- [ ] `src/app/globals.css` includes shadcn/ui CSS variables
- [ ] `npm run dev` runs without errors
- [ ] Components are importable from `@/components/ui/*`

---

## Next Steps

After completing this task, report back to the Manager Agent with:
1. Confirmation of shadcn/ui initialization
2. List of components installed
3. Any warnings or issues encountered
4. Ready for Task 1.4 (ESLint & Prettier Configuration)
