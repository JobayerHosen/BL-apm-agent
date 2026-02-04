# TASK 1.5 – API Route Structure & URL Configuration

**Task ID:** 1.5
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

**Completed in Tasks 1.1-1.4:**
- ✅ Next.js 16.1.1, React 19.2.3, TypeScript strict mode
- ✅ Tailwind CSS v4 configured with custom design system
- ✅ shadcn/ui with 18 UI components installed
- ✅ ESLint & Prettier configured
- ✅ Path aliases configured

**Project Structure:**
```
barulagi-by-findit/
├── src/
│   ├── app/                    # EXISTS - has globals.css, minimal layout
│   ├── config/                  # EXISTS - has design-tokens.ts
│   ├── lib/                     # EXISTS - has utils.ts
│   └── components/              # EXISTS - has ui/ directory
└── app/api/                     # DOES NOT EXIST - needs creation
```

---

## Objective

Create API route structure for dummy data and set up central API URL configuration. This task establishes the API infrastructure that will be used throughout the application.

---

## Expected Output

1. `src/app/api/` directory structure with feature-based subdirectories
2. `src/config/api-urls.ts` – Central API URL configuration
3. `src/lib/fetch/types.ts` – Shared API response types
4. `src/lib/fetch/server.ts` – Server-side fetch utilities
5. `src/lib/fetch/client.ts` – Client-side fetch utilities
6. Initial dummy API routes for products and auth

---

## API Directory Structure

Create the following directory structure under `src/app/api/`:

```
src/app/api/
├── auth/
│   └── [...nextauth]/
│       └── route.ts           # NextAuth route (placeholder for now)
├── products/
│   ├── route.ts               # GET /api/products (list with filters)
│   └── [id]/
│       └── route.ts           # GET /api/products/:id (product details)
├── cart/
│   └── route.ts               # CRUD operations (placeholder)
├── orders/
│   └── route.ts               # GET /api/orders (placeholder)
├── drops/
│   └── route.ts               # GET /api/drops (placeholder)
├── rewards/
│   └── route.ts               # GET /api/rewards (placeholder)
├── brands/
│   ├── route.ts               # GET /api/brands (placeholder)
│   └── [id]/
│       └── route.ts           # GET /api/brands/:id (placeholder)
└── impact/
    └── route.ts               # GET /api/impact (placeholder)
```

---

## Step-by-Step Instructions

### 1. Create API Directory Structure

Create all the directories for API routes:

```bash
mkdir -p src/app/api/auth/\[...nextauth\]
mkdir -p src/app/api/products/\[id\]
mkdir -p src/app/api/cart
mkdir -p src/app/api/orders
mkdir -p src/app/api/drops
mkdir -p src/app/api/rewards
mkdir -p src/app/api/brands/\[id\]
mkdir -p src/app/api/impact
mkdir -p src/lib/fetch
```

### 2. Create Shared API Types

Create `src/lib/fetch/types.ts` with shared API response types:

```typescript
// Generic API response wrapper
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

// API error structure
export interface ApiError {
  message: string;
  code?: string;
  details?: unknown;
}

// Pagination parameters
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Paginated response
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}
```

### 3. Create API URL Configuration

Create `src/config/api-urls.ts` as single source of truth for API endpoints:

```typescript
// Base API URL (relative for same-origin requests)
export const API_BASE = '/api';

// API endpoints grouped by feature
export const API_URLS = {
  // Auth endpoints
  auth: {
    checkEmail: `${API_BASE}/auth/check-email`,
    sendOtp: `${API_BASE}/auth/send-otp`,
    verifyOtp: `${API_BASE}/auth/verify-otp`,
    register: `${API_BASE}/auth/register`,
    session: `${API_BASE}/auth/session`,
  },

  // Product endpoints
  products: {
    list: `${API_BASE}/products`,
    detail: (id: string) => `${API_BASE}/products/${id}`,
    search: `${API_BASE}/products/search`,
  },

  // Cart endpoints
  cart: {
    root: `${API_BASE}/cart`,
    items: `${API_BASE}/cart/items`,
    item: (id: string) => `${API_BASE}/cart/items/${id}`,
  },

  // Order endpoints
  orders: {
    list: `${API_BASE}/orders`,
    detail: (id: string) => `${API_BASE}/orders/${id}`,
    cancel: (id: string) => `${API_BASE}/orders/${id}/cancel`,
  },

  // Drop-off endpoints
  drops: {
    list: `${API_BASE}/drops`,
    detail: (id: string) => `${API_BASE}/drops/${id}`,
    estimate: `${API_BASE}/drops/estimate`,
    submit: `${API_BASE}/drops/submit`,
  },

  // Rewards endpoints
  rewards: {
    catalog: `${API_BASE}/rewards/catalog`,
    vouchers: `${API_BASE}/rewards/vouchers`,
    redeem: `${API_BASE}/rewards/redeem`,
    balance: `${API_BASE}/rewards/balance`,
  },

  // Brand endpoints
  brands: {
    list: `${API_BASE}/brands`,
    detail: (id: string) => `${API_BASE}/brands/${id}`,
  },

  // Impact endpoints
  impact: {
    metrics: `${API_BASE}/impact/metrics`,
    user: `${API_BASE}/impact/user`,
  },
} as const;

// TypeScript types for API URLs
export type ApiUrlKey = keyof typeof API_URLS;
```

### 4. Create Server-Side Fetch Utilities

Create `src/lib/fetch/server.ts` for server-side API calls:

```typescript
import { cookies } from 'next/headers';
import type { ApiResponse, ApiError } from './types';

/**
 * Server-side fetch with cookie authentication
 * Use in Server Components and Server Actions
 */
export async function serverFetch<T>(
  url: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const cookieStore = await cookies();

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        // Forward cookies for authenticated requests
        cookie: cookieStore.toString(),
        ...options?.headers,
      },
      // Server-side fetch should not cache by default
      cache: 'no-store',
    });

    if (!response.ok) {
      const error: ApiError = {
        message: response.statusText || 'An error occurred',
        code: response.status.toString(),
      };
      return { data: null as T, success: false, message: error.message };
    }

    const data = await response.json();
    return { data, success: true };
  } catch (error) {
    const apiError: ApiError = {
      message: error instanceof Error ? error.message : 'Unknown error',
    };
    return { data: null as T, success: false, message: apiError.message };
  }
}
```

### 5. Create Client-Side Fetch Utilities

Create `src/lib/fetch/client.ts` for client-side API calls:

```typescript
import type { ApiResponse, ApiError } from './types';

/**
 * Client-side fetch wrapper
 * Use in Client Components with TanStack Query
 */
export async function clientFetch<T>(
  url: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error: ApiError = {
        message: response.statusText || 'An error occurred',
        code: response.status.toString(),
      };
      return { data: null as T, success: false, message: error.message };
    }

    const data = await response.json();
    return { data, success: true };
  } catch (error) {
    const apiError: ApiError = {
      message: error instanceof Error ? error.message : 'Unknown error',
    };
    return { data: null as T, success: false, message: apiError.message };
  }
}
```

### 6. Create Dummy Product API Routes

Create `src/app/api/products/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import type { ApiResponse } from '@/lib/fetch/types';

// Dummy product data
const DUMMY_PRODUCTS = [
  {
    id: '1',
    name: 'Vintage Denim Jacket',
    price: 450000,
    condition: 'good',
    brand: 'Levi\'s',
    category: 'outerwear',
    ecoScore: 85,
    images: ['/products/jacket-1.jpg'],
    description: 'Classic denim jacket in excellent condition',
  },
  {
    id: '2',
    name: 'Cotton T-Shirt',
    price: 120000,
    condition: 'excellent',
    brand: 'Uniqlo',
    category: 'tops',
    ecoScore: 90,
    images: ['/products/tshirt-1.jpg'],
    description: 'Soft cotton t-shirt, barely worn',
  },
  // Add more products as needed
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const brand = searchParams.get('brand');
  const sort = searchParams.get('sort');

  let products = [...DUMMY_PRODUCTS];

  // Apply filters
  if (category) {
    products = products.filter(p => p.category === category);
  }
  if (brand) {
    products = products.filter(p => p.brand === brand);
  }

  // Apply sorting
  if (sort === 'price-asc') {
    products.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    products.sort((a, b) => b.price - a.price);
  }

  const response: ApiResponse<typeof products> = {
    data: products,
    success: true,
  };

  return NextResponse.json(response);
}
```

Create `src/app/api/products/[id]/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import type { ApiResponse } from '@/lib/fetch/types';

const DUMMY_PRODUCTS = {
  '1': {
    id: '1',
    name: 'Vintage Denim Jacket',
    price: 450000,
    condition: 'good',
    brand: 'Levi\'s',
    category: 'outerwear',
    ecoScore: 85,
    images: ['/products/jacket-1.jpg'],
    description: 'Classic denim jacket in excellent condition',
    size: 'M',
    material: '100% Cotton',
    measurements: { chest: 50, length: 65, sleeve: 55 },
  },
  // Add more products
};

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const product = DUMMY_PRODUCTS[params.id as keyof typeof DUMMY_PRODUCTS];

  if (!product) {
    return NextResponse.json(
      { data: null, success: false, message: 'Product not found' },
      { status: 404 }
    );
  }

  const response: ApiResponse<typeof product> = {
    data: product,
    success: true,
  };

  return NextResponse.json(response);
}
```

### 7. Create NextAuth Placeholder Route

Create `src/app/api/auth/[...nextauth]/route.ts`:

```typescript
// Placeholder for NextAuth configuration
// Will be implemented in Task 5.1 (Authentication System)

export { GET, POST } from 'next-auth/react';

// Temporary handler - NextAuth will be configured later
export async function GET() {
  return Response.json({ message: 'NextAuth not configured yet' });
}

export async function POST() {
  return Response.json({ message: 'NextAuth not configured yet' });
}
```

### 8. Create Placeholder Routes

Create simple placeholder routes for remaining endpoints:

```typescript
// src/app/api/cart/route.ts
// src/app/api/orders/route.ts
// src/app/api/drops/route.ts
// src/app/api/rewards/route.ts
// src/app/api/brands/route.ts
// src/app/api/brands/[id]/route.ts
// src/app/api/impact/route.ts

import { NextResponse } from 'next/server';
import type { ApiResponse } from '@/lib/fetch/types';

export async function GET() {
  const response: ApiResponse<[]> = {
    data: [],
    success: true,
    message: 'Endpoint not yet implemented',
  };

  return NextResponse.json(response);
}
```

### 9. Verification

Run `npm run dev` and verify:
1. Visit `http://localhost:3000/api/products` – should return dummy products
2. Visit `http://localhost:3000/api/products/1` – should return product details
3. No TypeScript errors in API files
4. All placeholder routes return empty arrays with success: true

---

## Important Notes

- **Dummy data only:** All API routes return dummy data for now. Real API integration happens progressively when backend APIs are available.
- **TypeScript types:** All API contracts use TypeScript types for type safety
- **REST conventions:** Follow RESTful conventions for API design
- **Error handling:** All routes return consistent ApiResponse format
- **NextAuth placeholder:** The [...nextauth] route is a placeholder; full implementation happens in Task 5.1

---

## Reference Documents

- Implementation Plan: `.apm/Implementation_Plan.md`
- File Structure: `barulagi-by-findit/file-structure.md`
- Next.js API Routes: https://nextjs.org/docs/app/building-your-application/routing/route-handlers

---

## Completion Checklist

- [ ] `src/app/api/` directory structure created with all subdirectories
- [ ] `src/config/api-urls.ts` created with all API endpoints defined
- [ ] `src/lib/fetch/types.ts` created with ApiResponse<T>, ApiError, PaginationParams
- [ ] `src/lib/fetch/server.ts` created with serverFetch utility
- [ ] `src/lib/fetch/client.ts` created with clientFetch utility
- [ ] Products API routes implemented with dummy data
- [ ] NextAuth placeholder route created
- [ ] All placeholder API routes created
- [ ] `npm run dev` runs without errors
- [ ] API endpoints are accessible via browser

---

## Next Steps

After completing this task, report back to the Manager Agent with:
1. Confirmation of API directory structure
2. Verification that API endpoints are accessible
3. Any TypeScript errors or issues
4. Ready for Task 1.6 (State Management Infrastructure)
