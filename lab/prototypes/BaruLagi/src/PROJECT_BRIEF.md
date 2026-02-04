# Baru Lagi by Findit - Project Development Brief

## Project Overview

**Project Name:** Baru Lagi by Findit  
**Type:** Circular Fashion E-commerce Platform  
**Market:** Indonesia's Sustainable Fashion Market  
**Status:** Active Development  
**Last Updated:** November 4, 2025

### Mission Statement
Baru Lagi by Findit is Indonesia's premier circular fashion e-commerce platform, championing sustainable fashion through three core pillars: **Resale**, **Repurpose**, and **Recycle**. We connect conscious consumers with local Indonesian fashion brands while promoting environmental sustainability and traditional Indonesian aesthetics.

---

## Brand Identity

### Brand Evolution
- **Current Brand:** "Baru Lagi by Findit"
- **Rebrand Date:** 2025
- **Brand Meaning:** "Baru Lagi" translates to "New Again" in Indonesian, perfectly encapsulating our circular fashion mission

### Visual Identity

#### Color Palette
```
Primary Blue:   #3B9EFF (Main brand color, trust & modernity)
Accent Lime:    #BFFF00 (Energy, sustainability, freshness)
Light Blue:     #E6F4FF (Backgrounds, subtle accents)
Black:          #000000 (Typography, contrast)
White:          #FFFFFF (Backgrounds, clean space)
```

#### Typography
- **Logo:** "Baru" (Bold weight) + "Lagi" (Thin weight) - displayed as one word
- **Headings:** System font stack with appropriate weight variations
- **Body:** Default system fonts for optimal readability
- **Emphasis:** Font weights controlled via inline styles to maintain design consistency

#### Design Philosophy
- **Clean & Minimal:** Nike-inspired layout with generous white space
- **Indonesian Heritage:** Batik patterns and local cultural elements
- **Bilingual:** Indonesian/English content throughout
- **Accessibility:** High contrast, clear hierarchy, readable typography

---

#### Key Libraries
```typescript
// UI Components
- shadcn/ui - Reusable component library
- lucide-react - Icon system
- sonner@2.0.3 - Toast notifications

// State Management
- React Context API - Global state (Cart, Wishlist)
- localStorage - Persistent data

// Forms & Validation
- react-hook-form@7.55.0 - Form handling
```

#### Routing
- Single Page Application (SPA) architecture
- Custom navigation system via `onNavigate` props
- Page state management in App.tsx

### Project Structure

```
/
├── App.tsx                          # Main application & routing
├── components/
│   ├── Header.tsx                   # Global navigation bar
│   ├── Footer.tsx                   # Site footer
│   ├── HomePage.tsx                 # Landing page
│   ├── WomenShopPage.tsx           # Women's category shop
│   ├── MenShopPage.tsx             # Men's category shop
│   ├── ShopPage.tsx                # Generic shop page
│   ├── ProductPage.tsx             # Product detail view
│   ├── CategoryPage.tsx            # Category browsing
│   ├── BrandsPage.tsx              # All brands listing
│   ├── BrandPage.tsx               # Individual brand page
│   ├── PartnerPage.tsx             # Partners overview
│   ├── PartnerStorePage.tsx        # Individual partner store
│   ├── SearchPage.tsx              # Search results
│   ├── FavouritesPage.tsx          # Wishlist
│   ├── CartDrawer.tsx              # Shopping cart
│   ├── CheckoutPage.tsx            # Checkout flow
│   ├── OrderConfirmationPage.tsx   # Order success
│   ├── ImpactPage.tsx              # Environmental impact
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── data.ts                     # Product & brand data
│   ├── cart-context.tsx            # Shopping cart state
│   └── wishlist-context.tsx        # Favorites state
└── styles/
    └── globals.css                 # Global styles & tokens
```

---

## Features & Functionality

### Core Features

#### 1. **Product Catalog**
- **18 Authentic Indonesian Products** across Women's and Men's categories
- Product conditions: New, Pre-loved, Repurposed
- Detailed product information: name, brand, price (Rupiah), sizes, colors
- High-quality product imagery
- Partner brand attribution

#### 2. **Shopping Experience**
- **Persistent Wishlist** - localStorage-based favorites
- **Shopping Cart** - Add/remove items, quantity management
- **Heart Icons** - Across all shop pages for quick favoriting
- **Product Filtering:**
  - By condition (New, Pre-loved, Repurposed)
  - By price range (4 tiers)
  - By color (all available colors)
  - By size (XS to XXL)
- **Sorting Options:**
  - Newest first
  - Price: Low to High
  - Price: High to Low

#### 3. **Partner System**
- **5 Partner Stores** with detailed profiles
- Partner avatars on product cards
- Individual partner store pages
- Partner brand association

#### 4. **Search Functionality**
- Full-text search across products
- Real-time results
- Search by name, brand, category

#### 5. **Environmental Impact Tracking**
- **500K+ kg Textile Waste Diverted** metric
- Impact visualization with icons
- Educational messaging

#### 6. **Checkout Flow**
- Multi-step checkout process
- Form validation
- Order confirmation page
- Email collection for receipts

### User Interface Components

#### Navigation
- **Header:** Logo, category links, search, cart, favorites
- **Footer:** Links, social media, company info
- **Breadcrumbs:** Context navigation (where applicable)

#### Product Cards (Nike-Style Design)
```
Layout:
- Square product image (1:1 aspect ratio)
- Hover-only wishlist heart button
- Brand name (red, bold)
- Partner avatar (small, top-right of info section)
- Product name (2-line clamp)
- Condition · Color (gray text)
- Price (bold)
- Original price (strikethrough, if discounted)
```

#### Shop Pages Layout
```
Desktop:
├── Left Sidebar (264px fixed)
│   ├── Filters header with "Clear All"
│   ├── Categories
│   ├── Condition checkboxes
│   ├── Price range checkboxes
│   ├── Color checkboxes with counts
│   └── Size checkboxes
└── Main Content (flexible)
    ├── Page title with product count
    ├── Sort dropdown
    ├── Active filter badges
    └── 3-column product grid
```

---

## Design System

### Layout Principles

#### Spacing Scale
- Container max-width: 1440px
- Section padding: 24px (mobile), 48px (desktop)
- Component gaps: 8px, 16px, 24px, 32px, 48px

#### Responsive Breakpoints
```css
sm: 640px   (Small tablets)
md: 768px   (Tablets)
lg: 1024px  (Desktop)
xl: 1280px  (Large desktop)
```

#### Grid Systems
- **Shop pages:** 1 column (mobile) → 2 columns (md) → 3 columns (lg)
- **Homepage features:** Flexible grid based on content
- **Partner stores:** Responsive masonry/grid

### Component Patterns

#### Buttons
```typescript
Primary: bg-[#3B9EFF] text-white hover:bg-[#2B8EEF]
Secondary: border outline style
Ghost: Transparent with hover
Icon: Circular, white background, shadow on hover
```

#### Cards
```typescript
Border: border-black/5
Hover: border-black/20 + shadow-lg
Background: white
Padding: 16px (p-4)
```

#### Badges
```typescript
Sale: bg-red-500 text-white
New: bg-green-600 text-white
Repurposed: bg-[#BFFF00] text-black + Leaf icon
```

### Animation Standards
```typescript
// Motion/React transitions
Duration: 0.3s (default)
Easing: ease-in-out
Hover scales: 1.05
Fade transitions: opacity + y-offset
```

---

## Content & Data Structure

### Product Data Model
```typescript
interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'Women' | 'Men';
  condition: 'new' | 'pre-loved' | 'repurposed';
  size: string[];
  color: string;
  colors?: string[];
  description: string;
  partnerId?: string;
  partnerName?: string;
  material?: string;
}
```

### Partner Data Model
```typescript
interface Partner {
  id: string;
  name: string;
  slug: string;
  avatar: string;
  bio: string;
  specialties: string[];
  productsCount: number;
  joinedDate: string;
}
```

### Brand Data Model
```typescript
interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  specialty: string;
  website?: string;
}
```

### Current Data Inventory
- **Products:** 18 (authentic Indonesian fashion items)
- **Partners:** 5 (local Indonesian brands)
- **Brands:** Multiple featured brands
- **Categories:** 2 main (Women, Men)
- **Conditions:** 3 (New, Pre-loved, Repurposed)

---

## User Flows

### Primary User Journeys

#### 1. Browse & Purchase Flow
```
Home → Shop (Women/Men) → Filter/Sort → Product Detail → Add to Cart → Checkout → Confirmation
```

#### 2. Search Flow
```
Any Page → Search Bar → Search Results → Product Detail → Add to Cart
```

#### 3. Wishlist Flow
```
Shop/Search → Heart Icon → Favourites Page → Product Detail → Add to Cart
```

#### 4. Partner Discovery Flow
```
Home/Shop → Partner Avatar → Partner Store → Browse Products → Product Detail
```

### Page Transitions
- All navigation through `onNavigate` function
- Smooth page transitions with Motion/React
- Scroll to top on page change
- Cart drawer slides in from right

---

## State Management

### Global State (React Context)

#### Cart Context
```typescript
- items: CartItem[]
- addToCart(product, quantity)
- removeFromCart(productId)
- updateQuantity(productId, quantity)
- clearCart()
- total: number
```

#### Wishlist Context
```typescript
- wishlist: Product[]
- toggleWishlist(product)
- isInWishlist(productId): boolean
- clearWishlist()
```

### Local Storage Keys
```
- 'baru-lagi-cart' - Shopping cart persistence
- 'baru-lagi-wishlist' - Favorites persistence
```

---

## Styling Guidelines

### Tailwind CSS Usage

#### Typography Classes (RESTRICTED)
```
❌ DO NOT USE unless explicitly requested:
- text-{size} (e.g., text-2xl, text-sm)
- font-{weight} (e.g., font-bold)
- leading-{height} (e.g., leading-none)

✅ USE INSTEAD:
- Inline styles: style={{ fontWeight: 600, fontSize: '1.5rem' }}
- Reason: Custom typography tokens in globals.css
```

#### Recommended Patterns
```css
/* Spacing */
gap-{n}, p-{n}, m-{n}, space-{x|y}-{n}

/* Layout */
flex, grid, items-center, justify-between

/* Colors */
bg-[#3B9EFF], text-white, border-black/10

/* Effects */
hover:shadow-lg, transition-all, rounded-lg

/* Responsive */
md:grid-cols-2, lg:grid-cols-3, hidden lg:block
```

### Custom CSS (globals.css)
- CSS custom properties for colors
- Typography tokens for each HTML element
- Global resets and base styles
- Tailwind v4.0 directives

---

## Indonesian Localization

### Terminology
```
English → Indonesian
---------------------------------
New Again → Baru Lagi
Resale → Jual Kembali
Repurpose → Ubah Fungsi
Recycle → Daur Ulang
Favorites → Favorit
Cart → Keranjang
Shop → Belanja
```

### Currency
- **Format:** Rp {amount}
- **Locale:** id-ID
- **Example:** Rp 250.000

### Content Strategy
- Bilingual product descriptions
- Indonesian brand names preserved
- Local cultural references (batik, traditional patterns)
- Sustainability messaging in both languages

---

## Performance Optimization

### Image Strategy
- Unsplash API for product imagery
- Lazy loading on scroll
- Aspect ratio containers to prevent layout shift
- ImageWithFallback component for error handling

### Code Splitting
- Component-based architecture enables natural code splitting
- Lazy load heavy components where applicable
- Optimize bundle size by tree-shaking unused code

### State Optimization
- localStorage for cart/wishlist persistence
- Minimal re-renders with React Context
- Efficient filtering and sorting algorithms

---

## Accessibility Standards

### WCAG Compliance
- High contrast ratios (4.5:1 minimum)
- Keyboard navigation support
- Screen reader compatible
- Focus indicators on interactive elements

### Semantic HTML
- Proper heading hierarchy (h1 → h6)
- Landmark elements (header, main, footer, nav)
- Button vs link usage
- Form labels and ARIA attributes

### Interactive Elements
- Touch target size: minimum 44x44px
- Hover and focus states
- Loading states and feedback
- Error messages and validation

---

## Future Roadmap

### Phase 1 (Current)
- ✅ Complete brand redesign
- ✅ Nike-style shop layout
- ✅ Full product catalog (18 items)
- ✅ Wishlist functionality
- ✅ Cart system
- ✅ Partner stores
- ✅ Environmental impact metrics

### Phase 2 (Planned)
- [ ] User authentication system
- [ ] Real backend integration (Supabase)
- [ ] Order history and tracking
- [ ] User reviews and ratings
- [ ] Advanced search filters
- [ ] Product recommendations

### Phase 3 (Future)
- [ ] Mobile app (React Native)
- [ ] Seller dashboard
- [ ] Inventory management
- [ ] Payment gateway integration
- [ ] Shipping calculator
- [ ] Multi-language support (beyond Indonesian/English)

### Phase 4 (Vision)
- [ ] AI-powered styling recommendations
- [ ] Virtual try-on (AR)
- [ ] Sustainability scoring per product
- [ ] Community features (forums, stories)
- [ ] Subscription boxes
- [ ] Circular fashion rewards program

---

## Development Standards

### Code Quality

#### File Naming
- Components: PascalCase (e.g., `ProductPage.tsx`)
- Utilities: camelCase (e.g., `cart-context.tsx`)
- Styles: kebab-case (e.g., `globals.css`)

#### Component Structure
```typescript
// Imports
import { ... } from '...';

// Types/Interfaces
interface ComponentProps { ... }

// Subcomponents (if any)
function SubComponent() { ... }

// Main Component
export function MainComponent() {
  // State
  // Effects
  // Handlers
  // Render
}
```

#### TypeScript Usage
- Strict mode enabled
- Explicit return types for functions
- Interface over type for objects
- Avoid `any` - use `unknown` or proper types

### Git Workflow (if applicable)
- Feature branches: `feature/description`
- Bug fixes: `fix/description`
- Design updates: `design/description`
- Conventional commits: `feat:`, `fix:`, `docs:`, `style:`

### Testing Strategy (future)
- Unit tests for utility functions
- Component tests for UI components
- Integration tests for user flows
- E2E tests for critical paths

---

## Dependencies

### Core Dependencies
```json
{
  "react": "^18.x",
  "typescript": "^5.x",
  "tailwindcss": "^4.0",
  "lucide-react": "latest",
  "motion": "latest",
  "sonner": "2.0.3",
  "react-hook-form": "7.55.0"
}
```

### UI Components (shadcn/ui)
- All components in `/components/ui/`
- Radix UI primitives as base
- Customized with Tailwind
- Full list in file structure

---

## Brand Assets

### Logo Usage
- Text-based logo: "BaruLagi" (Baru bold, Lagi thin)
- Always display as one word
- Maintain weight contrast
- Primary color: #3B9EFF or black depending on background

### Color Usage Guidelines
```
Primary Blue (#3B9EFF):
- Main CTAs
- Interactive elements
- Brand moments

Accent Lime (#BFFF00):
- Sustainability badges
- Energy moments
- Accent highlights

Light Blue (#E6F4FF):
- Background sections
- Subtle containers
- Hover states
```

### Image Guidelines
- High quality, minimum 1080px width
- Clean backgrounds preferred
- Authentic Indonesian fashion photography
- Consistent lighting and styling

---

## Contact & Resources

### Project Team
- **Development:** Figma Make AI
- **Brand:** Baru Lagi by Findit
- **Market:** Indonesia

### External Resources
- [Unsplash API](https://unsplash.com) - Product imagery
- [shadcn/ui](https://ui.shadcn.com) - Component library
- [Tailwind CSS](https://tailwindcss.com) - Styling framework
- [Lucide Icons](https://lucide.dev) - Icon system

---

## Version History

### Version 3.0 (November 4, 2025)
- Nike-style shop page redesign
- 3-column product grid
- Permanent left sidebar filters
- Minimal product cards
- Environmental impact updated to 500K+ kg

### Version 2.0 (October 2025)
- Complete rebrand to "Baru Lagi by Findit"
- New color scheme (Blue + Lime)
- Enhanced product cards with hover effects
- Partner system implementation
- Improved Indonesian aesthetics

### Version 1.0 (Earlier)
- Initial launch as "Ulangi 👀"
- Basic e-commerce functionality
- Product catalog
- Shopping cart

---

## Appendix

### Glossary
- **Circular Fashion:** A system where clothing is designed, produced, and used in ways that enable reuse and recycling
- **Resale:** Selling pre-owned clothing
- **Repurpose:** Transforming existing clothing into new items
- **Recycle:** Breaking down old clothing to create new materials
- **Batik:** Traditional Indonesian wax-resist dyeing technique
- **Rupiah (Rp):** Indonesian currency

### Indonesian Fashion Context
- Rich textile heritage (batik, ikat, songket)
- Growing sustainable fashion movement
- Local designer community
- Traditional craftsmanship meets modern design

---


