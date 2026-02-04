---
task_ref: "Task 4.1 - Partner Page"
agent_assignment: "Agent_Partner"
memory_log_path: ".apm/Memory/Phase_04_Partner_Impact/Task_4.1_Partner_Page.md"
execution_type: "single-step"
dependency_context: false
ad_hoc_delegation: false
---

# APM Task Assignment: Partner Page

## Task Reference
Implementation Plan: **Task 4.1 - Partner Page** assigned to **Agent_Partner**

## Context from Dependencies

**Phase 2 Complete** - Layout components (Navbar, Footer, MobileNav) are available in `components/layout/`.

**next-intl Translation Rules (CRITICAL - from Task 4.2 Discovery):**

| Component Type       | Translation Method             | Location                        |
| -------------------- | ------------------------------ | ------------------------------- |
| **Server Component** | `getTranslations('namespace')` | `next-intl/server`              |
| **Client Component** | `useTranslations('namespace')` | Local hook - **NOT from props** |

**Key Rule:** Translation functions from Server Components **CANNOT be passed as props** to Client Components. Client Components MUST use `useTranslations()` hook locally.

## Objective

Migrate Partner signup page from prototype to Next.js 16 with partner benefits sections and functional signup form using React Hook Form + Zod validation.

## Detailed Instructions

Complete all items in one response:

1. **Analyze prototype** - Study `lab/prototypes/BaruLagi/src/components/PartnerPage.tsx` for content structure, partner benefits sections, signup form fields, and visual layout

2. **Create dummy API route** - Create `app/api/partner/route.ts`:
   - POST endpoint accepting partner signup data
   - Return dummy success response with proper TypeScript types
   - Track this dummy API for Phase 14 replacement

3. **Create translations** - Add `partner` namespace to both:
   - `i18n/locales/en.json`
   - `i18n/locales/id.json`
   - Include translations for: hero section, benefits, requirements, form fields, validation messages, success messages

4. **Create page structure** - Create `app/(marketing)/partner/page.tsx` as a **Server Component**:
   - Use `getTranslations('partner')` from `next-intl/server`
   - Break down page into modular section components in `features/partner/components/`
   - Sections should include: hero with CTA, benefits list, requirements, signup form

5. **Implement signup form** as **Client Component** (in `features/partner/components/`):
   - Use `useTranslations('partner')` hook locally (NOT from props)
   - Use React Hook Form + Zod validation
   - Fields typically include: business name, contact email, phone, business type, message
   - Submit to dummy API route created in step 2
   - Show success message on submission

6. **Apply architectural rules**:
   - Data fetching (if any) in `features/partner/services/*.server.ts` with `import "server-only"`
   - Server Component composes section components
   - Client Components use `useTranslations()` locally
   - Use design tokens from `config/design-tokens.ts`

7. **Verify implementation**:
   - Page renders correctly at `/partner`
   - All sections display with proper styling
   - Form validation works with proper error messages
   - Form submission shows success message
   - Responsive design matches prototype
   - Translations switch correctly between ID/EN

## Expected Output

**Deliverables:**
- `app/(marketing)/partner/page.tsx` - Partner page Server Component
- `features/partner/components/[SectionComponents].tsx` - Modular section components
- `features/partner/components/PartnerSignupForm.tsx` - Client Component signup form
- `app/api/partner/route.ts` - Dummy API for partner signup
- Updated `i18n/locales/en.json` and `i18n/locales/id.json` with `partner` namespace

**Success criteria:**
- Page visually matches prototype PartnerPage
- Form validates all fields with Zod schema
- Form submission calls API and shows success message
- All translations work correctly in both languages
- No hydration or translation function passing errors
- TypeScript compilation passes

**File locations:**
- Page: `src/app/(marketing)/partner/page.tsx`
- Components: `src/features/partner/components/`
- API: `src/app/api/partner/route.ts`
- Translations: `src/i18n/locales/*.json`

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_04_Partner_Impact/Task_4.1_Partner_Page.md`

Follow `.apm/guides/Memory_Log_Guide.md` instructions.

**Memory Log Approval Process (MANDATORY):**
1. Prepare the Memory Log content following `.apm/guides/Memory_Log_Guide.md`
2. Present as a code block for user review
3. **AWAIT USER CONFIRMATION** before writing to file
4. After confirmation, write the Memory Log

## Reporting Protocol

**After user confirms Memory Log**, you **MUST** output a **Final Task Report** code block.
- **Format:** Use the exact template provided in `.claude/commands/apm-3-initiate-implementation.md`
- **Perspective:** Write it from the User's perspective so they can copy-paste it back to the Manager
