# TASK 1.4 – ESLint & Prettier Configuration

**Task ID:** 1.4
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

**Completed in Tasks 1.1-1.3:**
- ✅ Next.js 16.1.1, React 19.2.3, TypeScript strict mode
- ✅ Tailwind CSS v4 configured with custom design system
- ✅ Design tokens extracted (colors, typography, spacing, radii)
- ✅ Global styles with light/dark mode (`src/app/globals.css`)
- ✅ shadcn/ui with 18 UI components installed
- ✅ Path aliases configured
- ✅ All dependencies installed

**Existing Configuration:**
```
barulagi-by-findit/
├── eslint.config.mjs        # EXISTS - basic Next.js ESLint config
├── .prettierrc               # DOES NOT EXIST - needs creation
├── .prettierignore           # DOES NOT EXIST - needs creation
└── package.json              # Has "lint": "eslint" script
```

---

## Objective

Configure ESLint with Next.js 16 recommended rules and custom project-specific rules. Set up Prettier formatter with consistent code style preferences.

---

## Expected Output

1. Updated `eslint.config.mjs` – Complete ESLint configuration with custom rules
2. `.prettierrc` – Prettier configuration with project formatting preferences
3. `.prettierignore` – Files/directories to exclude from Prettier
4. Updated `package.json` – Added format scripts
5. Verification that linting and formatting work correctly

---

## ESLint Configuration Requirements

### Recommended Next.js 16 Rules:
- `@eslint-react/dom` (React DOM rules)
- `@eslint-react/hooks` (React Hooks rules)
- `next/core-web-vitals` (Next.js performance rules)
- `typescript-eslint` (TypeScript rules)

### Custom Project Rules:
1. **Import Organization:** Enforce grouped imports (external, internal, components)
2. **No Console Logs in Production:** Warn about console.log/debug statements
3. **Unused Variables:** Strict checking for unused variables/imports
4. **Naming Conventions:** Consistent variable/function naming
5. **Tailwind CSS Class Sorting:** (Optional) Enable tailwindcss class sorting

### Rule Severity Levels:
- **Error:** Block commits (unused vars, React hooks violations, TypeScript errors)
- **Warning:** Notify but don't block (console.logs, missing dependencies)

---

## Prettier Configuration Requirements

### Formatting Preferences:
```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

### Files to Ignore (.prettierignore):
```
# Dependencies
node_modules/
.pnp/
.pnp.js

# Build outputs
.next/
out/
dist/
build/

# Cache
.turbo/
.vscode/
.idea/

# Generated files
*.min.js
*.min.css
package-lock.json
pnpm-lock.yaml
yarn.lock

# Logs
*.log
logs/

# Environment files
.env*
.env.local

# Config files that should remain consistent
eslint.config.mjs
tailwind.config.ts
tsconfig.json
next.config.ts
postcss.config.mjs
components.json
```

---

## Step-by-Step Instructions

### 1. Update ESLint Configuration

Update `eslint.config.mjs` with Next.js 16 configuration and custom rules:

```javascript
import { FlatCompat } from "@eslint/eslintrc";
import { dirname } from "path";
import { fileURLToPath } from "url";
import tseslint from "typescript-eslint";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Base Next.js config
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  // TypeScript rules
  ...tseslint.configs.recommended,

  // Custom project rules
  {
    rules: {
      // Import organization
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling"],
            "index",
            "object",
            "type",
          ],
          "newlines-between": "always",
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
        },
      ],

      // Console logs (warning in production)
      "no-console": process.env.NODE_ENV === "production" ? "error" : "warn",
      "no-debugger": process.env.NODE_ENV === "production" ? "error" : "warn",

      // Unused variables
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],

      // React hooks
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // Naming conventions
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "variable",
          format: ["camelCase", "UPPER_CASE", "PascalCase"],
          leadingUnderscore: "allow",
        },
        {
          selector: "function",
          format: ["camelCase", "PascalCase"],
        },
        {
          selector: "typeLike",
          format: ["PascalCase"],
        },
      ],

      // Prefer const assertions
      "@typescript-eslint/prefer-const-assertion": "error",
    },
  },

  // Ignore patterns
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "dist/**",
      "build/**",
      "*.min.js",
      "*.min.css",
    ],
  },
];

export default eslintConfig;
```

### 2. Install Additional ESLint Dependencies (if needed):

```bash
npm install -D @eslint/eslintrc typescript-eslint eslint-plugin-import eslint-plugin-react-hooks
```

### 3. Create Prettier Configuration

Create `.prettierrc`:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": false,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

### 4. Create Prettier Ignore File

Create `.prettierignore` (use the content from "Files to Ignore" section above).

### 5. Add Format Scripts to package.json

Update `package.json` scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint . --ext .ts,.tsx,.js,.jsx",
    "lint:fix": "eslint . --ext .ts,.tsx,.js,.jsx --fix",
    "format": "prettier --write \"**/*.{ts,tsx,js,jsx,json,css,md}\"",
    "format:check": "prettier --check \"**/*.{ts,tsx,js,jsx,json,css,md}\""
  }
}
```

### 6. Verify Configuration

Run the following commands to verify:

```bash
# Check ESLint works
npm run lint

# Check Prettier works
npm run format:check

# Format all files (to verify no errors)
npm run format
```

---

## Important Notes

- **Next.js 16 ESLint format:** Uses flat config format (not .eslintrc.js)
- **TypeScript ESLint:** Use `typescript-eslint` package for Next.js 16 compatibility
- **ESLint vs Prettier conflicts:** Prettier handles formatting, ESLint handles code quality
- **No Tailwind sorting plugin:** Use the VSCode extension or pre-commit hook instead
- **CI/CD ready:** Configurations should work in GitHub Actions or other CI systems

---

## Reference Documents

- Implementation Plan: `.apm/Implementation_Plan.md`
- Next.js ESLint Docs: https://nextjs.org/docs/app/building-your-application/configuring/eslint
- Prettier Docs: https://prettier.io/docs/en/configuration.html
- TypeScript ESLint: https://typescript-eslint.io/

---

## Completion Checklist

- [ ] `eslint.config.mjs` updated with Next.js 16 and custom rules
- [ ] `.prettierrc` created with project formatting preferences
- [ ] `.prettierignore` created with appropriate exclusions
- [ ] `package.json` scripts updated (lint, lint:fix, format, format:check)
- [ ] Additional ESLint dependencies installed (if needed)
- [ ] `npm run lint` executes without critical errors
- [ ] `npm run format` executes without errors
- [ ] Code style is consistent across the project

---

## Next Steps

After completing this task, report back to the Manager Agent with:
1. Confirmation of ESLint configuration with custom rules
2. Confirmation of Prettier configuration
3. Output of `npm run lint` (may have warnings, should not have errors)
4. Ready for Task 1.5 (API Route Structure & URL Configuration)
