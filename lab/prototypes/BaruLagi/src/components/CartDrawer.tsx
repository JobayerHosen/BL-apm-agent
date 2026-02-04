import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { useCart } from '../lib/cart-context';
import { X, Plus, Minus, ShoppingBag, Leaf, Sparkles, ArrowRight, Trash2 } from 'lucide-react';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

export function CartDrawer({ open, onClose, onNavigate }: CartDrawerProps) {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice, totalEcoPoints } = useCart();

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
        {/* Header - Bold Design */}
        <SheetHeader className="px-6 pt-6 pb-4 border-b-2 border-black/10">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-3 m-0">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.01em' }}>
                  YOUR CART
                </h2>
                <p className="text-black/60 mt-1" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </p>
              </div>
            </SheetTitle>
          </div>
          <SheetDescription className="sr-only">
            Review and manage your shopping cart items
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-16 px-6">
            <div className="w-24 h-24 bg-black/5 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="h-12 w-12 text-black/20" />
            </div>
            <h3 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.01em' }}>
              YOUR CART IS EMPTY
            </h3>
            <p className="text-black/60 mb-8 leading-relaxed" style={{ fontSize: '1rem', fontWeight: 500 }}>
              Start shopping to add items to your cart<br />
              and earn eco points with every purchase
            </p>
            <Button 
              onClick={() => {
                onClose();
                onNavigate('shop-women');
              }}
              className="bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 h-12 px-8 rounded-xl shadow-lg"
              style={{ fontWeight: 800 }}
            >
              START SHOPPING
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        ) : (
          <>
            {/* Eco Points Banner - Enhanced */}
            <div className="mx-6 mt-4">
              <div className="bg-gradient-to-br from-[#BFFF00] to-[#a3d600] rounded-2xl p-5 shadow-lg border-2 border-[#BFFF00]/50">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-black/10 rounded-lg flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-black" />
                  </div>
                  <span className="text-black uppercase tracking-wide" style={{ fontSize: '0.75rem', fontWeight: 800 }}>
                    ECO POINTS EARNED
                  </span>
                </div>
                <p className="text-black mb-1" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.02em' }}>
                  {totalEcoPoints} <span style={{ fontSize: '1.25rem' }}>PTS</span>
                </p>
                <p className="text-black/70" style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                  Use points for discounts on future purchases
                </p>
              </div>
            </div>

            {/* Cart Items - Enhanced Cards */}
            <div className="flex-1 overflow-auto px-6 py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div 
                    key={`${item.id}-${item.selectedSize}`} 
                    className="bg-white border-2 border-black/10 rounded-2xl p-4 hover:border-black/20 transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <div className="w-24 h-28 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 border-2 border-black/5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex-1 min-w-0">
                            <h4 className="line-clamp-2 mb-1" style={{ fontSize: '0.9375rem', fontWeight: 700, lineHeight: 1.3 }}>
                              {item.name}
                            </h4>
                            <p className="text-black/60" style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                              {item.brand}
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-8 h-8 flex items-center justify-center text-black/40 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Badges */}
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="outline" className="border-black/30 rounded-lg" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                            Size {item.selectedSize}
                          </Badge>
                          {item.sustainabilityScore >= 90 && (
                            <Badge className="bg-emerald-100 text-emerald-800 border-0 rounded-lg" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                              <Leaf className="h-3 w-3 mr-1" />
                              Eco
                            </Badge>
                          )}
                        </div>

                        {/* Price and Quantity */}
                        <div className="flex items-center justify-between mt-auto">
                          <p className="text-black" style={{ fontSize: '1.125rem', fontWeight: 800, letterSpacing: '-0.01em' }}>
                            Rp{item.price.toLocaleString()}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 bg-black/5 rounded-xl p-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center bg-white border-2 border-black/10 rounded-lg hover:bg-black hover:text-white hover:border-black transition-all shadow-sm"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center" style={{ fontSize: '0.9375rem', fontWeight: 800 }}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center bg-white border-2 border-black/10 rounded-lg hover:bg-black hover:text-white hover:border-black transition-all shadow-sm"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Checkout Section - Enhanced */}
            <div className="border-t-2 border-black/10 p-6 bg-gray-50 space-y-4">
              {/* Order Summary */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-black/70" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    Subtotal
                  </span>
                  <span className="text-black" style={{ fontSize: '0.9375rem', fontWeight: 700 }}>
                    Rp{totalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-black/70" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    Shipping
                  </span>
                  <span className="text-black/60" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                    Calculated at checkout
                  </span>
                </div>
              </div>

              <Separator className="bg-black/10" />

              {/* Total */}
              <div className="flex justify-between items-center py-2">
                <span className="text-black uppercase tracking-wide" style={{ fontSize: '1rem', fontWeight: 800 }}>
                  TOTAL
                </span>
                <span className="text-black" style={{ fontSize: '1.75rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.02em' }}>
                  Rp{totalPrice.toLocaleString()}
                </span>
              </div>

              {/* Buttons */}
              <div className="space-y-3 pt-2">
                <Button 
                  className="w-full bg-black text-white hover:bg-black/90 h-14 rounded-xl shadow-lg hover:shadow-xl transition-all"
                  onClick={() => {
                    onClose();
                    onNavigate('checkout');
                  }}
                  style={{ fontWeight: 900, fontSize: '1rem', letterSpacing: '0.02em' }}
                >
                  CHECKOUT NOW
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <Button 
                  variant="outline"
                  className="w-full border-2 border-black/20 hover:bg-black/5 h-12 rounded-xl"
                  onClick={onClose}
                  style={{ fontWeight: 800, fontSize: '0.9375rem' }}
                >
                  Continue Shopping
                </Button>
              </div>

              {/* Free Shipping Notice */}
              {totalPrice < 500000 && (
                <div className="bg-blue-50 border-2 border-[#3B9EFF]/20 rounded-xl p-4 text-center">
                  <p className="text-[#3B9EFF]" style={{ fontSize: '0.8125rem', fontWeight: 700 }}>
                    Add Rp{(500000 - totalPrice).toLocaleString()} more for FREE shipping! 🚚
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
