import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Heart, ArrowRight, Leaf, Star, ShoppingBag, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useWishlist } from '../lib/wishlist-context';
import { toast } from 'sonner@2.0.3';

interface BaruLagiPageProps {
  onNavigate: (page: string, params?: any) => void;
}

// Featured products for the hero cards
const featuredProducts = [
  {
    id: '1',
    name: 'Premium Vintage Jacket',
    description: 'Get up to 60% off discounts',
    image: 'https://images.unsplash.com/photo-1597966264478-056a996cf333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHllbGxvdyUyMGZhc2hpb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjExMDg4Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    discount: '60% OFF',
    bgColor: '#FFF9E6',
  },
  {
    id: '2',
    name: 'Soothing Cap',
    description: 'Connected comfort',
    image: 'https://images.unsplash.com/photo-1739373850360-2d621f8d9321?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGhhdCUyMGZhc2hpb24lMjBjYXN1YWx8ZW58MXx8fHwxNzYxMTA4ODc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    discount: 'New',
    bgColor: '#FFE8E0',
  },
  {
    id: '3',
    name: 'Wins rubber',
    description: 'Ultra shoes',
    image: 'https://images.unsplash.com/photo-1631167986287-1c3e6dd0597c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzJTIwcHJvZHVjdHxlbnwxfHx8fDE3NjEwNDYyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    discount: 'Hot',
    bgColor: '#FFE9C7',
  },
];

// Product Card Component
function ProductHeroCard({ 
  product, 
  onNavigate 
}: { 
  product: typeof featuredProducts[0]; 
  onNavigate: (page: string, params?: any) => void;
}) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist({
      id: product.id,
      name: product.name,
      price: 450000,
      image: product.image,
      brand: 'Baru Lagi',
      category: 'Fashion',
      condition: 'pre-loved',
      sustainabilityScore: 90,
    } as any);
    toast.success(isInWishlist(product.id) ? 'Removed from favourites' : 'Added to favourites');
  };

  const isWishlisted = isInWishlist(product.id);

  return (
    <Card 
      className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all bg-white group cursor-pointer"
      style={{ backgroundColor: product.bgColor }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-2xl">
        <img 
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Wishlist Button */}
        <button 
          className={`absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-2.5 rounded-full transition-all z-10 shadow-md ${
            isWishlisted ? 'text-red-500' : 'hover:bg-white'
          }`}
          onClick={handleWishlistClick}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Buy Now Badge */}
        <div className="absolute top-4 right-4">
          <Badge className="bg-black/80 text-white border-0 hover:bg-black px-4 py-1.5 rounded-full backdrop-blur-sm">
            Buy Now
          </Badge>
        </div>

        {/* Bottom Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-white/95 backdrop-blur-sm">
          <p className="text-black/80 text-sm mb-1">{product.description}</p>
          <h3 className="text-black" style={{ fontWeight: 600, fontSize: '1.125rem' }}>
            {product.name}
          </h3>
        </div>
      </div>
    </Card>
  );
}

export function BaruLagiPage({ onNavigate }: BaruLagiPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-beige-50">
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-8 max-w-xl">
              <div>
                {/* Brand Logo/Tag with Baru Lagi Badge */}
                <div className="space-y-4 mb-6">
                  <Badge className="bg-[#BFFF00] text-black border-0 shadow-lg animate-pulse">
                    <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                    Baru Lagi - Fresh Arrivals
                  </Badge>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <div className="w-10 h-10 rounded-full bg-[#3B9EFF] border-2 border-white flex items-center justify-center shadow-sm">
                        <Sparkles className="h-5 w-5 text-white" />
                      </div>
                      <div className="w-10 h-10 rounded-full bg-green-100 border-2 border-white flex items-center justify-center shadow-sm">
                        <Leaf className="h-5 w-5 text-green-700" />
                      </div>
                      <div className="w-10 h-10 rounded-full bg-black border-2 border-white flex items-center justify-center shadow-sm">
                        <Star className="h-5 w-5 text-[#BFFF00]" />
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm text-black/60">Trusted by</span>
                      <span className="text-black" style={{ fontWeight: 600 }}>125K+ Customers</span>
                    </div>
                  </div>
                </div>

                {/* Main Heading */}
                <h1 
                  className="text-black mb-6 leading-tight"
                  style={{ 
                    fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
                    fontWeight: 400,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1
                  }}
                >
                  Access to high-Quality,{' '}
                  <span 
                    className="relative inline-block"
                    style={{ fontWeight: 600 }}
                  >
                    Eco-Friendly
                    <svg 
                      className="absolute -bottom-2 left-0 w-full" 
                      height="8" 
                      viewBox="0 0 200 8"
                      style={{ fill: '#BFFF00' }}
                    >
                      <path d="M0,4 Q50,0 100,4 T200,4" strokeWidth="0"/>
                    </svg>
                  </span>
                  {' '}products and services
                </h1>

                <p className="text-black/60 text-lg leading-relaxed mb-8">
                  Discover authentic pre-loved fashion from Indonesia's leading brands. 
                  Each purchase extends the life of clothing and reduces fashion waste.
                </p>
              </div>

              {/* CTA Button */}
              <div className="flex items-center gap-4">
                <Button 
                  size="lg"
                  className="bg-black text-white hover:bg-black/90 px-8 py-6 rounded-full text-base group"
                  onClick={() => onNavigate('shop-women')}
                >
                  Explore
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-2 border-black/10 hover:border-black hover:bg-black hover:text-white px-8 py-6 rounded-full text-base"
                  onClick={() => onNavigate('impact')}
                >
                  Learn More
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-black/10">
                <div>
                  <p className="text-black mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>500+</p>
                  <p className="text-black/60 text-sm">Products</p>
                </div>
                <div>
                  <p className="text-black mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>10+</p>
                  <p className="text-black/60 text-sm">Brands</p>
                </div>
                <div>
                  <p className="text-black mb-1" style={{ fontSize: '1.75rem', fontWeight: 700 }}>98%</p>
                  <p className="text-black/60 text-sm">Satisfied</p>
                </div>
              </div>
            </div>

            {/* Right - Product Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {featuredProducts.map((product, idx) => (
                <div 
                  key={product.id}
                  className={`${idx === 1 ? 'lg:transform lg:translate-y-8' : ''}`}
                >
                  <ProductHeroCard 
                    product={product} 
                    onNavigate={onNavigate}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#3B9EFF]/10 text-[#3B9EFF] border-[#3B9EFF]/20">
              Why Choose Us
            </Badge>
            <h2 className="text-black mb-4" style={{ fontSize: '2.5rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
              Quality You Can Trust
            </h2>
            <p className="text-black/60 text-lg max-w-2xl mx-auto">
              Every item is authenticated, quality-checked, and ready for its next chapter
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Feature 1 */}
            <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-all bg-white group">
              <div className="w-14 h-14 rounded-2xl bg-[#3B9EFF]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Leaf className="h-7 w-7 text-[#3B9EFF]" />
              </div>
              <h3 className="text-black mb-3" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                100% Sustainable
              </h3>
              <p className="text-black/60 leading-relaxed">
                Reduce fashion waste by giving pre-loved items a new life and purpose.
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-all bg-white group">
              <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShoppingBag className="h-7 w-7 text-green-700" />
              </div>
              <h3 className="text-black mb-3" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                Authenticated Items
              </h3>
              <p className="text-black/60 leading-relaxed">
                Every piece is verified for authenticity and quality before listing.
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="p-8 border-0 shadow-lg hover:shadow-xl transition-all bg-white group">
              <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Star className="h-7 w-7 text-[#BFFF00]" />
              </div>
              <h3 className="text-black mb-3" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                Premium Brands
              </h3>
              <p className="text-black/60 leading-relaxed">
                Shop from Indonesia's most trusted fashion brands at accessible prices.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Collection Showcase */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-black mb-2" style={{ fontSize: '2.5rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
                Trending Collections
              </h2>
              <p className="text-black/60 text-lg">
                Discover what's popular this week
              </p>
            </div>
            <Button 
              variant="outline"
              className="border-2 border-black hover:bg-black hover:text-white rounded-full px-6"
              onClick={() => onNavigate('shop-women')}
            >
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Large Featured Collection */}
            <Card 
              className="relative overflow-hidden border-0 shadow-xl group cursor-pointer"
              onClick={() => onNavigate('category', { category: 'dresses' })}
            >
              <div className="aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1584998331538-b80134d537ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb24lMjBtaW5pbWFsfGVufDF8fHx8MTc2MTAyMDI4OHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Women's Collection"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <Badge className="mb-4 bg-[#BFFF00] text-black border-0 shadow-md">Featured</Badge>
                <h3 className="mb-2" style={{ fontSize: '2rem', fontWeight: 600 }}>
                  Women's Collection
                </h3>
                <p className="text-white/90 mb-6 text-lg">
                  Timeless pieces for the conscious fashionista
                </p>
                <Button 
                  className="bg-white text-black hover:bg-white/90 rounded-full px-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate('shop-women');
                  }}
                >
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>

            {/* Grid of smaller collections */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'Batik Modern', image: 'https://images.unsplash.com/photo-1617213018759-3829f7325bea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwd29tYW4lMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxMTA3ODgzfDA&ixlib=rb-4.1.0&q=80&w=1080', category: 'dresses' },
                { title: 'Accessories', image: 'https://images.unsplash.com/photo-1631167986287-1c3e6dd0597c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzJTIwcHJvZHVjdHxlbnwxfHx8fDE3NjEwNDYyMDR8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'accessories' },
                { title: 'Men\'s Style', image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800', category: 'all' },
                { title: 'Vintage', image: 'https://images.unsplash.com/photo-1597966264478-056a996cf333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHllbGxvdyUyMGZhc2hpb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjExMDg4Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080', category: 'all' },
              ].map((collection, idx) => (
                <Card 
                  key={idx}
                  className="relative overflow-hidden border-0 shadow-lg group cursor-pointer"
                  onClick={() => onNavigate('category', { category: collection.category })}
                >
                  <div className="aspect-square">
                    <img 
                      src={collection.image}
                      alt={collection.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h4 style={{ fontWeight: 600, fontSize: '1.125rem' }}>
                      {collection.title}
                    </h4>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#3B9EFF] via-[#3B9EFF]/90 to-[#3B9EFF]/80 relative overflow-hidden">
        {/* Batik Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1616125162686-770bf85622b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRpayUyMHBhdHRlcm4lMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzYxMDIxMTgxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
            backgroundSize: '300px 300px',
          }}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-black mb-4" style={{ fontSize: '3rem', fontWeight: 600, letterSpacing: '-0.02em' }}>
            Join the Circular Fashion Movement
          </h2>
          <p className="text-black/80 text-xl mb-8 max-w-2xl mx-auto">
            Be part of Indonesia's sustainable fashion revolution. Start shopping or selling today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-black text-white hover:bg-black/90 px-8 py-6 rounded-full text-base"
              onClick={() => onNavigate('shop-women')}
            >
              Start Shopping
              <ShoppingBag className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-black hover:bg-black hover:text-white px-8 py-6 rounded-full text-base"
              onClick={() => onNavigate('partner')}
            >
              Sell Your Items
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
