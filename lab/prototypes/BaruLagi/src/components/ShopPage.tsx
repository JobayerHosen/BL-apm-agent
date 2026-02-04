import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Heart, Star, SlidersHorizontal, TrendingUp, Leaf } from 'lucide-react';
import { products } from '../lib/data';

interface ShopPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function ShopPage({ onNavigate }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const categories = [
    { id: 'all', name: 'All' },
    { id: 'tops', name: 'Tops' },
    { id: 'bottoms', name: 'Bottoms' },
    { id: 'dresses', name: 'Dresses' },
    { id: 'outerwear', name: 'Jackets' },
    { id: 'accessories', name: 'Accessories' },
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-[#BFFF00] py-3">
        <div className="container mx-auto px-4">
          <p className="text-center text-black text-sm md:text-base">
            Free Shipping on Orders Over Rp 250,000 • 7-Day Returns
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>
            Shop
          </h1>
          <p className="text-black/60">
            Quality pieces from Indonesia's top brands
          </p>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full transition-all whitespace-nowrap text-sm ${
                  selectedCategory === cat.id
                    ? 'bg-black text-white'
                    : 'bg-white border border-black/10 text-black hover:border-black/30'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/10">
          <div className="flex items-center gap-2 overflow-x-auto">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-black/60 hover:text-black hover:bg-black/5"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="text-black/60 hover:text-black hover:bg-black/5"
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Popular
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="text-black/60 hover:text-black hover:bg-black/5"
            >
              <Star className="h-4 w-4 mr-2" />
              Top Rated
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="text-black/60 hover:text-black hover:bg-black/5"
            >
              <Leaf className="h-4 w-4 mr-2" />
              Sustainable
            </Button>
          </div>
          <p className="text-sm text-black/60 hidden md:block">
            {filteredProducts.length} items
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer overflow-hidden border border-black/10 hover:border-black/30 hover:shadow-lg transition-all bg-white"
              onClick={() => onNavigate('product', { id: product.id })}
            >
              <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Heart Button */}
                <button
                  className="absolute top-3 right-3 bg-white p-2 rounded-full hover:bg-[#3B9EFF] transition-all"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <Heart className="h-4 w-4" />
                </button>
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {product.originalPrice && (
                    <Badge className="bg-black text-white border-0 text-xs px-2 py-0.5">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </Badge>
                  )}
                  {product.sustainabilityScore >= 90 && (
                    <Badge className="bg-white text-black border-0 text-xs px-2 py-0.5">
                      Eco
                    </Badge>
                  )}
                  {product.condition === 'repurposed' && (
                    <Badge className="bg-white text-black border-0 text-xs px-2 py-0.5">
                      Upcycled
                    </Badge>
                  )}
                </div>
              </div>

              <div className="p-4">
                <p className="text-xs text-black/50 mb-1 uppercase tracking-wide">{product.brand}</p>
                <h4 className="text-sm mb-3 line-clamp-2 min-h-[40px]">{product.name}</h4>
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${i < 4 ? 'fill-black text-black' : 'fill-gray-200 text-gray-200'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-black/50">(124)</span>
                </div>

                {/* Price */}
                <div className="space-y-0.5">
                  {product.originalPrice && (
                    <p className="text-xs text-black/40 line-through">
                      Rp {product.originalPrice.toLocaleString()}
                    </p>
                  )}
                  <p className="text-base text-black" style={{ fontWeight: 700 }}>
                    Rp {product.price.toLocaleString()}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button 
            size="lg"
            variant="outline"
            className="min-w-[200px] border-black/20 hover:bg-black hover:text-white"
          >
            Load More
          </Button>
        </div>
      </div>
    </div>
  );
}
