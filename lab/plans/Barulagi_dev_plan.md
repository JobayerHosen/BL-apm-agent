# BaruLagi Development Plan

## 1. Scope

- Landing & Home Experience
- Marketplace & Catalog
- Product Details
- Search
- Wishlist & Favourites
- Cart & Checkout
- Order History & Tracking
- Drop-off & Tracking
- Eco Coins & Rewards
- Brands & Partners
- Impact & Sustainability
- User Account & Profile
- Support & Help Center

## 2. Architecture Overview

- Next.js (App Router)
- Tailwind CSS + shadcn/ui for styling and components
- Fetch/Axios for HTTP requests
- TanStack Query for client side data fetching
- NextAuth for authentication
- React Hook Form + Zod for form handling
- TypeScript for type safety
- next-intl for internationalization (Indonesian/English)
- Zustand for client-side global state

## 3. Development Plan and Estimation

| Phase                        | Tasks                                                                                                                                                    | Hours | Weeks |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ----- |
| 1. Foundation & Auth         | • Project setup & config (16h)<br>• NextAuth implementation (12h)<br>• Routing (4h)<br>• Login/register pages (16h)<br>• HTTP client & state setup (12h) | 60h   | 1.5   |
| 2. Layout                    | • Layout & Home (4h)<br> • Navbar (6h)<br> • Avatar menu (4h) <br> • Footer (4h)<br> • Basic profile page (2h)                                           | 20h   | 0.5   |
| 3. Marketplace & Catalog     | • Product list (20h)<br>• Filters & sort (20h)<br>• Search functionality (8h)<br>• Category navigation (8h)<br>• Loading states (4h)                     | 60h   | 1.5   |
| 4. Product Details           | • Image gallery (8h)<br>• Product info (12h)<br>• Badges & metrics (4h)<br>• Reviews (10h)<br>• Related products (6h)                                    | 40h   | 1     |
| 5. Wishlist, Cart & Checkout | • Wishlist (8h)<br> • Cart implementation (18h)<br>• Cart operations (10h)<br>• Checkout flow (22h)<br>• Checkout Success (4h)                           | 60h   | 1.5   |
| 6. Order History & Tracking  | • Orders list (16h)<br>• Order details (16h)<br>• Cancel/return flows (8h)                                                                               | 40h   | 1     |
| 7. Drops                     | • Drop wizard - step1 (16h)<br>• Category - step1 (4h)<br>• Drop Method - step1 (8h)<br>• Drop Tracking (12h)                                            | 40h   | 1     |
| 8. Dashboard & Rewards       | • Member dashboard (12h)<br>• Transactions, Achievement, Activity (6h)<br>• Rewards (16h)<br>• Vouchers (6h)                                             | 40h   | 1     |
| 9. Brands, Partner & Impact  | • Brands page (8h)<br> • Brand profile (8h)<br> • Partner page (4h)<br> • Impact page (4h)                                                               | 24h   | 0.6   |
| 10. About                    | • Our Story page (3h) <br> • Sustainability page (3h) <br>• Quality Process page (2h)                                                                    | 8h    | 0.2   |
| 11. Support                  | • FAQs page (2h) <br>• Shipping page (2h) <br>• Returns page (2h) <br>• Contact page (2h)                                                                | 8h    | 0.2   |
| 12. Account & Profile        | • Profile settings (8h)<br>• Address book (4h)<br>• Edit Profile (4h) <br>• Responsive fixes (4h)                                                        | 20h   | 0.5   |

**Total Estimation:** 420 hours (10.5 weeks)

**Note:** Based on 40-hour work weeks. Prototype's code usage will accelerate development after Phase 1 depending on the quality of the prototype. Each task includes component structure, state management, styling, and API integration.
