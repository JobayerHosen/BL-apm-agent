import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Search, X, Heart, Leaf, ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';
import { products } from '../lib/data';
import { useWishlist } from '../lib/wishlist-context';
import { toast } from 'sonner@2.0.3';

interface SearchPageProps {
  onNavigate: (page: string, params?: any) => void;
  initialQuery?: string;
}

// Product images array
const productImages: { [key: string]: string[] } = {
  '1': [
    'https://images.unsplash.com/photo-1691689761290-2641cf0fc59a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzYwOTI4MDE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1626498068278-fb9d0bfb6686?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGJhY2tncm91bmQlMjBwcm9kdWN0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NjEwMjA4MDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  ],
};

function ProductCard({ product, onNavigate }: { product: any; onNavigate: (page: string, params?: any) => void }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const images = productImages[product.id] || [product.image];
  const ecoPoints = Math.floor(product.sustainabilityScore / 10);
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
    toast.success(isWishlisted ? 'Removed from favourites' : 'Added to favourites');
  };

  return (
    <Card 
      className="group cursor-pointer overflow-hidden border-black/10 hover:border-black/30 hover:shadow-xl transition-all bg-white"
      onClick={() => onNavigate('product', { id: product.id })}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
        <img 
          src={images[currentImageIndex]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500"
        />
        
        {images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
            {images.map((_, idx) => (
              <div 
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex ? 'bg-white w-4' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
        
        <button 
          className={`absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full transition-colors z-10 ${
            isWishlisted ? 'text-red-500' : 'hover:bg-[#3B9EFF] hover:text-white'
          }`}
          onClick={handleWishlistClick}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        
        {product.sustainabilityScore >= 85 && (
          <Badge className="absolute top-3 left-3 bg-green-100 text-green-800 border-0">
            <Leaf className="h-3 w-3 mr-1" />
            Eco {product.sustainabilityScore}%
          </Badge>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <p className="text-xs text-black/50 uppercase tracking-wide mb-1">{product.brand}</p>
            <h4 className="line-clamp-1 mb-1" style={{ fontWeight: 500 }}>
              {product.name}
            </h4>
          </div>
          <div className="ml-2 flex items-center gap-1 bg-green-50 px-2 py-1 rounded-md shrink-0">
            <Leaf className="h-3 w-3 text-green-700" />
            <span className="text-xs text-green-700" style={{ fontWeight: 600 }}>+{ecoPoints}</span>
          </div>
        </div>
        
        <Badge variant="outline" className="border-black/20 mb-3 text-xs">
          {product.condition}
        </Badge>
        
        <div className="flex items-baseline gap-2">
          <span style={{ fontSize: '1.125rem', fontWeight: 700 }}>
            Rp {product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-black/40 line-through">
              Rp {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}

export function SearchPage({ onNavigate, initialQuery = '' }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [searchResults, setSearchResults] = useState(products);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      if (searchQuery.trim() === '') {
        setSearchResults(products);
      } else {
        const query = searchQuery.toLowerCase();
        const filtered = products.filter(product => 
          product.name.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.color.toLowerCase().includes(query) ||
          product.material.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
        );
        setSearchResults(filtered);
      }
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const trendingSearches = ['Batik', 'Denim', 'Dress', 'Hoodie', 'Blazer', 'Sustainable'];

  return (
    <div className="min-h-screen bg-white">
      {/* Search Header */}
      <div className="border-b border-black/10 bg-white sticky top-16 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-black/40" />
              <Input
                type="text"
                placeholder="Search for items, brands, or styles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-12 h-14 text-lg border-2 border-black/20 focus:border-black"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 hover:bg-gray-100 p-1 rounded-full"
                >
                  <X className="h-5 w-5 text-black/40" />
                </button>
              )}
            </div>

            {/* Trending Searches */}
            {!searchQuery && (
              <div className="mt-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-black/40" />
                  <span className="text-sm text-black/60">Trending searches:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 rounded-full text-sm transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Results Header */}
          <div className="mb-6">
            {searchQuery ? (
              <div>
                <h2 className="mb-1" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                  Search results for "{searchQuery}"
                </h2>
                <p className="text-black/60">
                  {isSearching ? 'Searching...' : `${searchResults.length} ${searchResults.length === 1 ? 'item' : 'items'} found`}
                </p>
              </div>
            ) : (
              <div>
                <h2 className="mb-1" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                  All Products
                </h2>
                <p className="text-black/60">
                  {products.length} items available
                </p>
              </div>
            )}
          </div>

          {/* Products Grid */}
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {searchResults.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onNavigate={onNavigate} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-10 w-10 text-black/20" />
              </div>
              <h3 className="mb-2" style={{ fontWeight: 600 }}>No results found</h3>
              <p className="text-black/60 mb-6">
                Try searching with different keywords
              </p>
              <Button 
                onClick={() => setSearchQuery('')}
                variant="outline"
              >
                Clear Search
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
