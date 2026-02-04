import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Heart, ChevronDown, ChevronUp, X, Search, ChevronRight } from 'lucide-react';
import { products, partners } from '../lib/data';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { useWishlist } from '../lib/wishlist-context';
import { toast } from 'sonner@2.0.3';

interface WomenShopPageProps {
  onNavigate: (page: string, params?: any) => void;
}

interface Filters {
  colors: string[];
  sizes: string[];
  priceRanges: string[];
  conditions: string[];
  subcategories: string[];
}

// Product Card Component
function ProductCard({ product, onNavigate }: { product: any; onNavigate: (page: string, params?: any) => void }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const partner = partners.find(p => p.id === product.partnerId);
  
  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
    toast.success(isInWishlist(product.id) ? 'Removed from favourites' : 'Added to favourites');
  };

  const isWishlisted = isInWishlist(product.id);

  return (
    <div 
      className="group cursor-pointer"
      onClick={() => onNavigate('product', { id: product.id })}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 mb-3 rounded-lg">
        <img 
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        
        {/* Wishlist Button - Shows on hover */}
        <button 
          className="absolute top-3 right-3 bg-white/95 p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm hover:shadow-md hover:scale-110 hover:bg-white"
          onClick={handleWishlistClick}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-black/60'}`} />
        </button>
        
        {/* Quick View Badge */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-center">
            <span className="text-xs" style={{ fontWeight: 600 }}>Quick View</span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-1 group-hover:translate-y-[-2px] transition-transform duration-300">
        {/* Brand */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-[#3B9EFF] group-hover:text-[#2a8ae6] transition-colors" style={{ fontWeight: 600 }}>
            {product.brand}
          </p>
        </div>
        
        {/* Product Name */}
        <h3 className="text-black line-clamp-2 group-hover:text-[#3B9EFF] transition-colors" style={{ fontWeight: 600 }}>
          {product.name}
        </h3>
        
        {/* Category/Color Info */}
        <p className="text-sm text-black/60">
          {product.condition === 'new' ? 'New' : product.condition === 'pre-loved' ? 'Pre-loved' : 'Repurposed'} · {product.color}
        </p>
        
        {/* Price */}
        <div className="pt-1">
          <p className="text-black" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
            Rp {product.price.toLocaleString('id-ID')}
          </p>
          {product.originalPrice && (
            <p className="text-sm text-black/40 line-through">
              Rp {product.originalPrice.toLocaleString('id-ID')}
            </p>
          )}
        </div>
        
        {/* Sustainability Badge */}
        {product.sustainabilityScore >= 90 && (
          <div className="pt-1">
            <span className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-green-50 text-green-700 rounded-full">
              <span>🌿</span>
              <span style={{ fontWeight: 600 }}>Eco Champion</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// Filter Section Component
function FilterSection({ 
  title, 
  children, 
  defaultOpen = true 
}: { 
  title: string; 
  children: React.ReactNode; 
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="border-b border-black/10 pb-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full mb-4"
      >
        <h3 style={{ fontWeight: 600 }}>{title}</h3>
        {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      {isOpen && <div className="space-y-3">{children}</div>}
    </div>
  );
}

export function WomenShopPage({ onNavigate }: WomenShopPageProps) {
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Filters>({
    colors: [],
    sizes: [],
    priceRanges: [],
    conditions: [],
    subcategories: []
  });

  const womenProducts = products.filter(p => p.category === 'Women');

  // Filter options
  const availableColors = [...new Set(womenProducts.flatMap(p => p.colors || []))];
  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const subcategoryGroups = [
    {
      name: 'Clothing',
      items: [
        { label: 'Tops', value: 'tops' },
        { label: 'Bottoms', value: 'bottoms' },
        { label: 'Dresses', value: 'dresses' },
        { label: 'Outerwear', value: 'outerwear' },
        { label: 'Activewear', value: 'activewear' },
      ]
    },
    {
      name: 'Muslim Fashion',
      items: [
        { label: 'Hijab', value: 'hijab' },
        { label: 'Tunic', value: 'tunic' },
        { label: 'Gamis', value: 'gamis' },
        { label: 'Abaya', value: 'abaya' },
      ]
    },
    {
      name: 'Accessories',
      items: [
        { label: 'Bags', value: 'bags' },
        { label: 'Shoes', value: 'shoes' },
        { label: 'Jewelry', value: 'jewelry' },
      ]
    }
  ];
  const priceRanges = [
    { label: 'Under Rp 100.000', value: '0-100000' },
    { label: 'Rp 100.000 - 250.000', value: '100000-250000' },
    { label: 'Rp 250.000 - 500.000', value: '250000-500000' },
    { label: 'Over Rp 500.000', value: '500000-999999999' },
  ];
  const conditions = [
    { label: 'New', value: 'new' },
    { label: 'Pre-loved', value: 'pre-loved' },
    { label: 'Repurposed', value: 'repurposed' },
  ];

  // Color counts
  const colorCounts = availableColors.reduce((acc, color) => {
    acc[color] = womenProducts.filter(p => p.colors?.includes(color)).length;
    return acc;
  }, {} as Record<string, number>);

  // Apply filters and search
  const filteredProducts = womenProducts.filter(product => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.color.toLowerCase().includes(query) ||
        product.material.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }
    
    if (filters.colors.length > 0 && !product.colors?.some(c => filters.colors.includes(c))) {
      return false;
    }
    if (filters.sizes.length > 0 && !product.size.some(s => filters.sizes.includes(s))) {
      return false;
    }
    if (filters.conditions.length > 0 && !filters.conditions.includes(product.condition)) {
      return false;
    }
    if (filters.subcategories.length > 0 && product.subcategory && !filters.subcategories.includes(product.subcategory)) {
      return false;
    }
    if (filters.priceRanges.length > 0) {
      const inRange = filters.priceRanges.some(range => {
        const [min, max] = range.split('-').map(Number);
        return product.price >= min && product.price <= max;
      });
      if (!inRange) return false;
    }
    return true;
  });

  // Apply sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
      default:
        return 0;
    }
  });

  const toggleFilter = (type: keyof Filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(v => v !== value)
        : [...prev[type], value]
    }));
  };

  const clearFilters = () => {
    setFilters({
      colors: [],
      sizes: [],
      priceRanges: [],
      conditions: [],
      subcategories: []
    });
    setSearchQuery('');
  };

  const activeFilterCount = Object.values(filters).flat().length;

  return (
    <div className="min-h-screen bg-white">
      {/* Main Container */}
      <div className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Left Sidebar - Filters */}
          <aside className="w-64 flex-shrink-0 hidden lg:block">
            <div className="sticky top-8 space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 style={{ fontWeight: 700, fontSize: '1.25rem' }}>Filters</h2>
                {activeFilterCount > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={clearFilters}
                    className="text-xs"
                  >
                    Clear All
                  </Button>
                )}
              </div>

              {/* Gender Selection */}
              <FilterSection title="Shop By Gender">
                <div className="space-y-2">
                  <button className="text-black hover:text-black/60 transition-colors block" style={{ fontWeight: 600 }}>Women</button>
                  <button 
                    className="text-black/40 hover:text-black/60 transition-colors block"
                    onClick={() => onNavigate('shop-men')}
                  >
                    Men
                  </button>
                  <button 
                    className="text-black/40 hover:text-black/60 transition-colors block"
                    onClick={() => onNavigate('shop-kids')}
                  >
                    Kids
                  </button>
                </div>
              </FilterSection>

              {/* Subcategories - Collapsible */}
              <FilterSection title="Product Type">
                <div className="space-y-2">
                  {subcategoryGroups.map((group) => (
                    <Collapsible key={group.name} defaultOpen={group.name === 'Clothing'}>
                      <CollapsibleTrigger className="flex items-center justify-between w-full py-2 hover:text-black/60 transition-colors">
                        <span className="text-sm" style={{ fontWeight: 600 }}>{group.name}</span>
                        <ChevronRight className="h-4 w-4 transition-transform [[data-state=open]>&]:rotate-90" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="space-y-2 pl-2 pt-2">
                        {group.items.map(item => (
                          <div key={item.value} className="flex items-center space-x-2">
                            <Checkbox 
                              id={`subcategory-${item.value}`}
                              checked={filters.subcategories.includes(item.value)}
                              onCheckedChange={() => toggleFilter('subcategories', item.value)}
                            />
                            <Label 
                              htmlFor={`subcategory-${item.value}`}
                              className="text-sm cursor-pointer text-black/70"
                            >
                              {item.label}
                            </Label>
                          </div>
                        ))}
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </div>
              </FilterSection>

              {/* Condition */}
              <FilterSection title="Condition">
                {conditions.map(condition => (
                  <div key={condition.value} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`condition-${condition.value}`}
                      checked={filters.conditions.includes(condition.value)}
                      onCheckedChange={() => toggleFilter('conditions', condition.value)}
                    />
                    <Label 
                      htmlFor={`condition-${condition.value}`}
                      className="text-sm cursor-pointer"
                    >
                      {condition.label}
                    </Label>
                  </div>
                ))}
              </FilterSection>

              {/* Price */}
              <FilterSection title="Shop by Price">
                {priceRanges.map(range => (
                  <div key={range.value} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`price-${range.value}`}
                      checked={filters.priceRanges.includes(range.value)}
                      onCheckedChange={() => toggleFilter('priceRanges', range.value)}
                    />
                    <Label 
                      htmlFor={`price-${range.value}`}
                      className="text-sm cursor-pointer"
                    >
                      {range.label}
                    </Label>
                  </div>
                ))}
              </FilterSection>

              {/* Colors */}
              <FilterSection title="Color">
                <div className="grid grid-cols-2 gap-2">
                  {availableColors.map(color => (
                    <div key={color} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`color-${color}`}
                        checked={filters.colors.includes(color)}
                        onCheckedChange={() => toggleFilter('colors', color)}
                      />
                      <Label 
                        htmlFor={`color-${color}`}
                        className="text-sm cursor-pointer capitalize"
                      >
                        {color} ({colorCounts[color]})
                      </Label>
                    </div>
                  ))}
                </div>
              </FilterSection>

              {/* Sizes */}
              <FilterSection title="Size">
                <div className="grid grid-cols-3 gap-2">
                  {availableSizes.map(size => (
                    <div key={size} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`size-${size}`}
                        checked={filters.sizes.includes(size)}
                        onCheckedChange={() => toggleFilter('sizes', size)}
                      />
                      <Label 
                        htmlFor={`size-${size}`}
                        className="text-sm cursor-pointer"
                      >
                        {size}
                      </Label>
                    </div>
                  ))}
                </div>
              </FilterSection>
            </div>
          </aside>

          {/* Right Content - Products */}
          <main className="flex-1">
            {/* Search Bar - Prominent */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-black/40" />
                <Input
                  type="text"
                  placeholder="Search women's fashion by name, brand, color, or material..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 border-2 border-black/20 focus:border-[#3B9EFF] rounded-xl text-base"
                  style={{ fontWeight: 600 }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 hover:text-black transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Top Bar */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }} className="mb-1">
                  Women's Fashion ({sortedProducts.length})
                </h1>
                <p className="text-sm text-black/60">
                  Sustainable & circular fashion from our partner brands
                </p>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <label className="text-sm text-black/60">Sort By:</label>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-black/20 rounded px-3 py-1.5 text-sm bg-white cursor-pointer hover:border-black/40 transition-colors"
                  >
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {activeFilterCount > 0 && (
              <div className="flex items-center gap-2 mb-6 flex-wrap">
                <span className="text-sm text-black/60">Active filters:</span>
                {[...filters.colors, ...filters.sizes, ...filters.conditions, ...filters.subcategories].map(filter => (
                  <Badge 
                    key={filter} 
                    variant="secondary"
                    className="capitalize cursor-pointer hover:bg-black/20"
                    onClick={() => {
                      if (filters.colors.includes(filter)) toggleFilter('colors', filter);
                      if (filters.sizes.includes(filter)) toggleFilter('sizes', filter);
                      if (filters.conditions.includes(filter)) toggleFilter('conditions', filter);
                      if (filters.subcategories.includes(filter)) toggleFilter('subcategories', filter);
                    }}
                  >
                    {filter} <X className="ml-1 h-3 w-3" />
                  </Badge>
                ))}
              </div>
            )}

            {/* Products Grid */}
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12">
                {sortedProducts.map(product => (
                  <ProductCard 
                    key={product.id}
                    product={product}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-black/60 mb-4">No products found matching your filters.</p>
                <Button onClick={clearFilters} variant="outline">
                  Clear Filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
