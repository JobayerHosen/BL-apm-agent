import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Heart, Leaf, ArrowRight, Sparkles } from 'lucide-react';
import { products } from '../lib/data';
import { useWishlist } from '../lib/wishlist-context';
import { toast } from 'sonner@2.0.3';

interface CategoryPageProps {
  onNavigate: (page: string, params?: any) => void;
  category?: string;
}

// Product images for carousel
const productImages: { [key: string]: string[] } = {
  '1': [
    'https://images.unsplash.com/photo-1691689761290-2641cf0fc59a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzYwOTI4MDE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1626498068278-fb9d0bfb6686?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGJhY2tncm91bmQlMjBwcm9kdWN0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NjEwMjA4MDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  ],
};

// Product Card Component with size variants
function ProductCard({ 
  product, 
  onNavigate, 
  size = 'normal' 
}: { 
  product: any; 
  onNavigate: (page: string, params?: any) => void;
  size?: 'small' | 'normal' | 'large' | 'wide';
}) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const images = productImages[product.id] || [product.image];
  const ecoPoints = Math.floor(product.sustainabilityScore / 10);
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
    toast.success(isWishlisted ? 'Removed from favourites' : 'Added to favourites');
  };

  const sizeClasses = {
    small: 'col-span-1 row-span-1',
    normal: 'col-span-1 row-span-1',
    large: 'col-span-2 row-span-2',
    wide: 'col-span-2 row-span-1',
  };

  const aspectClasses = {
    small: 'aspect-[3/4]',
    normal: 'aspect-[3/4]',
    large: 'aspect-[4/5]',
    wide: 'aspect-[16/9]',
  };

  return (
    <Card 
      className={`group cursor-pointer overflow-hidden border-black/10 hover:border-black/30 hover:shadow-xl transition-all bg-white ${sizeClasses[size]}`}
      onClick={() => onNavigate('product', { id: product.id })}
    >
      <div className={`relative ${aspectClasses[size]} overflow-hidden bg-gray-50`}>
        <img 
          src={images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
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

        {product.condition === 'repurposed' && (
          <Badge className="absolute bottom-3 left-3 bg-[#BFFF00] text-black border-0">
            Repurposed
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

export function CategoryPage({ onNavigate, category = 'dresses' }: CategoryPageProps) {
  const [activeSection, setActiveSection] = useState<string>('all');
  
  // Filter products by category
  const categoryProducts = products.filter(p => 
    category === 'all' ? true : p.category.toLowerCase().includes(category.toLowerCase())
  );

  const featuredProducts = categoryProducts.slice(0, 2);
  const discoverProducts = categoryProducts.slice(2, 8);
  const mustHaveProducts = categoryProducts.slice(8, 16);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner - Featured Category */}
      <section className="relative bg-gradient-to-br from-[#3B9EFF] via-[#3B9EFF]/90 to-[#3B9EFF]/80 overflow-hidden">
        {/* Batik Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1616125162686-770bf85622b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRpayUyMHBhdHRlcm4lMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzYxMDIxMTgxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
            backgroundSize: '300px 300px',
            backgroundRepeat: 'repeat'
          }}
        />

        <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <div>
                <Badge className="mb-4 bg-black text-white hover:bg-black/90 border-0">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Koleksi Terbaru
                </Badge>
                <h1 className="text-black mb-3" style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                  BATIK MODERN COLLECTION
                </h1>
                <p className="text-black/70 text-lg mb-6">
                  Perpaduan tradisi Indonesia dengan gaya kontemporer
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <Button 
                  size="lg"
                  className="bg-black text-white hover:bg-black/90"
                  onClick={() => setActiveSection('all')}
                >
                  Lihat Koleksi
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-2 border-black hover:bg-black hover:text-white"
                >
                  Filter
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="flex gap-6 pt-4">
                <div>
                  <p className="text-2xl text-black" style={{ fontWeight: 700 }}>{categoryProducts.length}+</p>
                  <p className="text-sm text-black/60">Items</p>
                </div>
                <div>
                  <p className="text-2xl text-black" style={{ fontWeight: 700 }}>New</p>
                  <p className="text-sm text-black/60">Arrivals</p>
                </div>
                <div>
                  <p className="text-2xl text-black" style={{ fontWeight: 700 }}>-60%</p>
                  <p className="text-sm text-black/60">Discount</p>
                </div>
              </div>
            </div>

            {/* Featured Products */}
            <div className="grid grid-cols-2 gap-4">
              {featuredProducts.map((product, idx) => (
                <div 
                  key={product.id}
                  className={`relative group cursor-pointer ${idx === 0 ? 'transform translate-y-4' : ''}`}
                  onClick={() => onNavigate('product', { id: product.id })}
                >
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-white shadow-xl group-hover:shadow-2xl transition-all">
                    <img 
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-sm mb-1">{product.brand}</p>
                    <p style={{ fontWeight: 700 }}>Rp {product.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Discover The Collection - Masonry Grid */}
      <section className="py-12 md:py-16 bg-white relative">
        {/* Section Header */}
        <div className="container mx-auto px-4 mb-8">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-1 h-12 bg-[#BFFF00]" />
            <div>
              <h2 className="text-black" style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.01em' }}>
                DISCOVER
              </h2>
              <p className="text-black/60">THE COLLECTION</p>
            </div>
          </div>
        </div>

        {/* Masonry-style Grid */}
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-auto">
            {discoverProducts.map((product, idx) => {
              // Create varied sizes for visual interest
              let size: 'small' | 'normal' | 'large' | 'wide' = 'normal';
              if (idx === 0) size = 'large';
              else if (idx === 3) size = 'wide';
              
              return (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onNavigate={onNavigate}
                  size={size}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial/Lifestyle Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Large Lifestyle Image */}
            <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden bg-white shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1617213018759-3829f7325bea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwd29tYW4lMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxMTA3ODgzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fashion Editorial"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <Badge className="mb-3 bg-[#BFFF00] text-black border-0 shadow-md">
                  Featured Story
                </Badge>
                <h3 className="mb-2" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                  Sustainable Fashion
                </h3>
                <p className="text-white/90 mb-4">
                  Discover how pre-loved fashion is shaping Indonesia's sustainable future
                </p>
                <Button 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-black"
                  onClick={() => onNavigate('impact')}
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Content Grid */}
            <div className="space-y-6">
              <div>
                <h3 className="text-black mb-3" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                  Fashion Berkelanjutan untuk Indonesia
                </h3>
                <p className="text-black/70 text-lg leading-relaxed mb-6">
                  Setiap piece dalam koleksi kami dipilih dengan cermat, diverifikasi keasliannya, 
                  dan siap memberikan kehidupan baru dalam lemari Anda.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="p-6 border-2 border-[#3B9EFF]/30 bg-[#3B9EFF]/5">
                  <p className="text-3xl mb-1" style={{ fontWeight: 700 }}>85%</p>
                  <p className="text-sm text-black/60">Sustainability Score</p>
                </Card>
                <Card className="p-6 border-2 border-green-200 bg-green-50/50">
                  <p className="text-3xl mb-1" style={{ fontWeight: 700 }}>500+</p>
                  <p className="text-sm text-black/60">Eco Points</p>
                </Card>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <Badge variant="outline" className="border-black/20">Authenticated</Badge>
                <Badge variant="outline" className="border-black/20">Quality Checked</Badge>
                <Badge variant="outline" className="border-black/20">Pre-loved</Badge>
                <Badge variant="outline" className="border-black/20">Sustainable</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* You Must Have - Product Grid */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-[#3B9EFF]/10 text-[#3B9EFF] border-[#3B9EFF]/20">
              Trending Now
            </Badge>
            <h2 className="text-black mb-2" style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.01em' }}>
              YOU MUST HAVE
            </h2>
            <p className="text-black/60 max-w-2xl mx-auto">
              Pilihan terbaik minggu ini dari komunitas Baru Lagi
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {mustHaveProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onNavigate={onNavigate}
              />
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-10">
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-black hover:bg-black hover:text-white"
              onClick={() => onNavigate('shop-women')}
            >
              Lihat Semua Produk
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-12 bg-gradient-to-r from-black via-gray-900 to-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="mb-4" style={{ fontSize: '2rem', fontWeight: 700 }}>
            Join the Circular Fashion Movement
          </h3>
          <p className="text-white/80 text-lg mb-6 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan fashionista Indonesia yang memilih fashion berkelanjutan
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90"
              onClick={() => onNavigate('partner')}
            >
              Jual Pakaian Anda
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black"
              onClick={() => onNavigate('impact')}
            >
              Lihat Impact Kami
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
