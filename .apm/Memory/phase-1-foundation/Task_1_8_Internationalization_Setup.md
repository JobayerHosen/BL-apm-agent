# Task 1.8: Internationalization Setup

## Status

✅ **COMPLETED**

## Implementation Date

2026-01-14

## Overview

Configured next-intl v4 for Indonesian (primary) / English language support with **cookie-based locale detection** (non-URL-based routing).

## Technical Decisions

### Cookie-Based Locale Strategy

- **Approach**: Cookie-based locale detection using `NEXT_LOCALE` cookie
- **Rationale**: User explicitly requested "move out from url-based one" - no `[locale]` segment in URLs
- **Configuration**:
  - `localePrefix: 'never'` - No locale in URLs
  - `localeCookie: true` - Enable NEXT_LOCALE cookie
  - `localeDetection: false` - Disable automatic header detection, rely on cookie only
- **Cookie Reading**: Explicit fallback in `request.ts` using `cookies()` from `next/headers` to ensure cookie is read on every request

### Language Persistence (Dual Storage)

| Storage          | Key                | Purpose                                | Duration                    |
| ---------------- | ------------------ | -------------------------------------- | --------------------------- |
| **localStorage** | `preferred-locale` | Client-side persistence, sync on mount | Persistent                  |
| **Cookie**       | `NEXT_LOCALE`      | Server-side detection via middleware   | 1 year (`max-age=31536000`) |

### Language Change Mechanism

- **Trigger**: User clicks ID/EN button in LanguageSwitcher component
- **Action**: Full page reload (`window.location.reload()`) to apply new language
- **Why full reload?** Ensures middleware re-reads the cookie and re-renders with new locale messages

## Files Modified

### 1. next.config.ts

Fixed i18n path from `./src/locale/i18n/request.ts` to `./src/i18n/request.ts`

### 2. src/i18n/request.ts

Created request configuration with **explicit cookie reading fallback** (critical for non-URL-based routing):

```typescript
import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { i18nConfig } from "./config";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  // Fallback to reading NEXT_LOCALE cookie directly (for non-URL-based routing)
  if (!locale) {
    const cookieStore = await cookies();
    const localeCookie = cookieStore.get("NEXT_LOCALE");
    locale = localeCookie?.value;
  }

  if (!locale || !i18nConfig.locales.includes(locale as (typeof i18nConfig.locales)[number])) {
    locale = i18nConfig.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`./locales/${locale}.json`)).default,
  };
});
```

### 3. src/i18n/config.ts

Changed default locale to Indonesian:

```typescript
export const i18nConfig = {
  defaultLocale: "id", // Indonesian is primary language
  locales: ["id", "en"] as const,
} as const;
```

### 4. middleware.ts

Created middleware for **cookie-only locale detection** (no URL prefix, no auto-detection):

```typescript
import createMiddleware from "next-intl/middleware";
import { i18nConfig } from "./src/i18n/config";

export default createMiddleware({
  locales: i18nConfig.locales,
  defaultLocale: i18nConfig.defaultLocale,
  localePrefix: "never", // No locale in URLs
  localeCookie: true, // Enable NEXT_LOCALE cookie
  localeDetection: false, // Disable automatic detection
});
```

### 5. src/components/common/LanguageSwitcher.tsx

Created language switcher with **dual storage persistence** (localStorage + cookie):

```typescript
"use client";

import { useLocale } from "next-intl";
import { useEffect } from "react";

export function LanguageSwitcher() {
  const locale = useLocale();

  useEffect(() => {
    const savedLocale = localStorage.getItem("preferred-locale");
    if (savedLocale && savedLocale !== locale) {
      document.cookie = `NEXT_LOCALE=${savedLocale};path=/;max-age=31536000`;
      window.location.reload();
    }
  }, [locale]);

  const switchLanguage = (newLocale: string) => {
    localStorage.setItem("preferred-locale", newLocale);
    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000`;
    window.location.reload();
  };

  return (
    <div className="flex items-center gap-2">
      <button onClick={() => switchLanguage("id")} className={locale === "id" ? "active" : ""}>
        ID
      </button>
      <button onClick={() => switchLanguage("en")} className={locale === "en" ? "active" : ""}>
        EN
      </button>
    </div>
  );
}
```

### 6. src/app/(shop)/page.tsx

Added LanguageSwitcher to home page for testing

### 7. src/app/layout.tsx

Root layout with NextIntlClientProvider (no locale params - non-URL-based)

## Translation Files

### src/i18n/locales/id.json (Indonesian)

### src/i18n/locales/en.json (English)

Expanded with 200+ translation keys across namespaces:

- `common`: App name, title, description, actions
- `nav`: Navigation items
- `auth`: Login, register, OTP pages
- `products`: Product listings, details
- `cart`: Shopping cart, checkout flow
- `checkout`: Multi-step checkout
- `errors`: Form validation errors
- `forms`: Form labels and placeholders
- `footer`: Footer links and copyright
- `brands`: Brand pages
- `drops`: Limited drops feature
- `rewards`: Eco Coins rewards
- `impact`: Sustainability impact
- `profile`: User profile settings
- `support`: FAQ, shipping, returns, contact

## Cookie-Based Language Switcher Flow

```
User clicks ID/EN button
        ↓
switchLanguage() saves to localStorage ('preferred-locale')
        ↓
switchLanguage() sets NEXT_LOCALE cookie (path=/, max-age=31536000)
        ↓
window.location.reload() triggers full page reload
        ↓
┌─────────────────────────────────────────────────────────┐
│ Server-Side (on page reload)                            │
├─────────────────────────────────────────────────────────┤
│ 1. Middleware reads NEXT_LOCALE cookie                  │
│ 2. request.ts validates locale via cookies() fallback   │
│ 3. Messages loaded from ./locales/{locale}.json         │
│ 4. Page rendered with selected language                 │
└─────────────────────────────────────────────────────────┘
        ↓
User preference persists across sessions (1 year)
```

## URL Structure (Cookie-Based, No Locale Prefix)

All routes have clean URLs without locale segments. Language is determined solely by the `NEXT_LOCALE` cookie:

| Route          | URL              | Language Source               |
| -------------- | ---------------- | ----------------------------- |
| Home           | `/`              | Cookie → Indonesian (default) |
| Products       | `/products`      | Cookie → User's preference    |
| Cart           | `/cart`          | Cookie → User's preference    |
| Product Detail | `/products/[id]` | Cookie → User's preference    |
| etc.           | ...              | Cookie → User's preference    |

## Issues Resolved

| Issue                                      | Root Cause                                                                          | Fix                                                                                             |
| ------------------------------------------ | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| "translation not changing/ not refreshing" | `requestLocale` was undefined for non-URL-based routing, so locale always defaulted | Added explicit cookie reading in `request.ts` using `cookies()` from `next/headers` as fallback |
| Unused `useRouter` import                  | Changed from `router.refresh()` to `window.location.reload()`                       | Removed unused import                                                                           |
| Middleware not detecting locale correctly  | Initial config had `localeDetection` enabled (headers)                              | Set `localeDetection: false` to rely on cookie only                                             |
| `requestLocale` returns undefined          | No `[locale]` segment in URLs, so no URL-based locale                               | Added fallback to read `NEXT_LOCALE` cookie directly                                            |

## Build Status

✅ TypeScript: No errors
✅ ESLint: Passed
✅ Build: Successful (34 static pages generated)
✅ Dev Server: Running on http://localhost:3000

## Key Flags

None

## Next Steps

Phase 1 Foundation complete (Tasks 1.1-1.8).
Proceed to Phase 2: Authentication & User Management
