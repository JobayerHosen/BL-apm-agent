import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Heart, Leaf, ShoppingBag, X } from 'lucide-react';
import { useWishlist } from '../lib/wishlist-context';
import { useCart } from '../lib/cart-context';
import { toast } from 'sonner@2.0.3';

interface FavouritesPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function FavouritesPage({ onNavigate }: FavouritesPageProps) {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      brand: product.brand,
      size: product.size[0],
      quantity: 1,
    });
    toast.success('Added to cart!', {
      description: `${product.name} has been added to your cart.`
    });
  };

  const handleRemove = (productId: string) => {
    removeFromWishlist(productId);
    toast.success('Removed from favourites');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-black/10 bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="h-7 w-7 text-[#3B9EFF] fill-[#3B9EFF]" />
            <h1 className="text-black" style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
              My Favourites
            </h1>
          </div>
          <p className="text-black/60">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>
      </div>

      {/* Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {wishlist.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {wishlist.map((product) => {
                const ecoPoints = Math.floor(product.sustainabilityScore / 10);
                
                return (
                  <Card 
                    key={product.id}
                    className="group overflow-hidden border-black/10 bg-white relative"
                  >
                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemove(product.id)}
                      className="absolute top-2 right-2 z-20 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-red-50 transition-colors"
                    >
                      <X className="h-4 w-4 text-red-600" />
                    </button>

                    {/* Product Image */}
                    <div 
                      className="relative aspect-[3/4] overflow-hidden bg-gray-50 cursor-pointer"
                      onClick={() => onNavigate('product', { id: product.id })}
                    >
                      <img 
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Eco Score Badge */}
                      {product.sustainabilityScore >= 85 && (
                        <Badge className="absolute top-2 left-2 bg-green-100 text-green-800 border-0">
                          <Leaf className="h-3 w-3 mr-1" />
                          Eco {product.sustainabilityScore}%
                        </Badge>
                      )}
                      
                      {/* Condition Badge */}
                      {product.condition === 'repurposed' && (
                        <Badge className="absolute bottom-2 left-2 bg-[#BFFF00] text-black border-0">
                          Repurposed
                        </Badge>
                      )}
                    </div>
                    
                    {/* Product Info */}
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="text-xs text-black/50 uppercase tracking-wide mb-1">
                            {product.brand}
                          </p>
                          <h4 
                            className="line-clamp-1 mb-1 cursor-pointer hover:text-black/70"
                            style={{ fontWeight: 500 }}
                            onClick={() => onNavigate('product', { id: product.id })}
                          >
                            {product.name}
                          </h4>
                        </div>
                        {/* Eco Points */}
                        <div className="ml-2 flex items-center gap-1 bg-green-50 px-2 py-1 rounded-md shrink-0">
                          <Leaf className="h-3 w-3 text-green-700" />
                          <span className="text-xs text-green-700" style={{ fontWeight: 600 }}>
                            +{ecoPoints}
                          </span>
                        </div>
                      </div>
                      
                      <Badge 
                        variant="outline" 
                        className="border-black/20 mb-3 text-xs"
                      >
                        {product.condition}
                      </Badge>
                      
                      <div className="flex items-baseline gap-2 mb-3">
                        <span style={{ fontSize: '1.125rem', fontWeight: 700 }}>
                          Rp {product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-black/40 line-through">
                            Rp {product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      <Button
                        size="sm"
                        className="w-full bg-black text-white hover:bg-black/90"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-10 w-10 text-black/20" />
              </div>
              <h3 className="mb-2" style={{ fontWeight: 600 }}>No favourites yet</h3>
              <p className="text-black/60 mb-6 max-w-md mx-auto">
                Start adding items to your favourites to save them for later
              </p>
              <Button 
                onClick={() => onNavigate('shop-women')}
                className="bg-black text-white hover:bg-black/90"
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Start Shopping
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
