import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { 
  Heart, 
  ShoppingBag, 
  Truck, 
  RefreshCcw, 
  Shield, 
  Droplets, 
  Leaf, 
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Star,
  Check,
  ChevronRight,
  Store,
  Package,
  Award,
  Info,
  MapPin,
  Share2,
  MessageCircle,
  Clock,
  TrendingUp,
  Users,
  ThumbsUp,
  Flag,
  Image as ImageIcon,
  CheckCircle2
} from 'lucide-react';
import { products, partners } from '../lib/data';
import { useCart } from '../lib/cart-context';
import { useWishlist } from '../lib/wishlist-context';
import { useStylingBundle } from '../lib/styling-bundle-context';
import { toast } from 'sonner@2.0.3';

interface ProductPageProps {
  productId: string;
  onNavigate: (page: string, params?: any) => void;
}

export function ProductPage({ productId, onNavigate }: ProductPageProps) {
  const product = products.find(p => p.id === productId);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState<string>('styling');
  const [reviewFilter, setReviewFilter] = useState<'all' | 'with-photos' | 'verified'>('all');
  const [sortReviews, setSortReviews] = useState<'recent' | 'helpful' | 'rating'>('recent');
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { bundleItems, addToBundle, removeFromBundle, isInBundle, getTotalPrice, getTotalSavings } = useStylingBundle();
  const tabsRef = useRef<HTMLDivElement>(null);

  const handleSeeAllReviews = () => {
    setActiveTab('review');
    setTimeout(() => {
      tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleRatingBarClick = (rating: number) => {
    setActiveTab('review');
    setSortReviews('rating');
    setTimeout(() => {
      tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="h-10 w-10 text-gray-400" />
          </div>
          <h2 className="mb-2" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Product Not Found</h2>
          <p className="text-black/60 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => onNavigate('shop-women')} className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shop
          </Button>
        </div>
      </div>
    );
  }

  const partner = partners.find(p => p.id === product.partnerId);
  const inWishlist = isInWishlist(product.id);
  const ecoPoints = Math.floor(product.price / 10000) + Math.floor(product.sustainabilityScore / 10);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart(product, selectedSize);
      toast.success('Added to cart!', {
        description: `${product.name} (Size ${selectedSize}) has been added to your cart.`,
      });
    } else {
      toast.error('Please select a size', {
        description: 'Choose your size before adding to cart.',
      });
    }
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    if (!inWishlist) {
      toast.success('Added to wishlist!', {
        description: `${product.name} has been saved to your favourites.`,
      });
    }
  };

  // Get complementary products - mix of same brand and different categories
  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 6);

  // Mock images for gallery (using same image for demo)
  const productImages = [product.image, product.image, product.image, product.image];

  // Mock review data
  const reviews = [
    {
      id: '1',
      name: 'Sarah M.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      date: '12 Jun 2023',
      rating: 5,
      verified: true,
      text: 'Great quality! Exactly as described. The item arrived in perfect condition. The batik pattern is absolutely stunning and the fabric feels premium. Very happy with this purchase!',
      helpful: 24,
      images: [
        'https://images.unsplash.com/photo-1680345575909-99633d4b6f46?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1680345575909-99633d4b6f46?w=400&h=400&fit=crop'
      ]
    },
    {
      id: '2',
      name: 'Dina K.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      date: '08 Jun 2023',
      rating: 5,
      verified: true,
      text: 'Love this piece! Very satisfied with my purchase. Highly recommended! The sizing is accurate and the quality exceeded my expectations.',
      helpful: 18,
      images: []
    },
    {
      id: '3',
      name: 'Andi P.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      date: '05 Jun 2023',
      rating: 4,
      verified: true,
      text: 'Good quality for the price. The pre-loved condition is better than I expected. Minor signs of wear but nothing major. Would buy again!',
      helpful: 12,
      images: [
        'https://images.unsplash.com/photo-1680345575909-99633d4b6f46?w=400&h=400&fit=crop'
      ]
    },
    {
      id: '4',
      name: 'Rizki H.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      date: '02 Jun 2023',
      rating: 5,
      verified: false,
      text: 'Amazing sustainable shopping experience! Love that I can shop fashionably while being eco-conscious. The Eco Points are a great bonus too!',
      helpful: 9,
      images: []
    },
    {
      id: '5',
      name: 'Maya L.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      date: '28 May 2023',
      rating: 5,
      verified: true,
      text: 'Exceeded expectations! The craftsmanship is excellent. Shipping was fast and the packaging was eco-friendly. Will definitely shop here again.',
      helpful: 15,
      images: [
        'https://images.unsplash.com/photo-1680345575909-99633d4b6f46?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1680345575909-99633d4b6f46?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1680345575909-99633d4b6f46?w=400&h=400&fit=crop'
      ]
    },
    {
      id: '6',
      name: 'Budi S.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      date: '25 May 2023',
      rating: 4,
      verified: true,
      text: 'Nice product overall. Fits well and looks great. The only minor issue is the color is slightly different from the photos, but still satisfied!',
      helpful: 7,
      images: []
    }
  ];

  // Filter and sort reviews
  const filteredReviews = reviews.filter(review => {
    if (reviewFilter === 'with-photos') return review.images.length > 0;
    if (reviewFilter === 'verified') return review.verified;
    return true;
  });

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortReviews === 'helpful') return b.helpful - a.helpful;
    if (sortReviews === 'rating') return b.rating - a.rating;
    return 0; // recent is default order
  });

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      {/* Breadcrumb Navigation - Mobile Optimized */}
      <div className="bg-white border-b border-black/5">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm overflow-x-auto scrollbar-hide">
            <button 
              onClick={() => onNavigate('home')}
              className="text-black/60 hover:text-[#3B9EFF] transition-colors whitespace-nowrap active:scale-95"
            >
              Home
            </button>
            <ChevronRight className="h-3 w-3 md:h-3.5 md:w-3.5 text-black/30 flex-shrink-0" />
            <button 
              onClick={() => onNavigate('shop-women')}
              className="text-black/60 hover:text-[#3B9EFF] transition-colors whitespace-nowrap active:scale-95"
            >
              Product
            </button>
            <ChevronRight className="h-3 w-3 md:h-3.5 md:w-3.5 text-black/30 flex-shrink-0" />
            <span className="text-black truncate max-w-[150px] md:max-w-[300px]">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 pb-24 lg:pb-6">
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Left Column - Image Gallery */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-3 md:p-6">
              {/* Mobile: Swipeable Main Image with Dots */}
              <div className="md:hidden">
                <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-3">
                  <img 
                    src={productImages[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Badges */}
                  {discount > 0 && (
                    <Badge className="absolute top-3 left-3 bg-red-500 text-white border-0 shadow-lg px-3 py-1.5">
                      <span style={{ fontWeight: 700 }}>{discount}% off</span>
                    </Badge>
                  )}

                  {/* Action Buttons - Mobile */}
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button
                      onClick={handleToggleWishlist}
                      className="w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                    >
                      <Heart className={`h-5 w-5 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-black/70'}`} />
                    </button>
                    <button
                      onClick={() => toast.info('Share feature coming soon!')}
                      className="w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                    >
                      <Share2 className="h-5 w-5 text-black/70" />
                    </button>
                  </div>

                  {/* Navigation Arrows - Mobile */}
                  <button
                    onClick={() => setSelectedImage((selectedImage - 1 + productImages.length) % productImages.length)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                  >
                    <ArrowLeft className="h-5 w-5 text-black/70" />
                  </button>
                  <button
                    onClick={() => setSelectedImage((selectedImage + 1) % productImages.length)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                  >
                    <ArrowRight className="h-5 w-5 text-black/70" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs" style={{ fontWeight: 600 }}>
                    {selectedImage + 1} / {productImages.length}
                  </div>
                </div>

                {/* Horizontal Thumbnails - Mobile */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {productImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`flex-shrink-0 w-16 h-16 bg-gray-50 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === idx 
                          ? 'border-[#3B9EFF]' 
                          : 'border-transparent'
                      }`}
                    >
                      <img 
                        src={img}
                        alt={`View ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop: Vertical Thumbnails Layout */}
              <div className="hidden md:flex gap-4">
                {/* Vertical Thumbnails */}
                <div className="flex flex-col gap-3 w-20">
                  {productImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`aspect-square bg-gray-50 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === idx 
                          ? 'border-[#3B9EFF]' 
                          : 'border-transparent hover:border-black/20'
                      }`}
                    >
                      <img 
                        src={img}
                        alt={`View ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                {/* Main Image */}
                <div className="flex-1">
                  <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden">
                    <img 
                      src={productImages[selectedImage]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badges */}
                    {discount > 0 && (
                      <Badge className="absolute top-4 left-4 bg-red-500 text-white border-0 shadow-lg px-3 py-1.5">
                        <span style={{ fontWeight: 700 }}>{discount}% off</span>
                      </Badge>
                    )}

                    {/* Action Buttons */}
                    <div className="absolute top-4 right-4 flex gap-2">
                      <button
                        onClick={handleToggleWishlist}
                        className="w-11 h-11 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      >
                        <Heart className={`h-5 w-5 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-black/70'}`} />
                      </button>
                      <button
                        onClick={() => toast.info('Share feature coming soon!')}
                        className="w-11 h-11 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                      >
                        <Share2 className="h-5 w-5 text-black/70" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Partner Store Card - BeliBeli Style */}
            {partner && (
              <div className="hidden bg-white rounded-2xl p-6 mt-4 border-2 border-black/5 hover:border-[#3B9EFF]/30 transition-all">
                <p className="text-xs text-black/50 uppercase tracking-wider mb-4" style={{ fontWeight: 700 }}>Partner Store</p>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#92400e] to-[#fbbf24] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Store className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <button
                        onClick={() => onNavigate('brand', { slug: 'sejauh-mata-memandang' })}
                        className="text-black hover:text-[#3B9EFF] transition-colors" 
                        style={{ fontWeight: 800, fontSize: '1.125rem' }}
                      >
                        Sejauh Mata Memandang
                      </button>
                      <Badge className="bg-[#3B9EFF] text-white border-0 shadow-sm">
                        <Check className="h-3 w-3 mr-1" />
                        Partner
                      </Badge>
                    </div>
                    <p className="text-sm text-black/60 mb-4 flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      Jakarta & Yogyakarta
                    </p>

                    {/* Store Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-5">
                      <div className="text-center p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Star className="h-4 w-4 fill-[#BFFF00] text-[#BFFF00]" />
                          <p style={{ fontWeight: 800 }}>5.0</p>
                        </div>
                        <p className="text-xs text-black/50">Store Rating</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-xl">
                        <p style={{ fontWeight: 800 }} className="mb-1">180+</p>
                        <p className="text-xs text-black/50">Products</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-xl">
                        <p style={{ fontWeight: 800 }} className="mb-1">4.2K</p>
                        <p className="text-xs text-black/50">Followers</p>
                      </div>
                    </div>

                    <Button 
                      size="sm"
                      onClick={() => onNavigate('brand', { slug: 'sejauh-mata-memandang' })}
                      className="w-full bg-[#92400e] hover:bg-[#92400e]/90 text-white shadow-sm"
                    >
                      <Store className="mr-2 h-4 w-4" />
                      Visit Store
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Product Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-4 md:p-6 lg:sticky lg:top-6">
              {/* Title & Brand */}
              <div className="mb-4">
                <button 
                  onClick={() => onNavigate('brand', { slug: product.brandSlug })}
                  className="text-[#3B9EFF] hover:text-[#3B9EFF]/80 transition-colors mb-2 inline-block active:scale-95" 
                  style={{ fontWeight: 600, fontSize: '0.875rem' }}
                >
                  {product.brand}
                </button>
                <h1 
                  className="text-black mb-3" 
                  style={{ fontSize: '1.25rem', fontWeight: 800, lineHeight: 1.2 }}
                >
                  {product.name}
                </h1>
                
                {/* Rating & Reviews - Mobile Optimized */}
                <div className="flex items-center gap-2 md:gap-3 mb-2 flex-wrap">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-[#BFFF00] text-[#BFFF00]" />
                    <span style={{ fontWeight: 700 }}>4.9</span>
                  </div>
                  <Separator orientation="vertical" className="h-4 hidden sm:block" />
                  <button 
                    onClick={handleSeeAllReviews}
                    className="text-sm text-black/60 hover:text-[#3B9EFF] active:scale-95 transition-transform"
                  >
                    188 Reviews
                  </button>
                  <Separator orientation="vertical" className="h-4 hidden sm:block" />
                  <span className="text-sm text-black/60">523 Sold</span>
                </div>
              </div>

              <Separator className="my-4" />

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-black" style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1 }}>
                    Rp{(product.price / 1000).toFixed(0)}K
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-black/40 line-through" style={{ fontSize: '1rem' }}>
                        Rp{(product.originalPrice / 1000).toFixed(0)}K
                      </span>
                      <Badge className="bg-red-500 text-white border-0">
                        {discount}% off
                      </Badge>
                    </>
                  )}
                </div>
              </div>

              {/* Eco Points */}
              <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/50 border border-emerald-200/50 rounded-xl p-3 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-emerald-600" />
                  <div className="flex-1">
                    <p className="text-sm text-emerald-700" style={{ fontWeight: 700 }}>
                      Earn +{ecoPoints} Eco Points
                    </p>
                    <p className="text-xs text-emerald-600/80">
                      Use for discounts or donations
                    </p>
                  </div>
                </div>
              </div>

              <Separator className="my-4" />

              {/* Color/Condition */}
              <div className="mb-4">
                <p className="text-sm text-black/60 mb-2">Condition</p>
                <div className="flex gap-2">
                  <Badge 
                    className={`${
                      product.condition === 'repurposed'
                        ? 'bg-[#BFFF00] text-black'
                        : product.condition === 'new'
                        ? 'bg-[#3B9EFF] text-white'
                        : 'bg-emerald-500 text-white'
                    } border-0 px-4 py-2 capitalize cursor-pointer`}
                    style={{ fontWeight: 700 }}
                  >
                    {product.condition}
                  </Badge>
                  <Badge 
                    className="bg-gray-100 text-black/60 border-0 px-4 py-2 capitalize"
                    style={{ fontWeight: 600 }}
                  >
                    {product.color}
                  </Badge>
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-black/60" style={{ fontWeight: 600 }}>Select Size</p>
                  <button 
                    onClick={() => toast.info('Size guide coming soon!')}
                    className="text-sm text-[#3B9EFF] hover:underline active:scale-95 transition-transform" 
                    style={{ fontWeight: 600 }}
                  >
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.size.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[56px] px-4 py-3 border-2 rounded-lg transition-all active:scale-95 ${
                        selectedSize === size
                          ? 'border-[#3B9EFF] bg-[#3B9EFF]/5'
                          : 'border-black/10 hover:border-black/30'
                      }`}
                      style={{ fontWeight: 700 }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {!selectedSize && (
                  <p className="text-xs text-red-500 mt-2">Please select a size</p>
                )}
              </div>

              <Separator className="my-4" />

              {/* Action Buttons - Mobile Optimized */}
              <div className="space-y-2.5 mb-4">
                <Button 
                  size="lg" 
                  className="w-full bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white h-12 md:h-14 active:scale-[0.98] transition-transform"
                  disabled={!selectedSize}
                  onClick={() => {
                    if (selectedSize) {
                      handleAddToCart();
                      onNavigate('checkout');
                    }
                  }}
                  style={{ fontWeight: 700 }}
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Buy Now
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline"
                  className="w-full border-2 border-[#3B9EFF] text-[#3B9EFF] hover:bg-[#3B9EFF]/5 h-12 md:h-14 active:scale-[0.98] transition-transform"
                  disabled={!selectedSize}
                  onClick={handleAddToCart}
                  style={{ fontWeight: 700 }}
                >
                  Add to Bag
                </Button>
              </div>

              {/* Quick Actions - Mobile Optimized */}
              <div className="grid grid-cols-3 gap-2">
                <Button 
                  size="sm"
                  variant="ghost"
                  className="border border-black/10 hover:bg-black/5 h-11 active:scale-95 transition-transform"
                  onClick={() => toast.info('Chat feature coming soon!')}
                >
                  <MessageCircle className="h-5 w-5" />
                </Button>
                <Button 
                  size="sm"
                  variant="ghost"
                  className="border border-black/10 hover:bg-black/5 h-11 active:scale-95 transition-transform"
                  onClick={handleToggleWishlist}
                >
                  <Heart className={`h-5 w-5 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button 
                  size="sm"
                  variant="ghost"
                  className="border border-black/10 hover:bg-black/5 h-11 active:scale-95 transition-transform"
                  onClick={() => toast.info('Share feature coming soon!')}
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Left - Product Details & Reviews */}
          <div className="lg:col-span-2 space-y-4">
            {/* Product Details Tabs - Mobile Optimized */}
            <div className="bg-white rounded-2xl overflow-hidden" ref={tabsRef}>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="border-b border-black/5 px-3 md:px-6 overflow-x-auto scrollbar-hide">
                  <TabsList className="w-full justify-start h-auto p-0 bg-transparent gap-4 md:gap-6">
                    <TabsTrigger 
                      value="styling"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#3B9EFF] data-[state=active]:bg-transparent pb-3 px-0 whitespace-nowrap"
                      style={{ fontWeight: 700, fontSize: '0.875rem' }}
                    >
                      Styling Ideas
                    </TabsTrigger>
                    <TabsTrigger 
                      value="description"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#3B9EFF] data-[state=active]:bg-transparent pb-3 px-0 whitespace-nowrap"
                      style={{ fontWeight: 700, fontSize: '0.875rem' }}
                    >
                      Description
                    </TabsTrigger>
                    <TabsTrigger 
                      value="review"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#3B9EFF] data-[state=active]:bg-transparent pb-3 px-0 whitespace-nowrap"
                      style={{ fontWeight: 700, fontSize: '0.875rem' }}
                    >
                      Reviews
                    </TabsTrigger>
                  </TabsList>
                </div>
                
                <div className="p-4 md:p-6">
                  <TabsContent value="description" className="mt-0">
                    <div>
                      <h3 className="text-black mb-3" style={{ fontWeight: 800 }}>Product Details</h3>
                      <p className="text-black/70 leading-relaxed mb-6">{product.description}</p>
                      
                      {/* Specifications */}
                      <div className="space-y-3">
                        {[
                          { label: 'Package Dimensions', value: '27.3 x 24.8 x 4.9 cm; 180 g' },
                          { label: 'Specification', value: product.material },
                          { label: 'Date First Available', value: 'August 08, 2023' },
                          { label: 'Department', value: product.category }
                        ].map((item, idx) => (
                          <div key={idx} className="grid grid-cols-3 gap-4">
                            <span className="text-sm text-black/60">{item.label}</span>
                            <span className="text-sm text-black col-span-2" style={{ fontWeight: 600 }}>{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="styling" className="mt-0">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-black" style={{ fontWeight: 800 }}>Styling Ideas</h3>
                        <button 
                          className="text-sm text-[#3B9EFF] hover:underline" 
                          style={{ fontWeight: 600 }}
                          onClick={() => toast.info('See more coming soon!')}
                        >
                          See more
                        </button>
                      </div>
                      
                      {/* Horizontal Scrollable Cards */}
                      <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
                        {relatedProducts.map((relatedProduct, index) => (
                          <div 
                            key={relatedProduct.id}
                            className="flex-shrink-0 w-[180px]"
                          >
                            <div className="relative group">
                              <div 
                                className="aspect-square bg-gray-50 rounded-xl overflow-hidden cursor-pointer mb-3 border border-black/5"
                                onClick={() => onNavigate('product', { id: relatedProduct.id })}
                              >
                                <img 
                                  src={relatedProduct.image}
                                  alt={relatedProduct.name}
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                              </div>
                              
                              {/* Plus Button - Show on first item or when not in bundle */}
                              {!isInBundle(relatedProduct.id) && (
                                <button
                                  onClick={() => {
                                    // Use the first available size
                                    const defaultSize = relatedProduct.size[0];
                                    addToBundle(relatedProduct, defaultSize);
                                    toast.success('Added to styling bundle!', {
                                      description: `${relatedProduct.name} added to your bundle.`,
                                    });
                                  }}
                                  className="absolute top-2 right-2 w-8 h-8 bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
                                >
                                  <span style={{ fontWeight: 700, fontSize: '1.25rem', lineHeight: 1 }}>+</span>
                                </button>
                              )}
                              
                              {/* Check Mark - Show when in bundle */}
                              {isInBundle(relatedProduct.id) && (
                                <div className="absolute top-2 right-2 w-8 h-8 bg-[#BFFF00] text-black rounded-full flex items-center justify-center shadow-lg">
                                  <Check className="h-5 w-5" />
                                </div>
                              )}
                            </div>
                            
                            {/* Product Info */}
                            <div>
                              <p 
                                className="text-sm text-black mb-1 line-clamp-2 cursor-pointer hover:text-[#3B9EFF]" 
                                style={{ fontWeight: 600 }}
                                onClick={() => onNavigate('product', { id: relatedProduct.id })}
                              >
                                {relatedProduct.name}
                              </p>
                              <p className="text-black" style={{ fontWeight: 800 }}>
                                Rp{(relatedProduct.price / 1000).toFixed(0)}K
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Bundle Summary - Show when items in bundle */}
                      {bundleItems.length > 0 && (
                        <div className="mt-6 p-4 bg-gradient-to-r from-[#E6F4FF] to-[#E6F4FF]/50 rounded-xl border border-[#3B9EFF]/20">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="text-sm text-black/60 mb-1">Bundle Total ({bundleItems.length} items)</p>
                              <p className="text-black" style={{ fontWeight: 900, fontSize: '1.5rem', lineHeight: 1 }}>
                                Rp{(getTotalPrice() / 1000).toFixed(0)}K
                              </p>
                              {getTotalSavings() > 0 && (
                                <p className="text-sm text-green-600" style={{ fontWeight: 600 }}>
                                  Save Rp{(getTotalSavings() / 1000).toFixed(0)}K
                                </p>
                              )}
                            </div>
                            <Button 
                              size="lg"
                              className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white"
                              onClick={() => {
                                bundleItems.forEach(item => {
                                  addToCart(item.product, item.size);
                                });
                                toast.success('Bundle added to cart!', {
                                  description: `${bundleItems.length} items added to your cart.`,
                                });
                              }}
                            >
                              <ShoppingBag className="mr-2 h-5 w-5" />
                              Add Bundle to Bag
                            </Button>
                          </div>
                          
                          {/* Bundle Items List */}
                          <div className="flex gap-2 overflow-x-auto pb-2">
                            {bundleItems.map(item => (
                              <div key={item.product.id} className="relative flex-shrink-0">
                                <div className="w-16 h-16 bg-white rounded-lg overflow-hidden border border-black/5">
                                  <img 
                                    src={item.product.image} 
                                    alt={item.product.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <button
                                  onClick={() => {
                                    removeFromBundle(item.product.id);
                                    toast.info('Removed from bundle');
                                  }}
                                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="review" className="mt-0">
                    <div>
                      {/* Review Header with Filters */}
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h3 className="text-black mb-1" style={{ fontWeight: 800 }}>Customer Reviews</h3>
                          <p className="text-sm text-black/60">{filteredReviews.length} reviews</p>
                        </div>
                        <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
                          <DialogTrigger asChild>
                            <Button className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white">
                              Write a Review
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[500px]">
                            <DialogHeader>
                              <DialogTitle>Write a Review</DialogTitle>
                              <DialogDescription>
                                Share your experience with {product.name}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              {/* Rating */}
                              <div className="space-y-2">
                                <Label>Your Rating</Label>
                                <div className="flex gap-2">
                                  {[1, 2, 3, 4, 5].map((rating) => (
                                    <button
                                      key={rating}
                                      type="button"
                                      onClick={() => setReviewRating(rating)}
                                      className="transition-transform hover:scale-110"
                                    >
                                      <Star 
                                        className={`h-8 w-8 ${rating <= reviewRating ? 'fill-[#BFFF00] text-[#BFFF00]' : 'text-gray-300'}`} 
                                      />
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Review Text */}
                              <div className="space-y-2">
                                <Label htmlFor="review">Your Review</Label>
                                <Textarea
                                  id="review"
                                  placeholder="Share your thoughts about this product..."
                                  value={reviewText}
                                  onChange={(e) => setReviewText(e.target.value)}
                                  rows={5}
                                  className="resize-none"
                                />
                              </div>

                              {/* Submit Button */}
                              <Button 
                                className="w-full bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white"
                                onClick={() => {
                                  if (reviewRating === 0) {
                                    toast.error('Please select a rating');
                                    return;
                                  }
                                  if (!reviewText.trim()) {
                                    toast.error('Please write a review');
                                    return;
                                  }
                                  toast.success('Review submitted!', {
                                    description: 'Thank you for your feedback!',
                                  });
                                  setReviewDialogOpen(false);
                                  setReviewRating(0);
                                  setReviewText('');
                                }}
                              >
                                Submit Review
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>

                      {/* Filters and Sort */}
                      <div className="flex items-center gap-3 mb-6 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-black/60">Filter:</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setReviewFilter('all')}
                              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                                reviewFilter === 'all'
                                  ? 'bg-[#3B9EFF] text-white'
                                  : 'bg-gray-100 text-black/70 hover:bg-gray-200'
                              }`}
                              style={{ fontWeight: 600 }}
                            >
                              All ({reviews.length})
                            </button>
                            <button
                              onClick={() => setReviewFilter('with-photos')}
                              className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1 ${
                                reviewFilter === 'with-photos'
                                  ? 'bg-[#3B9EFF] text-white'
                                  : 'bg-gray-100 text-black/70 hover:bg-gray-200'
                              }`}
                              style={{ fontWeight: 600 }}
                            >
                              <ImageIcon className="h-3.5 w-3.5" />
                              With Photos ({reviews.filter(r => r.images.length > 0).length})
                            </button>
                            <button
                              onClick={() => setReviewFilter('verified')}
                              className={`px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-1 ${
                                reviewFilter === 'verified'
                                  ? 'bg-[#3B9EFF] text-white'
                                  : 'bg-gray-100 text-black/70 hover:bg-gray-200'
                              }`}
                              style={{ fontWeight: 600 }}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Verified ({reviews.filter(r => r.verified).length})
                            </button>
                          </div>
                        </div>

                        <Separator orientation="vertical" className="h-6" />

                        <div className="flex items-center gap-2">
                          <span className="text-sm text-black/60">Sort by:</span>
                          <select
                            value={sortReviews}
                            onChange={(e) => setSortReviews(e.target.value as any)}
                            className="px-3 py-1.5 rounded-lg text-sm bg-gray-100 border-0 cursor-pointer"
                            style={{ fontWeight: 600 }}
                          >
                            <option value="recent">Most Recent</option>
                            <option value="helpful">Most Helpful</option>
                            <option value="rating">Highest Rating</option>
                          </select>
                        </div>
                      </div>

                      {/* Review List */}
                      <div className="space-y-6">
                        {sortedReviews.map((review) => (
                          <div key={review.id} className="border border-black/5 rounded-xl p-5 hover:border-[#3B9EFF]/30 transition-all">
                            {/* Review Header */}
                            <div className="flex items-start gap-4 mb-4">
                              <Avatar className="w-12 h-12">
                                <AvatarImage src={review.avatar} alt={review.name} />
                                <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <p style={{ fontWeight: 700 }}>{review.name}</p>
                                  {review.verified && (
                                    <Badge className="bg-[#BFFF00] text-black border-0 px-2 py-0.5 text-xs">
                                      <CheckCircle2 className="h-3 w-3 mr-1" />
                                      Verified Purchase
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                      <Star 
                                        key={i} 
                                        className={`h-4 w-4 ${i < review.rating ? 'fill-[#BFFF00] text-[#BFFF00]' : 'text-gray-300'}`} 
                                      />
                                    ))}
                                  </div>
                                  <span className="text-sm text-black/50">{review.date}</span>
                                </div>
                              </div>
                            </div>

                            {/* Review Text */}
                            <p className="text-black/80 leading-relaxed mb-4">{review.text}</p>

                            {/* Review Images */}
                            {review.images.length > 0 && (
                              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                                {review.images.map((image, idx) => (
                                  <div 
                                    key={idx}
                                    className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                                  >
                                    <img 
                                      src={image} 
                                      alt={`Review ${idx + 1}`}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Review Actions */}
                            <div className="flex items-center gap-4 pt-3 border-t border-black/5">
                              <button 
                                className="flex items-center gap-2 text-sm text-black/60 hover:text-[#3B9EFF] transition-colors"
                                onClick={() => toast.info('Helpful vote feature coming soon!')}
                              >
                                <ThumbsUp className="h-4 w-4" />
                                <span style={{ fontWeight: 600 }}>Helpful ({review.helpful})</span>
                              </button>
                              <button 
                                className="text-sm text-black/60 hover:text-[#3B9EFF] transition-colors"
                                onClick={() => toast.info('Report feature coming soon!')}
                                style={{ fontWeight: 600 }}
                              >
                                <Flag className="h-4 w-4 inline mr-1" />
                                Report
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Load More Button */}
                      <div className="text-center mt-6">
                        <Button 
                          variant="outline"
                          className="border-[#3B9EFF] text-[#3B9EFF] hover:bg-[#3B9EFF]/5"
                          onClick={() => toast.info('Load more coming soon!')}
                        >
                          Load More Reviews
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </div>

            {/* Environmental Impact */}
            <div className="bg-gradient-to-br from-black to-black/95 text-white rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-[#BFFF00] rounded-xl flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-black" />
                </div>
                <div>
                  <h3 className="text-[#BFFF00] mb-1" style={{ fontWeight: 800 }}>
                    Environmental Impact
                  </h3>
                  <p className="text-white/70 text-sm">By choosing pre-loved fashion</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm">
                  <Droplets className="h-6 w-6 text-[#BFFF00] mx-auto mb-2" />
                  <p className="text-white mb-1" style={{ fontSize: '1.25rem', fontWeight: 900, lineHeight: 1 }}>
                    {product.ecoImpact.waterSaved}L
                  </p>
                  <p className="text-xs text-white/70">Water Saved</p>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm">
                  <Leaf className="h-6 w-6 text-[#BFFF00] mx-auto mb-2" />
                  <p className="text-white mb-1" style={{ fontSize: '1.25rem', fontWeight: 900, lineHeight: 1 }}>
                    {product.ecoImpact.co2Reduced}kg
                  </p>
                  <p className="text-xs text-white/70">CO₂ Reduced</p>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm">
                  <RefreshCcw className="h-6 w-6 text-[#BFFF00] mx-auto mb-2" />
                  <p className="text-white mb-1" style={{ fontSize: '1.25rem', fontWeight: 900, lineHeight: 1 }}>
                    100%
                  </p>
                  <p className="text-xs text-white/70">Circular</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Reviews Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 sticky top-6">
              <h3 className="text-black mb-4" style={{ fontWeight: 800 }}>Customer Reviews</h3>
              
              {/* Rating Summary */}
              <div 
                className="text-center mb-6 p-6 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={handleSeeAllReviews}
              >
                <div className="text-black mb-2" style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>
                  4.9
                </div>
                <div className="flex justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#BFFF00] text-[#BFFF00]" />
                  ))}
                </div>
                <p className="text-sm text-black/60">Based on 188 reviews</p>
              </div>

              {/* Rating Bars */}
              <div className="space-y-2 mb-6">
                {[
                  { stars: 5, count: 158, percentage: 84 },
                  { stars: 4, count: 23, percentage: 12 },
                  { stars: 3, count: 5, percentage: 3 },
                  { stars: 2, count: 1, percentage: 1 },
                  { stars: 1, count: 1, percentage: 0 }
                ].map((item) => (
                  <div 
                    key={item.stars} 
                    className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 -mx-2 px-2 py-1 rounded transition-colors"
                    onClick={() => handleRatingBarClick(item.stars)}
                  >
                    <span className="text-sm w-3">{item.stars}</span>
                    <Star className="h-3 w-3 fill-[#BFFF00] text-[#BFFF00]" />
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#BFFF00]" 
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-black/60 w-8 text-right">{item.count}</span>
                  </div>
                ))}
              </div>

              {/* Sample Reviews */}
              <div className="space-y-4">
                {[
                  {
                    name: 'Sarah M.',
                    date: '12 Jun 2023',
                    rating: 5,
                    text: 'Great quality! Exactly as described. The item arrived in perfect condition.'
                  },
                  {
                    name: 'Dina K.',
                    date: '08 Jun 2023',
                    rating: 5,
                    text: 'Love this piece! Very satisfied with my purchase. Highly recommended!'
                  }
                ].map((review, idx) => (
                  <div 
                    key={idx} 
                    className="border-t border-black/5 pt-4 first:border-0 first:pt-0 cursor-pointer hover:bg-gray-50/50 -mx-2 px-2 py-2 rounded-lg transition-colors"
                    onClick={handleSeeAllReviews}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p style={{ fontWeight: 700, fontSize: '0.875rem' }}>{review.name}</p>
                        <p className="text-xs text-black/50">{review.date}</p>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-3 w-3 ${i < review.rating ? 'fill-[#BFFF00] text-[#BFFF00]' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-black/70 leading-relaxed">{review.text}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <button 
                        className="flex items-center gap-1 text-xs text-black/50 hover:text-[#3B9EFF]"
                        onClick={(e) => {
                          e.stopPropagation();
                          toast.info('Helpful vote feature coming soon!');
                        }}
                      >
                        <ThumbsUp className="h-3 w-3" />
                        <span>16</span>
                      </button>
                      <button 
                        className="text-xs text-black/50 hover:text-[#3B9EFF]"
                        onClick={(e) => {
                          e.stopPropagation();
                          toast.info('Reply feature coming soon!');
                        }}
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <Button 
                variant="outline" 
                className="w-full mt-6 border-[#3B9EFF] text-[#3B9EFF] hover:bg-[#3B9EFF]/5"
                onClick={handleSeeAllReviews}
              >
                See All Reviews
              </Button>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'On orders over Rp500K' },
            { icon: RefreshCcw, title: '7-Day Returns', desc: 'Easy return policy' },
            { icon: Shield, title: 'Authenticated', desc: '100% genuine items' }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-[#E6F4FF] rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="h-6 w-6 text-[#3B9EFF]" />
                </div>
                <p className="text-black mb-1" style={{ fontWeight: 700 }}>{item.title}</p>
                <p className="text-sm text-black/60">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="bg-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-black" style={{ fontSize: '1.5rem', fontWeight: 900 }}>
                You May Also Like
              </h2>
              <Button 
                variant="ghost"
                onClick={() => onNavigate('brand', { slug: product.brandSlug })}
                className="text-[#3B9EFF] hover:text-[#3B9EFF]/80"
              >
                See more
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {relatedProducts.map((relatedProduct) => {
                const relatedInWishlist = isInWishlist(relatedProduct.id);
                const relatedDiscount = relatedProduct.originalPrice 
                  ? Math.round((1 - relatedProduct.price / relatedProduct.originalPrice) * 100) 
                  : 0;
                return (
                  <Card 
                    key={relatedProduct.id}
                    className="group cursor-pointer overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all bg-white active:scale-95"
                    onClick={() => {
                      onNavigate('product', { id: relatedProduct.id });
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <div className="aspect-square bg-gray-50 overflow-hidden relative rounded-t-lg">
                      <img 
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      {relatedDiscount > 0 && (
                        <Badge className="absolute top-2 left-2 bg-red-500 text-white border-0 shadow-lg text-xs px-2 py-1">
                          -{relatedDiscount}%
                        </Badge>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(relatedProduct);
                          toast.success(relatedInWishlist ? 'Removed from favourites' : 'Added to favourites');
                        }}
                        className="absolute top-2 right-2 w-8 h-8 md:w-9 md:h-9 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg active:scale-95 md:hover:scale-110 transition-transform"
                      >
                        <Heart className={`h-4 w-4 ${relatedInWishlist ? 'fill-red-500 text-red-500' : 'text-black/70'}`} />
                      </button>
                    </div>
                    <div className="p-3 md:p-4">
                      <p className="text-xs text-[#3B9EFF] mb-1" style={{ fontWeight: 700 }}>
                        {relatedProduct.brand}
                      </p>
                      <h4 className="text-black mb-2 line-clamp-2" style={{ fontWeight: 600, fontSize: '0.8125rem' }}>
                        {relatedProduct.name}
                      </h4>
                      <div className="flex items-baseline gap-2">
                        <span className="text-black" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                          Rp{(relatedProduct.price / 1000).toFixed(0)}K
                        </span>
                        {relatedProduct.originalPrice && (
                          <span className="text-xs text-black/40 line-through">
                            Rp{(relatedProduct.originalPrice / 1000).toFixed(0)}K
                          </span>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Mobile Bottom Bar - Only on small screens */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-black/10 p-4 shadow-lg z-50">
        <div className="flex items-center gap-3">
          {/* Price Info */}
          <div className="flex-1">
            <p className="text-xs text-black/60 mb-1">Total Price</p>
            <p className="text-black" style={{ fontSize: '1.25rem', fontWeight: 900, lineHeight: 1 }}>
              Rp{(product.price / 1000).toFixed(0)}K
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#3B9EFF] text-[#3B9EFF] hover:bg-[#3B9EFF]/5 px-4 active:scale-95 transition-transform"
              onClick={handleAddToCart}
              disabled={!selectedSize}
            >
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              className="bg-[#3B9EFF] hover:bg-[#3B9EFF]/90 text-white px-6 active:scale-95 transition-transform"
              onClick={() => {
                if (selectedSize) {
                  handleAddToCart();
                  onNavigate('checkout');
                } else {
                  toast.error('Please select a size');
                }
              }}
              style={{ fontWeight: 700 }}
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
