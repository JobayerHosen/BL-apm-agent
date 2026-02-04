# TASK 1.2 – Tailwind CSS & Design System Setup

**Task ID:** 1.2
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

**Completed in Task 1.1:**
- ✅ Next.js 16.1.1, React 19.2.3, TypeScript strict mode
- ✅ Tailwind CSS v4 installed
- ✅ Path aliases configured (@/components, @/lib, @/features, etc.)
- ✅ next-intl plugin configured
- ✅ All dependencies installed (TanStack Query, React Hook Form, Zod, Zustand, NextAuth)

**Project Structure:**
```
barulagi-by-findit/
├── src/
│   └── i18n/
│       └── request.ts       # Minimal i18n config (from Task 1.1)
├── app/                      # DOES NOT EXIST YET - will be created in Task 1.7
├── tailwind.config.ts        # EXISTS - need to verify
├── postcss.config.mjs        # EXISTS - for Tailwind
└── tsconfig.json             # UPDATED with path aliases
```

---

## Objective

Extract design tokens from the Vite prototype and configure Tailwind CSS v4 with a proper design system for the Next.js application.

---

## Expected Output

1. `src/config/design-tokens.ts` – Design tokens as named exports
2. Updated `tailwind.config.ts` – Tailwind v4 configuration with custom design tokens
3. `src/app/globals.css` – Global styles with Tailwind directives, CSS variables, and base styles
4. Verification that utility classes render correctly

---

## Prototype Design Token Reference

The prototype (`lab/prototypes/BaruLagi/src/index.css`) uses these design tokens:

### Light Mode Colors:
| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#3b9eff` | Primary brand color (blue) |
| `--secondary` | `#e6f4ff` | Secondary brand color (light blue) |
| `--accent` | `#bfff00` | Accent color (lime green) |
| `--background` | `#fff` | Page background |
| `--foreground` | `oklch(.145 0 0)` | Text color (nearly black) |
| `--muted` | `#ececf0` | Muted backgrounds |
| `--muted-foreground` | `#717182` | Muted text |
| `--border` | `#3b9eff33` | Border color (primary with opacity) |
| `--destructive` | `#d4183d` | Error/danger states |
| `--radius` | `0.625rem` | Border radius |

### Dark Mode Colors:
The prototype also includes a complete dark mode theme (class: `.dark`).

### Typography:
- Base font size: `16px`
- Font weights: normal (400), medium (500)
- Font families: Default Tailwind sans-serif

### Spacing:
- Default Tailwind spacing scale (0.25rem increments)

### Animation:
- `fadeInUp` keyframe animation defined in prototype

---

## Step-by-Step Instructions

### 1. Extract Design Tokens

Create `src/config/design-tokens.ts` with named exports:

```typescript
// Colors
export const colors = {
  primary: '#3b9eff',
  'primary-foreground': '#fff',
  secondary: '#e6f4ff',
  'secondary-foreground': '#030213',
  accent: '#bfff00',
  'accent-foreground': '#030213',
  background: '#fff',
  foreground: '#030213', // Convert oklch(.145 0 0) to hex
  muted: '#ececf0',
  'muted-foreground': '#717182',
  destructive: '#d4183d',
  'destructive-foreground': '#fff',
  border: '#3b9eff33',
  input: 'transparent',
  'input-background': '#f3f3f5',
  card: '#fff',
  'card-foreground': '#030213',
  popover: '#fff',
  'popover-foreground': '#030213',
  ring: '#3b9eff',
} as const;

// Dark mode colors
export const darkColors = {
  background: '#0a0a0a', // Approximate from oklch(.145 0 0)
  foreground: '#f5f5f5', // Approximate from oklch(.985 0 0)
  primary: '#f5f5f5',
  'primary-foreground': '#1a1a1a',
  // ... (convert all dark mode tokens)
} as const;

// Typography
export const typography = {
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '5xl': '3rem',
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
  },
} as const;

// Spacing (Tailwind default)
export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
} as const;

// Border Radius
export const radii = {
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.625rem', // Default from prototype
  xl: '1rem',
  '2xl': '1.5rem',
} as const;

// Animation keyframes
export const keyframes = {
  fadeInUp: {
    from: {
      opacity: '0',
      transform: 'translateY(20px)',
    },
    to: {
      opacity: '1',
      transform: 'translateY(0)',
    },
  },
} as const;
```

### 2. Configure Tailwind CSS v4

Update `tailwind.config.ts` to integrate with design tokens:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        fadeInUp: "fadeInUp 0.5s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
```

### 3. Create Global Styles

Create `src/app/globals.css` with Tailwind directives and CSS variables:

```css
@import "tailwindcss";

@layer theme {
  :root {
    --background: #fff;
    --foreground: 0 0% 3%; /* Convert to HSL for CSS variables */
    --card: #fff;
    --card-foreground: 0 0% 3%;
    --popover: #fff;
    --popover-foreground: 0 0% 3%;
    --primary: #3b9eff;
    --primary-foreground: #fff;
    --secondary: #e6f4ff;
    --secondary-foreground: 0 0% 1%;
    --muted: #ececf0;
    --muted-foreground: #717182;
    --accent: #bfff00;
    --accent-foreground: 0 0% 1%;
    --destructive: #d4183d;
    --destructive-foreground: #fff;
    --border: #3b9eff33;
    --input: transparent;
    --ring: #3b9eff;
    --radius: 0.625rem;
  }

  .dark {
    --background: 0 0% 5%;
    --foreground: 0 0% 98%;
    --primary: 0 0% 98%;
    --primary-foreground: 0 0% 8%;
    --secondary: 0 0% 15%;
    --secondary-foreground: 0 0% 98%;
    /* ... rest of dark mode colors */
  }
}

@layer base {
  * {
    @apply border-border;
  }

  html {
    font-size: 16px;
  }

  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
}

@layer utilities {
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
}
```

**Note:** The `src/app/` directory will be created in Task 1.7. For this task, create `src/app/globals.css` anyway (create the directory if needed).

### 4. Verify Configuration

1. Create a simple test component or update an existing page to use the design tokens
2. Run `npm run dev` and verify:
   - No Tailwind configuration errors
   - CSS variables are applied
   - Utility classes work as expected

---

## Important Notes

- **Tailwind v4 syntax:** Uses `@import "tailwindcss"` instead of `@tailwind` directives
- **CSS variable format:** HSL values work better for CSS variables than hex in dark mode
- **Directory creation:** You may need to create `src/config/` and `src/app/` directories
- **Visual fidelity:** Maintain the prototype's color scheme and spacing exactly

---

## Reference Documents

- Implementation Plan: `.apm/Implementation_Plan.md`
- Prototype CSS: `lab/prototypes/BaruLagi/src/index.css` (lines 6663-6740 contain design tokens)
- File Structure: `barulagi-by-findit/file-structure.md`
- Setup Practices: `docs/SETUP_GOOD_PRACTICES.md`

---

## Completion Checklist

- [ ] `src/config/design-tokens.ts` created with all design tokens
- [ ] `tailwind.config.ts` updated with custom theme
- [ ] `src/app/globals.css` created with Tailwind directives and CSS variables
- [ ] Dark mode colors included
- [ ] `npm run dev` runs without errors
- [ ] Utility classes render correctly in browser

---

## Next Steps

After completing this task, report back to the Manager Agent with:
1. Confirmation of design token extraction
2. Updated configuration files
3. Verification of Tailwind styling
4. Ready for Task 1.3 (shadcn/ui Initialization)
