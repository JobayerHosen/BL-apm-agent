import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, 
  Heart, 
  Leaf, 
  Award, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Star, 
  Package, 
  Sparkles,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Calendar,
  Share2
} from 'lucide-react';
import { brands, products } from '../lib/data';
import { useState } from 'react';
import { useWishlist } from '../lib/wishlist-context';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BrandPageProps {
  brandSlug: string;
  onNavigate: (page: string, params?: any) => void;
}

export function BrandPage({ brandSlug, onNavigate }: BrandPageProps) {
  const brand = brands.find(b => b.slug === brandSlug);
  const brandProducts = products.filter(p => p.brandSlug === brandSlug);
  const [followedBrands, setFollowedBrands] = useState<string[]>([]);
  const { toggleWishlist, isInWishlist } = useWishlist();

  if (!brand) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p>Brand not found</p>
        <Button onClick={() => onNavigate('brands')} className="mt-4">
          Back to Brands
        </Button>
      </div>
    );
  }

  const isFollowing = followedBrands.includes(brand.slug);
  
  // Default to platform colors if no brand colors
  const colors = brand.brandColor || {
    primary: '#3B9EFF',
    secondary: '#BFFF00',
    accent: '#E6F4FF'
  };

  const handleFollowToggle = () => {
    if (isFollowing) {
      setFollowedBrands(followedBrands.filter(slug => slug !== brand.slug));
    } else {
      setFollowedBrands([...followedBrands, brand.slug]);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-6 border-b border-black/10">
        <button 
          onClick={() => onNavigate('brands')}
          className="flex items-center gap-2 text-black/60 hover:text-black transition-colors"
          style={{ fontWeight: 500 }}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Brands</span>
        </button>
      </div>

      {/* Brand Hero with Dynamic Colors */}
      <section 
        className="relative overflow-hidden py-20 md:py-28"
        style={{
          background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primary}dd 50%, ${colors.primary}bb 100%)`
        }}
      >
        {/* Animated decorative elements */}
        <div 
          className="absolute top-0 right-0 w-96 h-96 rounded-full -translate-y-32 translate-x-32 blur-3xl opacity-20"
          style={{ backgroundColor: colors.secondary }}
        />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full translate-y-48 -translate-x-48 blur-3xl" />
        
        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`,
              backgroundSize: '60px 60px'
            }}
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left: Brand Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge 
                  className="mb-6 border-0 shadow-lg"
                  style={{ 
                    backgroundColor: colors.secondary,
                    color: colors.primary
                  }}
                >
                  <Sparkles className="h-3 w-3 mr-1" />
                  {brand.category}
                </Badge>
                
                <h1 className="text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.05 }}>
                  {brand.name}
                </h1>
                
                <p className="text-white/90 text-lg md:text-xl mb-8 leading-relaxed">
                  {brand.description}
                </p>

                {/* Quick Info */}
                <div className="flex flex-wrap gap-4 mb-8 pb-8 border-b border-white/20">
                  <div className="flex items-center gap-2 text-white/80">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm" style={{ fontWeight: 500 }}>Jakarta, Indonesia</span>
                  </div>
                  <div className="w-1 h-1 bg-white/40 rounded-full self-center" />
                  <div className="flex items-center gap-2 text-white/80">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm" style={{ fontWeight: 500 }}>Partner since 2023</span>
                  </div>
                  <div className="w-1 h-1 bg-white/40 rounded-full self-center" />
                  <div className="flex items-center gap-2 text-white/80">
                    <CheckCircle2 className="h-4 w-4" />
                    <span className="text-sm" style={{ fontWeight: 500 }}>Verified Brand</span>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button 
                    size="lg"
                    className="shadow-xl hover:shadow-2xl transition-all"
                    style={{ 
                      backgroundColor: colors.secondary,
                      color: colors.primary
                    }}
                    onClick={() => onNavigate('shop-women')}
                  >
                    <Package className="mr-2 h-5 w-5" />
                    Shop Collection
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline" 
                    className={`border-2 shadow-lg transition-all ${
                      isFollowing 
                        ? 'bg-white text-black border-white' 
                        : 'bg-white text-black border-white hover:bg-black hover:text-white'
                    }`}
                    onClick={handleFollowToggle}
                  >
                    <Heart className={`mr-2 h-4 w-4 ${isFollowing ? 'fill-current' : ''}`} />
                    {isFollowing ? 'Following' : 'Follow Brand'}
                  </Button>
                  <Button 
                    size="lg"
                    variant="ghost"
                    className="text-white hover:bg-white/10 border border-white/30"
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </div>
              </motion.div>

              {/* Right: Brand Logo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex justify-center md:justify-end"
              >
                <div className="relative">
                  {/* Logo Container */}
                  <div 
                    className="relative w-80 h-80 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm border-4"
                    style={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      borderColor: colors.secondary
                    }}
                  >
                    {brand.logo ? (
                      <div className="w-full h-full p-12 flex items-center justify-center">
                        <ImageWithFallback 
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span 
                          className="opacity-20"
                          style={{ 
                            fontSize: '12rem', 
                            fontWeight: 900,
                            color: colors.primary
                          }}
                        >
                          {brand.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Floating accent */}
                  <div 
                    className="absolute -bottom-6 -right-6 w-32 h-32 rounded-3xl -z-10 shadow-xl"
                    style={{ backgroundColor: colors.secondary }}
                  />
                  
                  {/* Verified Badge */}
                  <div 
                    className="absolute -top-4 -left-4 rounded-2xl p-4 shadow-xl border-4 border-white"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <CheckCircle2 className="h-8 w-8 text-white" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              {[
                { icon: Users, label: 'Followers', value: '12.5K', color: colors.secondary },
                { icon: Package, label: 'Items Available', value: brandProducts.length + '+', color: colors.secondary },
                { icon: Star, label: 'Rating', value: '4.8/5.0', color: colors.secondary },
                { icon: TrendingUp, label: 'Satisfaction', value: '92%', color: colors.secondary }
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div 
                    key={idx}
                    className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                      style={{ backgroundColor: stat.color }}
                    >
                      <Icon 
                        className="h-7 w-7"
                        style={{ color: colors.primary }}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-white/70">{stat.label}</p>
                      <p className="text-white text-xl" style={{ fontWeight: 700 }}>{stat.value}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge 
                className="mb-6 border-0"
                style={{ 
                  backgroundColor: `${colors.primary}15`,
                  color: colors.primary
                }}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Brand Story
              </Badge>
              
              <h2 className="mb-6" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                About {brand.name}
              </h2>
              
              <div className="space-y-4 text-black/70 text-lg leading-relaxed">
                <p>
                  {brand.name} represents the evolution of Indonesian fashion, 
                  blending contemporary design with sustainable practices. 
                  Each piece tells a story of craftsmanship and conscious creation.
                </p>
                <p>
                  Through our partnership with Baru Lagi, {brand.name} extends the lifecycle 
                  of their designs, making premium fashion accessible while reducing environmental impact.
                </p>
                <p>
                  From local roots to global ambitions, {brand.name} continues to push boundaries 
                  in {brand.category.toLowerCase()} fashion, proving that style and sustainability can go hand in hand.
                </p>
              </div>

              {/* Website Link */}
              <Button 
                variant="outline"
                className="mt-8 border-2"
                style={{ 
                  borderColor: colors.primary,
                  color: colors.primary
                }}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Visit Brand Website
              </Button>
            </motion.div>

            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Brand Values */}
              <div>
                <h3 className="mb-6" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                  Our Commitment
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: ShieldCheck,
                      title: '100% Authenticated',
                      description: 'Every item verified for authenticity and quality'
                    },
                    {
                      icon: Leaf,
                      title: 'Sustainable Partner',
                      description: 'Committed to circular fashion and eco-friendly practices'
                    },
                    {
                      icon: Award,
                      title: 'Quality Certified',
                      description: 'Rigorous quality checks and certification process'
                    },
                    {
                      icon: Users,
                      title: 'Community Driven',
                      description: 'Building a community of conscious fashion lovers'
                    }
                  ].map((value, idx) => {
                    const Icon = value.icon;
                    return (
                      <motion.div 
                        key={idx}
                        className="flex items-start gap-4 p-5 rounded-2xl border-2 transition-all hover:shadow-lg"
                        style={{ 
                          borderColor: `${colors.primary}20`,
                          backgroundColor: `${colors.accent}30`
                        }}
                        whileHover={{ 
                          scale: 1.02,
                          borderColor: colors.primary
                        }}
                      >
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md"
                          style={{ backgroundColor: colors.primary }}
                        >
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="mb-1" style={{ fontWeight: 700, fontSize: '1.0625rem' }}>
                            {value.title}
                          </h4>
                          <p className="text-sm text-black/70 leading-relaxed">
                            {value.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Impact Stats */}
      <section 
        className="py-20 md:py-24 relative overflow-hidden"
        style={{ backgroundColor: `${colors.accent}50` }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <Badge 
              className="mb-6 border-0 shadow-lg"
              style={{ 
                backgroundColor: colors.primary,
                color: 'white'
              }}
            >
              <Leaf className="h-4 w-4 mr-2" />
              Environmental Impact
            </Badge>
            <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
              Sustainability Through Circular Fashion
            </h2>
            <p className="text-black/70 text-lg">
              Every purchase from {brand.name} contributes to a more sustainable future
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { value: brandProducts.length + '+', label: 'Items Available', icon: Package },
              { value: '50%', label: 'CO₂ Reduced', icon: Leaf },
              { value: '100%', label: 'Authenticated', icon: ShieldCheck },
              { value: '92%', label: 'Satisfaction Rate', icon: Star }
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card 
                    className="p-8 text-center bg-white border-2 transition-all shadow-lg hover:shadow-2xl"
                    style={{ borderColor: `${colors.primary}20` }}
                  >
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div 
                      className="mb-2"
                      style={{ 
                        fontSize: '2.75rem', 
                        fontWeight: 900,
                        color: colors.primary
                      }}
                    >
                      {stat.value}
                    </div>
                    <p className="text-black/70" style={{ fontWeight: 600 }}>
                      {stat.label}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900 }}>
                Available Items
              </h2>
              <p className="text-black/60 mt-2">
                {brandProducts.length} authenticated products from {brand.name}
              </p>
            </div>
            <Button 
              variant="outline"
              className="border-2"
              style={{ 
                borderColor: colors.primary,
                color: colors.primary
              }}
              onClick={() => onNavigate('shop-women')}
            >
              View All
              <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brandProducts.slice(0, 8).map((product) => {
              const isWishlisted = isInWishlist(product.id);
              
              return (
                <motion.div
                  key={product.id}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="group overflow-hidden border-2 border-black/5 hover:shadow-2xl transition-all hover:border-black/10">
                    <div 
                      className="relative cursor-pointer"
                      onClick={() => onNavigate('product', { id: product.id })}
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      
                      {/* Wishlist Button */}
                      <button 
                        className={`absolute top-3 right-3 bg-white/95 backdrop-blur-sm p-2.5 rounded-full transition-all z-10 shadow-lg hover:scale-110 ${
                          isWishlisted ? 'text-red-500' : ''
                        }`}
                        style={!isWishlisted ? { color: colors.primary } : {}}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product);
                        }}
                      >
                        <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
                      </button>
                      
                      {/* Condition Badge */}
                      {product.condition === 'repurposed' && (
                        <Badge 
                          className="absolute bottom-3 left-3 border-0 shadow-lg"
                          style={{ 
                            backgroundColor: colors.secondary,
                            color: colors.primary
                          }}
                        >
                          Repurposed
                        </Badge>
                      )}
                    </div>
                    
                    <div className="p-4">
                      <p className="text-xs text-black/50 mb-1">{brand.name}</p>
                      <h3 className="mb-2 line-clamp-1" style={{ fontWeight: 600 }}>
                        {product.name}
                      </h3>
                      <p className="text-black" style={{ fontWeight: 700 }}>
                        Rp {product.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-20 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primary}dd 100%)`
        }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`,
              backgroundSize: '60px 60px'
            }}
          />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <div 
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl"
              style={{ backgroundColor: colors.secondary }}
            >
              <Package className="h-10 w-10" style={{ color: colors.primary }} />
            </div>
            
            <h2 className="text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>
              Have {brand.name} Items to Sell?
            </h2>
            
            <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
              Partner with Baru Lagi to give your {brand.name} pieces a second life. 
              Earn money sustainably while helping build a circular fashion economy.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="shadow-2xl hover:shadow-3xl transition-all h-14 px-8"
                style={{ 
                  backgroundColor: colors.secondary,
                  color: colors.primary
                }}
                onClick={() => onNavigate('drop-submission')}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Start Selling Today
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="bg-white text-black border-2 border-white hover:bg-black hover:text-white h-14 px-8 transition-all"
                onClick={() => onNavigate('partners')}
              >
                Learn More About Selling
                <ArrowLeft className="ml-2 h-5 w-5 rotate-180" />
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-12 pt-10 border-t border-white/20">
              {[
                { icon: ShieldCheck, text: '100% Secure' },
                { icon: TrendingUp, text: 'Best Prices' },
                { icon: Users, text: '10K+ Sellers' }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-center gap-2 text-white/80">
                    <Icon className="h-5 w-5" style={{ color: colors.secondary }} />
                    <span style={{ fontWeight: 500 }}>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}