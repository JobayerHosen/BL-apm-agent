---
task_ref: "Task 3.6 - Contact"
agent_assignment: "Agent_Support"
memory_log_path: ".apm/Memory/Phase_03_Marketing_Pages/Task_3_6_Contact.md"
execution_type: "single-step"
dependency_context: true
ad_hoc_delegation: false
---

# APM Task Assignment: Support Pages (Contact)

## Task Reference

Implementation Plan: **Task 3.6 - Contact** assigned to **Agent_Support**

## Context from Dependencies

**Phase 2 Layout Components Completed:**

- Navbar ([`components/layout/Navbar.tsx`](barulagi-by-findit/src/components/layout/Navbar.tsx)) — navigation structure, auth-aware rendering
- Footer ([`components/layout/Footer.tsx`](barulagi-by-findit/src/components/layout/Footer.tsx)) — footer links and branding
- MobileNav ([`components/layout/MobileNav.tsx`](barulagi-by-findit/src/components/layout/MobileNav.tsx)) — mobile navigation with Sheet component

**Reusable Assets:**

- Framer Motion for viewport animations (use `framer-motion` import, NOT `motion/react`)
- Design tokens in `barulagi-by-findit/tailwind.config.ts`, `barulagi-by-findit/src/app/globals.css`
- Constants pattern established in [`features/support/constants.ts`](barulagi-by-findit/src/features/support/constants.ts)

**Reference Pattern for Form:** Follow [`src/features/partner/components/PartnerSignupForm.tsx`](barulagi-by-findit/src/features/partner/components/PartnerSignupForm.tsx) for React Hook Form + Zod implementation

**Reference Pattern for Page Structure:** Follow [`app/[locale]/support/returns/page.tsx`](barulagi-by-findit/src/app/[locale]/support/returns/page.tsx) for modular section components

**Agent_Support Handover Context:**

- Prefers exact prototype implementations
- Use Tailwind utility classes over inline styles
- All content must be translated to EN/ID
- Framer Motion import: `import { motion } from 'framer-motion'` (NOT `motion/react`)
- AlertCard component available with CVA variants (success/danger) from Task 3.5

## Objective

Migrate the Contact page from prototype to Next.js with functional contact form using React Hook Form + Zod validation, contact information section, and dummy API route for form submission.

## Detailed Instructions

**Complete all items in one response.**

**1. Analyze the prototype:**

- Read [`lab/prototypes/BaruLagi/src/components/ContactPage.tsx`](../lab/prototypes/BaruLagi/src/components/ContactPage.tsx)
- Extract all contact content: hero, contact info (address, email, phone, social), form fields
- Note form fields: name, email, subject, message

**2. Create dummy API route:**

- Create `app/api/contact/route.ts` (POST handler)
- Return dummy success response: `{ success: true, message: "Contact form submitted successfully" }`
- Add TypeScript types for request/response

**3. Create contact form component:**

- Read reference: [`src/features/partner/components/PartnerSignupForm.tsx`](barulagi-by-findit/src/features/partner/components/PartnerSignupForm.tsx) for React Hook Form + Zod pattern
- Create `features/support/components/ContactForm.tsx` as Client Component
- Use React Hook Form + Zod validation for fields: name, email, subject, message
- Use shadcn/ui form components (Form, FormControl, FormField, FormItem, FormLabel, FormMessage)
- Integrate with dummy API route on form submit
- Show success/error state after submission
- Use `clearBackendFieldErrors()` and `setBackendFieldErrors()` from `lib/utils.ts` for error handling

**4. Extract Contact section components:**

- Create `features/support/components/ContactHeroSection.tsx` — hero with badge, title, description
- Create `features/support/components/ContactInfoSection.tsx` — contact information (address, email, phone, social media)
- Create `features/support/components/ContactCTASection.tsx` — additional contact options (FAQ, Live Chat)

**5. Create main page component:**

- Create `app/[locale]/support/contact/page.tsx` as Server Component
- Use `getTranslations()` from `next-intl/server` for translations
- Compose section components (HeroSection, InfoSection, Form, CTASection)
- Use Next/Link for navigation
- Follow existing pattern from `/support/returns/page.tsx`

**6. Follow architectural standards:**

- Server Component for page, Client Component for form state
- Use `text-accent` for accent color (Tailwind theme)
- No hard-coded values, no style attributes
- Minimal page JSX — modular components only
- Use design tokens from Tailwind config
- **CRITICAL:** Use `import { motion } from 'framer-motion'` (NOT `motion/react`)
- Use canonical Tailwind classes: `bg-linear-to-*` (NOT `bg-gradient-to-*`)

**7. Translation approach:**

- Server: Use `getTranslations()` in page component
- Client: Use `useTranslations()` locally in form component (never pass as props)
- Store translatable content in locale files (`i18n/locales/en.json`, `id.json`)
- Add form labels, placeholders, validation messages, success/error messages to both locale files

**8. Form validation:**

- Zod schema: name (required, min 2 chars), email (required, email format), subject (required, min 3 chars), message (required, min 10 chars)
- Display field errors using shadcn FormMessage component
- Clear backend field errors before submission
- Set backend field errors if API returns error

## Expected Output

**Deliverables:**

- `app/api/contact/route.ts` — dummy API route for form submission
- `features/support/components/ContactHeroSection.tsx`
- `features/support/components/ContactInfoSection.tsx`
- `features/support/components/ContactForm.tsx` (Client Component with React Hook Form + Zod)
- `features/support/components/ContactCTASection.tsx`
- `app/[locale]/support/contact/page.tsx`
- `i18n/locales/en.json` — updated with contact translations
- `i18n/locales/id.json` — updated with contact translations

**Success criteria:**

- Page renders at `/support/contact` route (and `/en/support/contact`)
- Contact form displays with all 4 fields
- Form validation works correctly (client-side Zod)
- Form submission calls dummy API and shows success/error state
- Contact information section displays
- Visual fidelity matches prototype
- No missing translation
- Linting and TypeScript compilation passes
- Build passes

**File locations:**

- API route: `barulagi-by-findit/src/app/api/contact/route.ts`
- Feature directory: `barulagi-by-findit/src/features/support/`
- Page route: `barulagi-by-findit/src/app/[locale]/support/contact/`

## Memory Logging

Upon completion, you **MUST** log work in: `.apm/Memory/Phase_03_Marketing_Pages/Task_3_6_Contact.md`

Follow `.apm/guides/Memory_Log_Guide.md` instructions.

**Memory Log Approval Process (MANDATORY):**

1. Do not assume the task is done until user is satisfied with the results.
2. Prepare the Memory Log content following `.apm/guides/Memory_Log_Guide.md`
3. Present as a code block for user review
4. **AWAIT USER CONFIRMATION** before writing to file
5. After confirmation, write the Memory Log

## Reporting Protocol

**After user confirms Memory Log**, you **MUST** output a **Final Task Report** code block.

**Format:** Use the exact template from `.claude/commands/apm-3-initiate-implementation.md`

**Perspective:** Write from the User's perspective so they can copy-paste back to the Manager.

## Phase Completion Note

This is the **final task in Phase 3**. Upon successful completion, notify Manager Agent so Phase 3 summary can be added to Memory_Root.md.
