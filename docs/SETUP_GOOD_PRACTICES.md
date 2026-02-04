# Next.js Project Setup Good Practices

Lessons learned from APM setup agent experiences for Next.js applications. These practices help avoid common architectural and organizational pitfalls.

## RSC-First Architecture

### Server Components vs Client Components

**Default to Server Components** for:

- Page shells and layouts
- Data fetching and rendering
- Static content display
- Parent container components

**Use Client Components ONLY for:**

- Interactive elements (forms, modals, dropdowns)
- Filterable lists and tables with TanStack Query
- Charts and data visualization (must be client-side)
- Browser APIs (localStorage, window, etc.)
- Stateful UI with hooks

**Common mistake:** Using client components for everything. This defeats the purpose of RSC and increases bundle size.

### Data Fetching Strategy

| Scenario                    | Approach                            |
| --------------------------- | ----------------------------------- |
| Static data on page load    | Server Component direct fetch       |
| Filterable/searchable lists | Client Component + TanStack Query   |
| Real-time updates           | Client Component + TanStack Query   |
| Mutations (form submission) | Server Actions                      |
| Auth-required data          | Server Component with session check |

### Server Actions for auth critical Mutations

**Use Server Actions for:**

- Form submissions
- Data updates (POST, PUT, DELETE)
- Auth operations (login, logout)
- Permission-checked operations

**Benefits:**

- Automatic type safety
- No API route boilerplate
- Progressive enhancement
- Direct database access

## File Structure

### Features-Based Organization

```
src/
├── app/
│   ├── (auth)/           # Route group for auth pages
│   ├── (dashboard)/      # Route group for protected pages
│   │   ├── feature-a/
│   │   └── feature-b/
│   └── api/              # API routes
├── features/             # Feature modules
│   ├── {domain}/
│   │   ├── components/   # Feature-specific components
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # Server actions
│   │   ├── schemas/      # Zod validation schemas
│   │   └── types/        # TypeScript types
├── components/
│   ├── ui/               # Reusable UI components (shadcn/ui)
│   └── layout/           # Layout components (Header, Sidebar)
├── lib/
│   ├── auth/             # Auth utilities
│   └── fetch/            # HTTP client setup
├── config/               # Configuration files
└── types/                # Shared types
```

**Benefits:**

- Colocation: Feature code stays together
- Clear boundaries: What is shared vs feature-specific
- Easy to navigate: Predictable structure

## State Management

### Zustand for UI State Only

**Good for:**

- Modal open/close states
- Sidebar collapse/expand
- Filter panel toggles
- Temporary UI state

**NOT for:**

- Server data
- Auth state (use server-side session)
- Form state (use React Hook Form)

### TanStack Query for Client Data

**Use for:**

- Filterable lists and tables
- Data that needs refetching
- Cached API responses
- Optimistic updates

**NOT for:**

- Static data rendered once (use Server Component)
- Auth tokens (server-side only)

### No Auth State in Client

**Pattern:**

```typescript
// ❌ Don't do this
const authStore = useAuthStore();
const user = authStore.user;
const token = authStore.token;

// ✅ Do this instead
// Server-side session in cookies
// Middleware validates on protected routes
// Server Components fetch user data directly
```

**Why:** Security (tokens in HTTP-only cookies) and performance (no client-side hydration).

## Forms and Validation

### Schema-First Approach

1. **Define Zod schema first** - Single source of truth for validation
2. **Generate form from schema** - Use zodResolver with React Hook Form
3. **Custom error messages** - User-friendly, localized
4. **Server Action submission** - Type-safe, no API routes

```typescript
// 1. Schema first
const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Too short"),
});

// 2. Form from schema
const form = useForm({
  resolver: zodResolver(formSchema),
});

// 3. Server action submit
async function onSubmit(data) {
  await serverAction(data); // Type-safe!
}
```

## Type Safety

### Shared Types

**Pattern:**

```typescript
// types/api.ts - Shared API contract
export type ApiResponse<T> = {
  data: T;
  error?: string;
};

// Features can import and extend
import type { ApiResponse } from "@/types/api";
```

### API Type Safety

**Define types before APIs:**

```typescript
// 1. Define the contract
interface User {
  id: string;
  name: string;
  email: string;
}

// 2. API follows contract
app.api("/api/users", async () => {
  const users: User[] = await db.users.findAll();
  return users;
});
```

## Component Patterns

### Smaller Components Preferred

**Benefits:**

- Reusability across features
- Easier testing
- Better code splitting
- Clearer responsibility

### shadcn/ui Integration

**Best practices:**

- Add components as needed (`npx shadcn@latest add button`)
- Customize in `components/ui/`
- Use as base, build feature-specific on top
- Follow project design tokens

## API Organization

### Central URL Configuration

```typescript
// config/api-urls.ts - Single source of truth
export const API_URLS = {
  users: "/api/users",
  drops: "/api/drops",
  sorting: "/api/sorting",
  // Grouped by feature
} as const;
```

### Route Handler Structure

```
app/
└── api/
    ├── users/
    │   ├── route.ts          # GET, POST
    │   └── [id]/
    │       └── route.ts      # GET, PUT, DELETE
    └── auth/
        └── login/
            └── route.ts
```

## Common Pitfalls

| Pitfall                             | Solution                                     |
| ----------------------------------- | -------------------------------------------- |
| Using client components everywhere  | Default to Server Components                 |
| Storing auth state in client store  | Use server-side sessions only                |
| Passing fetched data to client      | Fetch directly in Server Component           |
| Using TanStack Query for everything | Only for filterable/interactive data         |
| Monolithic components               | Break into smaller reusable pieces           |
| Missing type safety                 | Enable strict TypeScript, define types first |
| Form validation without schema      | Use Zod schema-first approach                |

## Configuration Checklist

- [ ] Tailwind CSS configured with design tokens
- [ ] shadcn/ui initialized
- [ ] TanStack Query client set up
- [ ] Zustand store(s) for UI state only
- [ ] Server Actions configured
- [ ] API route structure defined
- [ ] Shared types directory created
- [ ] ESLint with Next.js rules
- [ ] Path aliases configured (@/components, @/lib, etc.)
