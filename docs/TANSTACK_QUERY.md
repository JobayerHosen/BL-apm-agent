Here’s a **single consolidated guide** for implementing both **paginated** and **infinite** queries using TanStack Query (v5) with clean separation of:

- Query Keys
- API Layer
- Query Options
- Component Usage
- Scalable Folder Structure

---

# TanStack Query Pagination Guide (v5)

## Recommended Feature Structure

```
features/
  users/
    users.keys.ts
    users.queries.ts
```

---

# 1️⃣ Query Keys

`users.keys.ts`

```ts
export const usersKeys = {
  all: ["users"] as const,

  // Paginated
  lists: () => [...usersKeys.all, "list"] as const,
  list: (params: { page: number; limit: number }) => [...usersKeys.lists(), params] as const,

  // Infinite
  infinite: () => [...usersKeys.all, "infinite"] as const,
  infiniteList: (filters?: { search?: string }) => [...usersKeys.infinite(), filters ?? {}] as const,
};
```

### Why this structure?

- Namespaced
- Strongly typed
- Easily invalidatable
- Scales with filters

Example invalidation:

```ts
queryClient.invalidateQueries({ queryKey: usersKeys.lists() });
```

---

# 2️⃣ API Layer

```ts
// `types/users.ts`
export interface User {
  id: string;
  name: string;
  email: string;
}
```

---

## A) Paginated Response

```ts
// `types/users.ts`
export interface UsersPaginatedResponse {
  data: User[];
  total: number;
  page: number;
  limit: number;
}
```

```ts
// lib/fetch/client.ts
export async function fetchUsers(params: { page: number; limit: number }): Promise<UsersPaginatedResponse> {
  const search = new URLSearchParams({
    page: String(params.page),
    limit: String(params.limit),
  });

  const res = await fetch(`/api/users?${search.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch users");

  return res.json();
}
```

---

## B) Infinite (Cursor-Based) Response

```ts
export interface UsersInfiniteResponse {
  data: User[];
  nextCursor?: string;
}
```

```ts
export async function fetchUsersInfinite(params: {
  cursor?: string;
  limit: number;
  search?: string;
}): Promise<UsersInfiniteResponse> {
  const searchParams = new URLSearchParams({
    limit: String(params.limit),
  });

  if (params.cursor) searchParams.set("cursor", params.cursor);
  if (params.search) searchParams.set("search", params.search);

  const res = await fetch(`/api/users?${searchParams.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch users");

  return res.json();
}
```

---

# 3️⃣ Query Options Factory

`users.queries.ts`

---

## A) Paginated Query

```ts
import { queryOptions, infiniteQueryOptions } from '@tanstack/react-query';
import { usersKeys } from './users.keys';
import { fetchUsers, fetchUsersInfinite } from './users.api';

export const usersQueries = {
  list: (params: { page: number; limit: number }) =>
    queryOptions({
      queryKey: usersKeys.list(params),
      queryFn: () => fetchUsers(params),

      placeholderData: (prev) => prev, // smooth page transition
      staleTime: 1000 * 30,
    }),
```

---

## B) Infinite Query

```ts
  infiniteList: (params: { limit: number; search?: string }) =>
    infiniteQueryOptions({
      queryKey: usersKeys.infiniteList({ search: params.search }),

      queryFn: ({ pageParam }) =>
        fetchUsersInfinite({
          cursor: pageParam,
          limit: params.limit,
          search: params.search,
        }),

      initialPageParam: undefined as string | undefined,

      getNextPageParam: (lastPage) => lastPage.nextCursor,

      staleTime: 1000 * 30,
    }),
};
```

---

# 4️⃣ Component Usage

---

## A) Paginated Example

```tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { usersQueries } from "@/features/users/users.queries";
import { useState } from "react";

export function UsersList() {
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isPending, isError } = useQuery(usersQueries.list({ page, limit }));

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error</p>;

  return (
    <div>
      <ul>
        {data?.data.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
        Prev
      </button>

      <button disabled={!!data && page * limit >= data.total} onClick={() => setPage((p) => p + 1)}>
        Next
      </button>
    </div>
  );
}
```

---

## Optional: Prefetch Next Page

```ts
import { useQueryClient } from "@tanstack/react-query";

const queryClient = useQueryClient();

useEffect(() => {
  if (data && page * limit < data.total) {
    queryClient.prefetchQuery(usersQueries.list({ page: page + 1, limit }));
  }
}, [data, page, limit, queryClient]);
```

---

## B) Infinite Example

```tsx
"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { usersQueries } from "@/features/users/users.queries";

export function UsersInfiniteList() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isPending } = useInfiniteQuery(
    usersQueries.infiniteList({ limit: 10 }),
  );

  if (isPending) return <p>Loading...</p>;

  return (
    <div>
      <ul>{data?.pages.flatMap((page) => page.data.map((user) => <li key={user.id}>{user.name}</li>))}</ul>

      <button disabled={!hasNextPage || isFetchingNextPage} onClick={() => fetchNextPage()}>
        {isFetchingNextPage ? "Loading more..." : hasNextPage ? "Load More" : "No More Users"}
      </button>
    </div>
  );
}
```

---

# Infinite Scroll (Auto Load)

```ts
const observerRef = useRef<HTMLDivElement | null>(null);

useEffect(() => {
  if (!observerRef.current || !hasNextPage) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      fetchNextPage();
    }
  });

  observer.observe(observerRef.current);
  return () => observer.disconnect();
}, [fetchNextPage, hasNextPage]);
```

```tsx
<div ref={observerRef} />
```

---

# When To Use What

| Scenario               | Use       |
| ---------------------- | --------- |
| Admin dashboard table  | Paginated |
| Public feed            | Infinite  |
| SEO-indexed pages      | Paginated |
| Mobile scroll-heavy UI | Infinite  |

---

# Architectural Benefits

- Keys centralized and consistent
- Query config reusable (SSR, prefetch, hydration)
- Clean separation of API and UI
- Easy invalidation
- Type-safe across entire flow

---

If you'd like, I can next compile:

- Cursor + offset hybrid pattern
- Filter + pagination reset handling
- Mutation update inside infinite cache
- SSR + hydration example for Next.js App Router
