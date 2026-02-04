# Baru Lagi by Findit - Style Guide

**Version 1.0** | Last Updated: November 6, 2025

---

## Table of Contents

1. [Brand Identity](#brand-identity)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Components](#components)
6. [Design Patterns](#design-patterns)
7. [Imagery & Media](#imagery--media)
8. [Content Guidelines](#content-guidelines)
9. [Accessibility](#accessibility)
10. [Indonesian Cultural Elements](#indonesian-cultural-elements)

---

## Brand Identity

### Brand Essence

**Baru Lagi by Findit** is Indonesia's circular fashion e-commerce platform focused on three pillars:
- **Resale** - Pre-loved fashion from trusted brands
- **Repurpose** - Transformed and redesigned pieces
- **Recycle** - Sustainable fashion practices

### Brand Voice

- **Optimistic & Empowering** - We inspire action toward sustainable fashion
- **Authentic & Local** - Proudly Indonesian, celebrating local brands and culture
- **Modern & Clean** - Contemporary design with minimalist aesthetics
- **Bilingual** - Indonesian-first, with English support where appropriate

### Design Philosophy

Our design follows a **Nike-style clean minimalism** with distinct Indonesian touches:
- Clean white backgrounds
- Generous white space
- Subtle batik patterns as decorative elements
- Bold, confident typography
- Product-focused layouts
- Mobile-first responsive design

---

## Color System

### Primary Colors

#### Primary Blue
```
HEX: #3B9EFF
CSS Variable: --primary
Usage: Primary CTAs, links, focus states, brand elements
```

**Usage Guidelines:**
- Use for primary action buttons
- Navigation active states
- Important interactive elements
- Brand touchpoints throughout the interface
- Icon accents

#### Accent Lime
```
HEX: #BFFF00
CSS Variable: --accent
Usage: Badges, highlights, special features, sustainability indicators
```

**Usage Guidelines:**
- Use for special badges (e.g., "Gerakan Fashion Sirkular")
- Sustainability indicators and eco-impact metrics
- Flash sales and promotional elements
- Accent highlights that need attention
- **Never use for primary text** (poor contrast)

#### Light Blue
```
HEX: #E6F4FF
CSS Variable: --secondary
Usage: Backgrounds, subtle highlights, secondary elements
```

**Usage Guidelines:**
- Background sections and cards
- Hover states for subtle interactions
- Secondary buttons
- Information panels
- Filter and sidebar backgrounds

### Neutral Colors

#### White
```
HEX: #FFFFFF
CSS Variable: --background
Usage: Primary background, card backgrounds
```

#### Black
```
HEX: oklch(0.145 0 0)
CSS Variable: --foreground
Usage: Primary text, headings, icons
```

#### Muted Gray
```
HEX: #ececf0
CSS Variable: --muted
Usage: Disabled states, subtle borders
```

#### Muted Foreground
```
HEX: #717182
CSS Variable: --muted-foreground
Usage: Secondary text, captions, metadata
```

### Semantic Colors

#### Destructive (Red)
```
HEX: #d4183d
CSS Variable: --destructive
Usage: Error states, delete actions, warnings
```

#### Success (Derived from Primary Blue)
```
Use --primary for success states
```

### Color Usage Rules

1. **Never use Accent Lime (#BFFF00) for body text** - Contrast is insufficient
2. **Always use black/foreground for primary text**
3. **Use Primary Blue sparingly** - It's for actions, not decoration
4. **Respect color hierarchy** - Primary > Accent > Secondary
5. **Maintain WCAG AA contrast ratios** - Minimum 4.5:1 for normal text

### Dark Mode

Dark mode values are defined but currently not actively used in the platform. Focus on light mode for consistency.

---

## Typography

### Font System

The platform uses the **system font stack** for optimal performance and native feel across devices.

### Type Scale

Typography is controlled through CSS variables and should **NOT** be overridden with Tailwind classes unless specifically needed.

#### Headings

**H1 - Hero Headlines**
```css
font-size: var(--text-2xl) /* ~2rem */
font-weight: var(--font-weight-medium) /* 500 */
line-height: 1.5
```
Usage: Page titles, hero sections, main headlines

**H2 - Section Headers**
```css
font-size: var(--text-xl) /* ~1.5rem */
font-weight: var(--font-weight-medium) /* 500 */
line-height: 1.5
```
Usage: Section titles, category headers

**H3 - Subsection Headers**
```css
font-size: var(--text-lg) /* ~1.25rem */
font-weight: var(--font-weight-medium) /* 500 */
line-height: 1.5
```
Usage: Card titles, subsection headers

**H4 - Small Headers**
```css
font-size: var(--text-base) /* 1rem */
font-weight: var(--font-weight-medium) /* 500 */
line-height: 1.5
```
Usage: Small section headers, card subtitles

#### Body Text

**Paragraph**
```css
font-size: var(--text-base) /* 1rem */
font-weight: var(--font-weight-normal) /* 400 */
line-height: 1.5
```

**Label**
```css
font-size: var(--text-base)
font-weight: var(--font-weight-medium) /* 500 */
line-height: 1.5
```

### Custom Typography Styles

For special cases (hero sections, landing pages), use inline styles:

```tsx
// Hero headline example
<h1 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1.1 }}>
  FASHION BERKELANJUTAN
</h1>

// Subtitle example
<p style={{ fontWeight: 600 }} className="text-xl">
  Kualitas terbaik, harga terjangkau.
</p>
```

### Typography Rules

1. **Do NOT use Tailwind font size classes** (`text-2xl`, `text-lg`, etc.) unless custom styling is required
2. **Do NOT use Tailwind font weight classes** (`font-bold`, `font-semibold`) unless custom styling is required
3. **Use semantic HTML elements** (`<h1>`, `<h2>`, `<p>`, etc.)
4. **Respect the type hierarchy** - One H1 per page
5. **Use inline styles for exceptional cases** - Hero sections, landing pages

---

## Spacing & Layout

### Spacing Scale

Use Tailwind's default spacing scale:
- `px-4` / `py-4` - Standard padding (16px)
- `gap-4` - Standard gap (16px)
- `mb-3` - Small margin (12px)
- `mb-6` - Medium margin (24px)
- `py-12` - Section padding (48px)
- `py-20` - Large section padding (80px)

### Container System

**Standard Container**
```tsx
<div className="container mx-auto px-4">
  {/* Content */}
</div>
```

**Max Width Container**
```tsx
<div className="max-w-7xl mx-auto px-4">
  {/* Content */}
</div>
```

### Grid Systems

#### Product Grid (3-Column)
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Product cards */}
</div>
```

#### Two-Column Layout
```tsx
<div className="grid md:grid-cols-2 gap-12 items-center">
  {/* Content */}
</div>
```

#### Shop Page Layout (Sidebar + Grid)
```tsx
<div className="flex gap-8">
  {/* Sidebar - Fixed width */}
  <aside className="w-64 flex-shrink-0">
    {/* Filters */}
  </aside>
  
  {/* Main content - Flexible */}
  <main className="flex-1">
    {/* Product grid */}
  </main>
</div>
```

### Border Radius

```css
--radius: 0.625rem /* 10px - Default radius */
--radius-sm: calc(var(--radius) - 4px) /* 6px */
--radius-md: calc(var(--radius) - 2px) /* 8px */
--radius-lg: var(--radius) /* 10px */
--radius-xl: calc(var(--radius) + 4px) /* 14px */
```

**Usage:**
- Cards: `rounded-lg` (10px)
- Buttons: `rounded-md` (8px)
- Badges: `rounded-full`
- Images: No rounding or `rounded-sm` (6px)

---

## Components

### Button Component

The platform uses the ShadCN Button component from `/components/ui/button.tsx`.

#### Variants

**Default (Primary)**
```tsx
<Button>Shop Now</Button>
```
- Background: Primary Blue (#3B9EFF)
- Text: White
- Usage: Primary actions, CTAs

**Secondary**
```tsx
<Button variant="secondary">Learn More</Button>
```
- Background: Light Blue (#E6F4FF)
- Text: Black
- Usage: Secondary actions

**Outline**
```tsx
<Button variant="outline">View All</Button>
```
- Background: Transparent
- Border: Primary Blue
- Text: Primary Blue
- Usage: Tertiary actions, alternative CTAs

**Ghost**
```tsx
<Button variant="ghost">Cancel</Button>
```
- Background: Transparent
- Text: Black
- Usage: Low-priority actions

#### Sizes

- `size="sm"` - Small buttons (icons, compact spaces)
- `size="default"` - Standard buttons
- `size="lg"` - Large CTAs

#### Icon Buttons

```tsx
<Button className="p-2 rounded-full">
  <Heart className="h-4 w-4" />
</Button>
```

### Card Component

**Standard Card**
```tsx
<Card className="p-6">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

**Product Card**
```tsx
<div className="group cursor-pointer">
  {/* Image */}
  <div className="relative aspect-square overflow-hidden bg-gray-50 mb-3">
    <img src={image} alt={name} className="w-full h-full object-cover" />
    {/* Wishlist button - shows on hover */}
  </div>
  
  {/* Info */}
  <div className="space-y-1">
    <p className="text-sm text-red-600" style={{ fontWeight: 600 }}>
      {brand}
    </p>
    <h3 className="text-black">{name}</h3>
    <p className="text-black/70">Rp {price.toLocaleString()}</p>
  </div>
</div>
```

### Badge Component

**Primary Badge (Accent Lime)**
```tsx
<Badge className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 border-0">
  <Sparkles className="h-3 w-3 mr-1" />
  Gerakan Fashion Sirkular
</Badge>
```

**Condition Badges**
```tsx
{/* Pre-loved */}
<Badge className="bg-[#3B9EFF] text-white">Pre-loved</Badge>

{/* Repurposed */}
<Badge className="bg-[#BFFF00] text-black">Repurposed</Badge>

{/* New */}
<Badge className="bg-gray-900 text-white">New</Badge>
```

### Avatar Component

```tsx
<Avatar className="h-10 w-10">
  <AvatarImage src={partner.avatar} alt={partner.name} />
  <AvatarFallback className="bg-[#3B9EFF] text-white">
    {partner.name.charAt(0)}
  </AvatarFallback>
</Avatar>
```

**Usage:**
- Partner profile images
- User avatars
- Brand logos (circular)

### Input Component

```tsx
<Input 
  type="text" 
  placeholder="Search products..." 
  className="bg-input-background"
/>
```

**Guidelines:**
- Use `bg-input-background` for form inputs
- Always include accessible labels
- Use placeholders for helpful hints

### Checkbox & Label

```tsx
<div className="flex items-center gap-2">
  <Checkbox 
    id="color-black" 
    checked={filters.colors.includes('Black')}
    onCheckedChange={() => toggleFilter('colors', 'Black')}
  />
  <Label htmlFor="color-black" className="cursor-pointer">
    Black
  </Label>
</div>
```

### Icons

Use **Lucide React** icons throughout the platform:

```tsx
import { 
  Heart, 
  ShoppingBag, 
  Search, 
  User,
  Menu,
  ChevronDown,
  RefreshCcw,
  Scissors,
  Recycle
} from 'lucide-react';
```

**Icon Sizing:**
- Small: `h-4 w-4` (16px)
- Default: `h-5 w-5` (20px)
- Large: `h-6 w-6` (24px)
- Extra Large: `h-8 w-8` (32px)

**Icon Colors:**
- Primary actions: `text-[#3B9EFF]`
- Secondary: `text-black/60`
- Active/Filled: `fill-red-500 text-red-500` (wishlist hearts)

---

## Design Patterns

### Shop Page Layout

Following Nike-style clean design:

```tsx
<div className="min-h-screen bg-white">
  {/* Header with breadcrumbs */}
  <header className="border-b border-gray-200 py-4">
    {/* Breadcrumbs & title */}
  </header>
  
  <div className="container mx-auto px-4 py-8">
    <div className="flex gap-8">
      {/* Permanent Left Sidebar - 240px */}
      <aside className="w-60 flex-shrink-0">
        {/* Collapsible filter sections */}
      </aside>
      
      {/* Main Content - 3-column grid */}
      <main className="flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Product cards */}
        </div>
      </main>
    </div>
  </div>
</div>
```

**Key Elements:**
1. **Permanent sidebar** (not a drawer on desktop)
2. **3-column product grid** on desktop
3. **Collapsible filter sections** with ChevronUp/Down icons
4. **Minimal product cards** - No heavy borders or shadows
5. **Hover interactions** - Wishlist button appears on hover
6. **Clean typography** - Sans-serif, clear hierarchy

### Filter Pattern

```tsx
{/* Collapsible Section */}
<div className="border-b border-gray-200 pb-4 mb-4">
  <button 
    onClick={() => toggleSection('colors')}
    className="flex items-center justify-between w-full mb-3"
  >
    <span style={{ fontWeight: 600 }}>Color</span>
    {openSections.colors ? 
      <ChevronUp className="h-4 w-4" /> : 
      <ChevronDown className="h-4 w-4" />
    }
  </button>
  
  {openSections.colors && (
    <div className="space-y-2">
      {/* Checkbox options */}
    </div>
  )}
</div>
```

### Wishlist/Favourite Pattern

```tsx
const { isInWishlist, toggleWishlist } = useWishlist();

const handleWishlistClick = (e: React.MouseEvent) => {
  e.stopPropagation(); // Prevent card click
  toggleWishlist(product);
  toast.success(
    isInWishlist(product.id) ? 
    'Removed from favourites' : 
    'Added to favourites'
  );
};

// Button with conditional styling
<button onClick={handleWishlistClick}>
  <Heart className={`h-4 w-4 ${
    isInWishlist(product.id) ? 
    'fill-red-500 text-red-500' : 
    'text-black/60'
  }`} />
</button>
```

### Hover Interactions

```tsx
{/* Product card with group hover */}
<div className="group cursor-pointer">
  {/* Image container */}
  <div className="relative aspect-square">
    <img src={image} alt={name} />
    
    {/* Element shows on hover */}
    <button className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
      <Heart className="h-4 w-4" />
    </button>
  </div>
</div>
```

### Toast Notifications

Use Sonner for all toast notifications:

```tsx
import { toast } from 'sonner@2.0.3';

// Success
toast.success('Added to cart!');

// Success with description
toast.success('Successfully subscribed!', {
  description: 'You\'ll receive updates about sustainable fashion.'
});

// Error
toast.error('Something went wrong');
```

### Sustainability Metrics Display

```tsx
<div className="space-y-2">
  <div className="flex items-center gap-2">
    <Leaf className="h-4 w-4 text-[#3B9EFF]" />
    <span className="text-sm text-black/70">
      {waterSaved}L water saved
    </span>
  </div>
  <div className="flex items-center gap-2">
    <RefreshCcw className="h-4 w-4 text-[#3B9EFF]" />
    <span className="text-sm text-black/70">
      {co2Reduced}kg CO₂ reduced
    </span>
  </div>
</div>
```

---

## Imagery & Media

### Product Images

**Requirements:**
- **Aspect Ratio:** 1:1 (Square)
- **Background:** White or light neutral
- **Quality:** High resolution, clear product details
- **Format:** JPG or WebP for photographs

**Usage:**
```tsx
<div className="aspect-square overflow-hidden bg-gray-50">
  <img 
    src={product.image} 
    alt={product.name}
    className="w-full h-full object-cover"
  />
</div>
```

### Batik Pattern Overlay

Use as a subtle decorative element:

```tsx
<div className="absolute inset-0 opacity-[0.03] pointer-events-none">
  <div 
    className="w-full h-full"
    style={{
      backgroundImage: `url('batik-pattern.jpg')`,
      backgroundSize: '400px 400px',
      backgroundRepeat: 'repeat'
    }}
  />
</div>
```

**Guidelines:**
- Opacity: 0.03 (very subtle)
- Only use on hero sections or large background areas
- Never interfere with readability

### Partner Avatars

- **Size:** Minimum 200x200px
- **Format:** JPG or PNG
- **Aspect Ratio:** 1:1 (Square, displayed as circle)

### Brand Logos

- **Format:** SVG preferred, PNG acceptable
- **Background:** Transparent
- **Size:** Scalable, typically displayed at 40-80px width

### Image Loading

Use the `ImageWithFallback` component for all new images:

```tsx
import { ImageWithFallback } from './components/figma/ImageWithFallback';

<ImageWithFallback 
  src={imageUrl} 
  alt={description}
  className="w-full h-full object-cover"
/>
```

---

## Content Guidelines

### Language & Localization

**Primary Language:** Bahasa Indonesia
**Secondary Language:** English (where appropriate)

#### Bilingual Pattern

```tsx
{/* Indonesian primary, English secondary */}
<h2>WANITA</h2>
<p className="text-sm text-black/60">Women's Fashion</p>
```

### Indonesian Terminology

**Key Terms:**
- **Baru Lagi** - "New Again" (platform name)
- **Gerakan Fashion Sirkular** - Circular Fashion Movement
- **Pre-loved** - Used interchangeably with "Bekas Berkualitas"
- **Berkelanjutan** - Sustainable
- **Daur Ulang** - Recycling
- **Brand Lokal** - Local Brands

### Product Descriptions

**Format:**
```
[Product Name] - [Brand]
[Condition Badge]
[Indonesian Description]

Rp [Price formatted with toLocaleString()]
[Original Price if applicable]

Material: [Material in Indonesian]
Size: [Size options]
Color: [Color in Indonesian]
```

**Example:**
```
Kemeja Batik Slim Fit - Bateeq
Pre-loved

Kemeja batik premium dengan motif parang klasik. 
Kondisi sangat baik, cocok untuk acara formal.

Rp 450.000
Rp 1.200.000

Material: Katun Premium
Size: M, L
Color: Biru Tua
```

### Price Formatting

Always use Indonesian Rupiah (Rp) with thousand separators:

```tsx
{/* Correct */}
Rp {price.toLocaleString('id-ID')}
// Output: Rp 450.000

{/* For consistency, use dot separators */}
Rp 450.000 (not Rp 450,000)
```

### Sustainability Messaging

**Tone:** Positive, empowering, fact-based

**Examples:**
- "Setiap pembelian memperpanjang usia pakaian" (Every purchase extends clothing life)
- "500K+ kg Textile Waste Diverted" (Use data when available)
- "Authenticated & Quality Checked"
- "Berkontribusi untuk Indonesia yang lebih hijau"

### Call-to-Action Copy

**Indonesian-first:**
- "Belanja Sekarang" (Shop Now)
- "Tambah ke Keranjang" (Add to Cart)
- "Lihat Semua" (View All)
- "Jelajahi Koleksi" (Explore Collection)

---

## Accessibility

### Color Contrast

**WCAG AA Compliance (Minimum 4.5:1 for normal text):**

✅ **Safe Combinations:**
- Black (#000) on White (#FFF) - 21:1
- Primary Blue (#3B9EFF) on White - 4.7:1
- Black on Light Blue (#E6F4FF) - 18.2:1

❌ **Avoid:**
- Accent Lime (#BFFF00) on White - 1.4:1 (FAIL)
- Accent Lime for body text

### Focus States

All interactive elements must have visible focus states:

```tsx
// Buttons automatically have focus-visible:ring-2
<Button>Accessible Button</Button>

// Custom focus states
<button className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
  Custom Element
</button>
```

### Keyboard Navigation

- All interactive elements must be keyboard accessible
- Use semantic HTML (`<button>`, `<a>`, etc.)
- Ensure logical tab order
- Provide skip links where appropriate

### Screen Reader Support

```tsx
{/* Descriptive alt text */}
<img src={image} alt="Kemeja Batik Slim Fit dari Bateeq" />

{/* ARIA labels for icon buttons */}
<button aria-label="Add to favourites">
  <Heart className="h-4 w-4" />
</button>

{/* Visually hidden text */}
<span className="sr-only">Loading...</span>
```

### Semantic HTML

Use semantic HTML5 elements:

```tsx
<header>   {/* Site header */}
<nav>      {/* Navigation */}
<main>     {/* Main content */}
<section>  {/* Content sections */}
<article>  {/* Product cards, blog posts */}
<aside>    {/* Sidebars, filters */}
<footer>   {/* Site footer */}
```

---

## Indonesian Cultural Elements

### Batik Integration

Batik patterns are used as **subtle decorative elements**:

**Usage:**
- Hero section backgrounds (3% opacity)
- Section dividers
- Texture overlays

**Do NOT:**
- Use batik for primary navigation or UI elements
- Make batik patterns distracting
- Use cultural patterns inappropriately

### Local Brand Emphasis

**Featured Indonesian Brands:**
- Bateeq (Batik specialists)
- Erigo (Urban streetwear)
- Brodo (Leather goods)
- Sejauh Mata Memandang (Contemporary)
- And other authentic local brands

**How to showcase:**
- Use brand names prominently
- Include "Brand Lokal" badges
- Partner profiles highlight Indonesian heritage
- Product descriptions reference local craftsmanship

### Indonesian Color Psychology

**Blue (#3B9EFF):**
- Trust and reliability
- Aligned with sky and sea (common in Indonesian culture)

**Lime Green (#BFFF00):**
- Growth and renewal
- Freshness and vitality
- Environmental consciousness

**Red (used in brand names):**
- Energy and passion
- Common in Indonesian branding
- Used sparingly in UI for brand emphasis

---

## Quick Reference

### Component Checklist

When creating new components, ensure:

- [ ] Uses semantic HTML
- [ ] Follows color system (Primary Blue, Accent Lime, Light Blue)
- [ ] No Tailwind font size/weight classes (unless custom styling needed)
- [ ] Responsive design (mobile-first)
- [ ] Keyboard accessible
- [ ] ARIA labels for icon buttons
- [ ] Consistent spacing (px-4, py-4, gap-4, etc.)
- [ ] Uses ShadCN components where applicable
- [ ] Indonesian-first content (bilingual where helpful)
- [ ] Toast notifications for user feedback

### Common Patterns

**Product Card:**
```tsx
<div className="group cursor-pointer">
  <div className="relative aspect-square overflow-hidden bg-gray-50 mb-3">
    <img src={image} alt={name} className="w-full h-full object-cover" />
    <button className="absolute top-3 right-3 bg-white/95 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
      <Heart className="h-4 w-4" />
    </button>
  </div>
  <div className="space-y-1">
    <p className="text-sm text-red-600" style={{ fontWeight: 600 }}>{brand}</p>
    <h3>{name}</h3>
    <p className="text-black/70">Rp {price.toLocaleString()}</p>
  </div>
</div>
```

**Filter Section:**
```tsx
<div className="border-b border-gray-200 pb-4 mb-4">
  <button className="flex items-center justify-between w-full mb-3">
    <span style={{ fontWeight: 600 }}>Filter Name</span>
    <ChevronDown className="h-4 w-4" />
  </button>
  {/* Options */}
</div>
```

**Hero Section:**
```tsx
<section className="relative bg-white overflow-hidden">
  {/* Batik pattern background at 0.03 opacity */}
  <div className="container mx-auto px-4 py-12 md:py-20">
    <Badge className="mb-4 bg-[#BFFF00] text-black">
      <Sparkles className="h-3 w-3 mr-1" />
      Gerakan Fashion Sirkular
    </Badge>
    <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>
      HEADLINE
    </h1>
  </div>
</section>
```

---

## Version History

**v1.0** - November 6, 2025
- Initial style guide creation
- Documented color system (Primary Blue, Accent Lime, Light Blue)
- Typography guidelines with inline style recommendations
- Component patterns and Nike-style design system
- Indonesian cultural elements integration
- Accessibility guidelines

---

## Questions or Additions?

This style guide is a living document. When adding new components or patterns, update this guide to maintain consistency across the platform.

**Key Principle:** Keep it clean, keep it sustainable, keep it Indonesian. 🇮🇩
