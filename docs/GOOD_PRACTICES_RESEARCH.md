# Next.js 16 Production Architecture, Data Fetching & Auth Guide

(RSC-first, feature-based, scalable, secure)

This guide is written as **rules** so an AI agent can refactor pages consistently
and avoid common architectural mistakes.

---

## 1. Core Architectural Rules (Hard Constraints)

### 1.1 Layered Responsibility Model

| Layer       | Purpose                               | Must NOT contain            |
| ----------- | ------------------------------------- | --------------------------- |
| app/        | Routing, layouts, composition         | Business logic, fetch logic |
| features/   | Domain logic, data access, actions    | Route concerns              |
| components/ | Shared UI primitives                  | Domain logic                |
| lib/        | Infra (auth, fetch, env, permissions) | UI, feature logic           |
| store/      | UI-only client state                  | Server data, auth           |
| middleware  | Auth gating, redirects                | Fetching business data      |

**Rule:**  
If logic is reusable across routes → it does **not** belong in `app/`.

---

## 2. RSC-First Rendering Rules

### 2.1 Server vs Client Components

**Default = Server Component**

Client Components are allowed **only** when:

- Browser APIs are required
- User interaction is required (forms, filters, modals)
- TanStack Query is required
- Charts / real-time updates are required

```tsx
// app/products/page.tsx (Server Component)
import { getProducts } from "@/features/products/services/products.server";

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductsView products={products} />;
}
```

```

```

```tsx
// features/products/components/ProductsView.tsx
// Server component (pure render)
```

```tsx
// features/products/components/ProductFilters.client.tsx
"use client";
```

---

## 3. Data Fetching Rules (Next.js 16)

### 3.1 Fetching Strategy Matrix

| Use case                 | Correct approach                  |
| ------------------------ | --------------------------------- |
| Static or SSR page data  | Server Component + fetch          |
| Auth-protected data      | Server Component + session check  |
| Filter/search/pagination | Client Component + TanStack Query |
| Mutations                | Server Actions                    |
| Realtime / polling       | Client + TanStack Query           |

---

## 4. API & Data Layer Organization

### 4.1 Feature-Level Services

Each feature **must** have:

```
features/{domain}/services/
├── *.server.ts    # server-only fetchers
├── *.api.ts       # client-safe fetch wrappers
├── *.actions.ts   # server actions
```

### 4.2 Server Fetchers

```ts
// features/products/services/products.server.ts
import "server-only";
import { serverFetch } from "@/lib/fetch/server";

export async function getProducts() {
  return serverFetch("/products", {
    next: { revalidate: 60 },
  });
}
```

### 4.3 Client Fetchers

```ts
// features/products/services/products.api.ts
import { clientFetch } from "@/lib/fetch/client";

export const fetchProducts = () => clientFetch("/products");
```

---

## 5. lib/fetch (Single Source of Truth)

### 5.1 Server Fetch

```ts
// lib/fetch/server.ts
import { cookies, headers } from "next/headers";

export async function serverFetch(path: string, options?: RequestInit & { next?: { revalidate?: number } }) {
  const token = cookies().get("next-auth.session-token")?.value;

  return fetch(`${process.env.API_URL}${path}`, {
    ...options,
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
      ...options?.headers,
    },
  }).then((r) => r.json());
}
```

### 5.2 Client Fetch

```ts
// lib/fetch/client.ts
export async function clientFetch(path: string, options?: RequestInit) {
  const res = await fetch(`/api/proxy${path}`, options);
  if (!res.ok) throw new Error("Request failed");
  return res.json();
}
```

---

## 6. Server Actions Rules

### 6.1 When to Use Server Actions

Server Actions are **required** for:

- Form submissions
- Auth operations
- Mutations (POST / PUT / DELETE)
- Permission-checked operations

```ts
// features/cart/services/cart.actions.ts
"use server";

import { requireUser } from "@/lib/auth/session";

export async function addToCart(productId: string) {
  const user = await requireUser();
  // mutate DB
}
```

---

## 7. NextAuth (JWT + Session) – Correct Setup

### 7.1 Auth Configuration

```ts
// lib/auth/auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authConfig = {
  session: { strategy: "jwt" },
  providers: [Credentials(/* ... */)],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.user = user;
      return token;
    },
    async session({ session, token }) {
      session.user = token.user;
      return session;
    },
  },
};
```

### 7.2 Session Access (Server Only)

```ts
// lib/auth/session.ts
import { getServerSession } from "next-auth";
import { authConfig } from "./auth";

export async function getSession() {
  return getServerSession(authConfig);
}

export async function requireUser() {
  const session = await getSession();
  if (!session?.user) throw new Error("Unauthorized");
  return session.user;
}
```

### 7.3 ABSOLUTE RULES (AI MUST FOLLOW)

- ❌ No auth state in Zustand
- ❌ No tokens in client JS
- ❌ No `useSession()` for data authorization
- ✅ Session checks happen on server
- ✅ Tokens stay in HTTP-only cookies

---

## 8. Middleware (Auth Gate Only)

```ts
// middleware.ts
import { getToken } from "next-auth/jwt";

export async function middleware(req) {
  const token = await getToken({ req });
  if (!token) return Response.redirect(new URL("/login", req.url));
}
```

---

## 9. State Management Rules

### 9.1 Zustand

Allowed:

- Modals
- Sidebar state
- Temporary UI state

Forbidden:

- Server data
- Auth data

### 9.2 TanStack Query

Allowed:

- Filters
- Pagination
- Realtime data
- Optimistic updates

Forbidden:

- Static SSR data
- Auth/session state

---

## 10. Forms & Validation

### Schema-First (MANDATORY)

```ts
// features/auth/schemas/login.schema.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
```

- Schema is single source of truth
- Server Actions validate again
- No mutation without schema

---

## 11. Component Rules

- Components must be **small**
- Pages compose components, never implement logic
- Shared UI → `components/`
- Feature UI → `features/{domain}/components`

---

## 11.1 next-intl Translation Rules (CRITICAL)

**Discovered in Task 4.2** - Next.js 16 + next-intl has strict Server/Client component boundaries for translations.

| Component Type | Translation Method | Location |
|----------------|-------------------|----------|
| **Server Component** | `getTranslations('namespace')` | `next-intl/server` |
| **Client Component** | `useTranslations('namespace')` | Local hook - **NOT from props** |

**CRITICAL RULE:** Translation functions from Server Components **CANNOT be passed as props** to Client Components. Client Components MUST use `useTranslations()` hook locally.

### Correct Pattern

```tsx
// app/(marketing)/impact/page.tsx (Server Component)
import { getTranslations } from 'next-intl/server';
import { ImpactHeroSection } from '@/features/impact/components/ImpactHeroSection';

export async function generateMetadata() {
  const t = await getTranslations('impact');
  return { title: t('meta.title'), description: t('meta.description') };
}

export default async function ImpactPage() {
  // Server Component composes Client Components
  // No translation props passed
  return <ImpactHeroSection />;
}
```

```tsx
// features/impact/components/ImpactHeroSection.tsx (Client Component)
'use client';

import { useTranslations } from 'next-intl';

export function ImpactHeroSection() {
  const t = useTranslations('impact'); // Hook called locally
  return <h1>{t('hero.title')}</h1>;
}
```

### ❌ WRONG Pattern - Will Cause Runtime Error

```tsx
// DON'T DO THIS - Passing translation functions as props
// Server Component
const t = await getTranslations('impact');
return <ImpactHeroSection translations={t} />; // ❌ BREAKS

// Client Component
export function ImpactHeroSection({ translations }) { // ❌ Function passed as prop
  return <h1>{translations('hero.title')}</h1>;
}
```

---

## 12. API Routes (Only When Necessary)

Use `app/api` only for:

- Webhooks
- External callbacks
- Third-party integrations

Never for internal mutations if Server Actions can be used.

---

## 13. AI Refactor Checklist

Before approving a page:

- [ ] Is the page a Server Component by default?
- [ ] Is data fetched outside `app/`?
- [ ] Are mutations server actions?
- [ ] Is auth checked server-side?
- [ ] No client auth state?
- [ ] Feature logic lives in `features/`?
- [ ] UI-only state in Zustand?
- [ ] TanStack Query used only when needed?
- [ ] **next-intl: Server uses getTranslations(), Client uses useTranslations() locally?**
- [ ] **next-intl: No translation functions passed as props to Client Components?**

---

## 14. Mental Model (TL;DR)

- **Server owns data**
- **Client owns interaction**
- **Features own logic**
- **App owns routing**
- **Auth never touches client state**

This is the standard used by high-quality Next.js codebases
(Vercel, Taxonomy, Dub.sh-style architecture).
