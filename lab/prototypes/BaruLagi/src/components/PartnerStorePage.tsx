import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ArrowLeft, Heart, MapPin, Calendar, Star, TrendingUp, Clock, ShieldCheck, Sparkles, Package } from 'lucide-react';
import { partners, products } from '../lib/data';
import { useState } from 'react';
import { useWishlist } from '../lib/wishlist-context';
import { useCart } from '../lib/cart-context';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface PartnerStorePageProps {
  partnerSlug: string;
  onNavigate: (page: string, params?: any) => void;
}

export function PartnerStorePage({ partnerSlug, onNavigate }: PartnerStorePageProps) {
  const partner = partners.find(p => p.slug === partnerSlug);
  const partnerProducts = products.filter(p => p.partnerId === partner?.id);
  const [isFollowing, setIsFollowing] = useState(false);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addItem } = useCart();

  if (!partner) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p>Partner not found</p>
        <Button onClick={() => onNavigate('shop')} className="mt-4">
          Back to Shop
        </Button>
      </div>
    );
  }

  const handleFollowToggle = () => {
    setIsFollowing(!isFollowing);
    toast.success(isFollowing ? 'Unfollowed partner' : 'Following partner');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-6 border-b border-black/10">
        <button 
          onClick={() => {
            const partnerCategory = partnerProducts[0]?.category;
            if (partnerCategory === 'Women') {
              onNavigate('shop-women');
            } else if (partnerCategory === 'Men') {
              onNavigate('shop-men');
            } else {
              onNavigate('shop-women');
            }
          }}
          className="flex items-center gap-2 text-black/60 hover:text-[#3B9EFF] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Shop</span>
        </button>
      </div>

      {/* Partner Hero */}
      <section className="relative overflow-hidden">
        {/* Cover Image */}
        <div className="w-full h-64 md:h-80 bg-gradient-to-br from-gray-100 to-gray-200">
          {partner.coverImage && (
            <img 
              src={partner.coverImage}
              alt={partner.name}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Partner Info Card */}
        <div className="container mx-auto px-4">
          <Card className="relative -mt-20 md:-mt-24 p-6 md:p-8 shadow-xl border-0 bg-white">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Avatar */}
              <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-white shadow-lg">
                <AvatarImage src={partner.avatar} alt={partner.name} />
                <AvatarFallback className="bg-[#3B9EFF] text-white text-3xl">
                  {partner.name.charAt(0)}
                </AvatarFallback>
              </Avatar>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-black" style={{ fontSize: '2rem', fontWeight: 700 }}>
                        {partner.name}
                      </h1>
                      {partner.verified && (
                        <ShieldCheck className="h-6 w-6 text-[#3B9EFF]" />
                      )}
                    </div>
                    <p className="text-black/70 text-lg mb-4">{partner.bio}</p>
                    
                    {/* Location & Join Date */}
                    <div className="flex flex-wrap gap-4 text-black/60 mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{partner.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Joined {new Date(partner.joinedDate).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</span>
                      </div>
                    </div>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-2">
                      {partner.specialties.map((specialty, idx) => (
                        <Badge 
                          key={idx}
                          variant="outline"
                          className="border-[#3B9EFF]/30 text-[#3B9EFF]"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Follow Button */}
                  <Button
                    onClick={handleFollowToggle}
                    variant={isFollowing ? 'outline' : 'default'}
                    className={isFollowing 
                      ? 'border-2 border-[#3B9EFF] text-[#3B9EFF] hover:bg-[#3B9EFF] hover:text-white' 
                      : 'bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90'
                    }
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </Button>
                </div>

                <Separator className="my-6" />

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <motion.div 
                    className="text-center md:text-left"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                      <Star className="h-5 w-5 text-[#BFFF00] fill-[#BFFF00]" />
                      <p className="text-black" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                        {partner.rating}
                      </p>
                    </div>
                    <p className="text-black/60 text-sm">Rating</p>
                  </motion.div>

                  <motion.div 
                    className="text-center md:text-left"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                      <Package className="h-5 w-5 text-[#3B9EFF]" />
                      <p className="text-black" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                        {partner.totalSales}
                      </p>
                    </div>
                    <p className="text-black/60 text-sm">Sales</p>
                  </motion.div>

                  <motion.div 
                    className="text-center md:text-left"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                      <Clock className="h-5 w-5 text-green-600" />
                      <p className="text-black" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                        {partner.responseTime}
                      </p>
                    </div>
                    <p className="text-black/60 text-sm">Response</p>
                  </motion.div>

                  <motion.div 
                    className="text-center md:text-left"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                      <Sparkles className="h-5 w-5 text-green-600" />
                      <p className="text-black" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                        {partner.sustainabilityScore}%
                      </p>
                    </div>
                    <p className="text-black/60 text-sm">Eco Score</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Products Section */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-8">
          <h2 className="text-black mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>
            Items from {partner.name}
          </h2>
          <p className="text-black/60 text-lg">
            {partnerProducts.length} items available
          </p>
        </div>

        {partnerProducts.length === 0 ? (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-black/20 mx-auto mb-4" />
            <p className="text-black/60 text-lg">No items available yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerProducts.map((product) => {
              const isWishlisted = isInWishlist(product.id);
              const discount = product.originalPrice 
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all bg-white">
                    {/* Product Image */}
                    <div 
                      className="relative aspect-[3/4] overflow-hidden cursor-pointer"
                      onClick={() => onNavigate('product', { id: product.id })}
                    >
                      <img 
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Sale Badge */}
                      {discount > 0 && (
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-red-500 text-white border-0 hover:bg-red-600 shadow-md">
                            -{discount}%
                          </Badge>
                        </div>
                      )}

                      {/* Wishlist Button */}
                      <button 
                        className={`absolute top-3 right-3 bg-white/95 backdrop-blur-sm p-2 rounded-full transition-all shadow-md ${
                          isWishlisted ? 'text-red-500' : 'hover:bg-white'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product);
                          toast.success(isWishlisted ? 'Removed from favourites' : 'Added to favourites');
                        }}
                      >
                        <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
                      </button>

                      {/* Condition Badge */}
                      <div className="absolute bottom-3 left-3">
                        <Badge 
                          variant="outline" 
                          className="bg-white/95 backdrop-blur-sm border-0 shadow-sm"
                        >
                          {product.condition === 'pre-loved' ? 'Pre-Loved' : 
                           product.condition === 'repurposed' ? 'Repurposed' : 'New'}
                        </Badge>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      <div className="mb-2">
                        <p className="text-black/60 text-sm mb-1">{product.brand}</p>
                        <h3 
                          className="text-black line-clamp-2 cursor-pointer hover:text-[#3B9EFF] transition-colors"
                          style={{ fontWeight: 600, fontSize: '0.95rem' }}
                          onClick={() => onNavigate('product', { id: product.id })}
                        >
                          {product.name}
                        </h3>
                      </div>

                      {/* Price */}
                      <div className="mb-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-black" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                            Rp {product.price.toLocaleString('id-ID')}
                          </span>
                          {product.originalPrice && (
                            <span className="text-black/40 line-through text-sm">
                              Rp {product.originalPrice.toLocaleString('id-ID')}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Add to Cart Button */}
                      <Button 
                        className="w-full bg-black text-white hover:bg-black/90 rounded-lg"
                        onClick={() => {
                          addItem(product);
                          toast.success('Added to cart');
                        }}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
