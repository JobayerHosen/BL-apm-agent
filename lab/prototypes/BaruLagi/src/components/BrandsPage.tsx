import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { brands } from '../lib/data';
import { 
  ArrowRight, 
  Search, 
  Store, 
  TrendingUp, 
  Sparkles, 
  Award,
  CheckCircle2,
  Package,
  Star,
  Users
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../lib/language-context';

interface BrandsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function BrandsPage({ onNavigate }: BrandsPageProps) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const categories = ['All', ...new Set(brands.map(b => b.category))];
  
  const filteredBrands = brands.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         brand.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || brand.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get brand colors/gradients for visual variety
  const getBrandGradient = (index: number) => {
    const gradients = [
      'from-[#3B9EFF]/10 to-[#3B9EFF]/5',
      'from-[#BFFF00]/10 to-[#BFFF00]/5',
      'from-purple-500/10 to-purple-500/5',
      'from-pink-500/10 to-pink-500/5',
      'from-emerald-500/10 to-emerald-500/5',
      'from-orange-500/10 to-orange-500/5',
    ];
    return gradients[index % gradients.length];
  };

  const getBrandIconBg = (index: number) => {
    const colors = [
      'bg-[#3B9EFF]',
      'bg-[#BFFF00] text-black',
      'bg-purple-500',
      'bg-pink-500',
      'bg-emerald-500',
      'bg-orange-500',
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#3B9EFF] via-[#3B9EFF]/95 to-[#3B9EFF]/90 py-16 md:py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1761090617068-f1b3257d27ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcmV0YWlsJTIwc3RvcmV8ZW58MXx8fHwxNzYyNzU4MDA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Fashion retail"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#BFFF00]/20 rounded-full -translate-y-32 translate-x-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full translate-y-32 -translate-x-32 blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <Badge className="mb-6 bg-white/20 backdrop-blur-sm text-white border-white/30 px-4 py-2">
              <Store className="h-4 w-4 mr-2" />
              Trusted Fashion Partners
            </Badge>
            
            {/* Heading */}
            <h1 className="text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.1 }}>
              Indonesia's Leading
              <br />
              <span className="text-[#BFFF00]">Sustainable Brands</span>
            </h1>
            
            <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Discover authenticated pre-loved fashion from {brands.length}+ trusted Indonesian brands. 
              Quality-checked, sustainably sourced, and ready for a second life.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-6 border-t border-white/20">
              <div>
                <div className="text-white mb-1" style={{ fontSize: '2rem', fontWeight: 900 }}>
                  {brands.length}+
                </div>
                <div className="text-white/80 text-sm uppercase tracking-wide" style={{ fontWeight: 600 }}>
                  Brands
                </div>
              </div>
              <div>
                <div className="text-white mb-1" style={{ fontSize: '2rem', fontWeight: 900 }}>
                  10K+
                </div>
                <div className="text-white/80 text-sm uppercase tracking-wide" style={{ fontWeight: 600 }}>
                  Products
                </div>
              </div>
              <div>
                <div className="text-white mb-1" style={{ fontSize: '2rem', fontWeight: 900 }}>
                  100%
                </div>
                <div className="text-white/80 text-sm uppercase tracking-wide" style={{ fontWeight: 600 }}>
                  Verified
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="sticky top-16 z-30 bg-white border-b border-black/10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-black/40" />
              <Input
                type="text"
                placeholder="Search brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 border-black/10 focus:border-[#3B9EFF]"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {categories.map(category => (
                <Button
                  key={category}
                  size="sm"
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={selectedCategory === category 
                    ? "bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90" 
                    : "border-black/20 hover:border-[#3B9EFF] hover:bg-[#3B9EFF]/5"
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-3 text-sm text-black/60">
            {filteredBrands.length} {filteredBrands.length === 1 ? 'brand' : 'brands'} found
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          {filteredBrands.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBrands.map((brand, index) => (
                <Card 
                  key={brand.id}
                  className="group overflow-hidden border-2 border-black/5 hover:border-[#3B9EFF]/30 hover:shadow-2xl transition-all duration-500 cursor-pointer"
                  onClick={() => onNavigate('brand', { slug: brand.slug })}
                >
                  {/* Brand Visual Header */}
                  <div className={`relative h-48 bg-gradient-to-br ${getBrandGradient(index)} flex items-center justify-center overflow-hidden`}>
                    {/* Brand Logo or Initial */}
                    {brand.logo ? (
                      <div className="relative w-full h-full p-8">
                        <img 
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div 
                        className="text-black/5 group-hover:text-black/10 transition-all duration-500 group-hover:scale-110" 
                        style={{ fontSize: '8rem', fontWeight: 900, lineHeight: 1 }}
                      >
                        {brand.name.charAt(0)}
                      </div>
                    )}
                    
                    {/* Floating Badge */}
                    <Badge className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-black border-0 shadow-lg">
                      <CheckCircle2 className="h-3 w-3 mr-1 text-[#3B9EFF]" />
                      Verified
                    </Badge>

                    {/* Category Badge */}
                    <Badge className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white border-0">
                      {brand.category}
                    </Badge>

                    {/* Gradient Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  
                  {/* Brand Info */}
                  <div className="p-6">
                    {/* Brand Name & Arrow */}
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="flex-1" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                        {brand.name}
                      </h3>
                      <ArrowRight className="h-5 w-5 text-[#3B9EFF] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 mt-1" />
                    </div>
                    
                    {/* Description */}
                    <p className="text-black/70 text-sm mb-4 leading-relaxed line-clamp-2">
                      {brand.description}
                    </p>
                    
                    {/* Stats */}
                    <div className="flex items-center gap-4 pt-4 border-t border-black/5">
                      <div className="flex items-center gap-1.5 text-xs text-black/60">
                        <Package className="h-3.5 w-3.5 text-[#3B9EFF]" />
                        <span style={{ fontWeight: 600 }}>250+ items</span>
                      </div>
                      <div className="w-1 h-1 bg-black/20 rounded-full" />
                      <div className="flex items-center gap-1.5 text-xs text-black/60">
                        <Star className="h-3.5 w-3.5 text-[#BFFF00]" />
                        <span style={{ fontWeight: 600 }}>4.8 rating</span>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Button 
                      variant="ghost" 
                      className="w-full mt-4 border border-black/10 hover:border-[#3B9EFF] hover:bg-[#3B9EFF]/5 group-hover:border-[#3B9EFF]"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('brand', { slug: brand.slug });
                      }}
                    >
                      Explore Collection
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            // Empty State
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-10 w-10 text-black/20" />
              </div>
              <h3 className="mb-2" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                No brands found
              </h3>
              <p className="text-black/60 mb-6">
                Try adjusting your search or filter to find what you're looking for.
              </p>
              <Button 
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Why Shop Brands Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <Badge className="mb-4 bg-[#E6F4FF] text-[#3B9EFF] border-0">
              <Award className="h-4 w-4 mr-2" />
              Quality Guaranteed
            </Badge>
            <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 900 }}>
              Why Shop by Brand?
            </h2>
            <p className="text-black/70 text-lg">
              Every brand partner is carefully vetted and authenticated
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: CheckCircle2,
                title: '100% Authenticated',
                description: 'Every item is verified for authenticity and quality before listing.',
                color: 'text-[#3B9EFF]'
              },
              {
                icon: TrendingUp,
                title: 'Trusted Quality',
                description: 'Shop with confidence from Indonesia\'s most beloved fashion brands.',
                color: 'text-[#BFFF00]'
              },
              {
                icon: Users,
                title: 'Direct from Brands',
                description: 'Official partnerships ensure genuine products and sustainable practices.',
                color: 'text-emerald-500'
              }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card key={idx} className="p-6 border-black/5 hover:shadow-lg transition-all">
                  <div className={`w-12 h-12 bg-gradient-to-br ${idx === 0 ? 'from-[#3B9EFF]/10 to-[#3B9EFF]/5' : idx === 1 ? 'from-[#BFFF00]/10 to-[#BFFF00]/5' : 'from-emerald-500/10 to-emerald-500/5'} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <h3 className="mb-2" style={{ fontSize: '1.125rem', fontWeight: 700 }}>
                    {feature.title}
                  </h3>
                  <p className="text-black/60 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-black via-black to-[#3B9EFF]/20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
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
            {/* Icon */}
            <div className="w-16 h-16 bg-gradient-to-br from-[#3B9EFF] to-[#BFFF00] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            
            <h2 className="text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>
              Want to Partner With Us?
            </h2>
            
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Join Indonesia's leading sustainable fashion platform and reach thousands of conscious consumers. 
              Expand your brand's impact and embrace circular fashion.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-xl hover:shadow-2xl transition-all h-14 px-8"
              >
                <Store className="mr-2 h-5 w-5" />
                Become a Partner Brand
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-[rgb(0,0,0)] hover:bg-white hover:text-black transition-all h-14 px-8"
                onClick={() => onNavigate('partners')}
              >
                View All Partners
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <CheckCircle2 className="h-4 w-4 text-[#BFFF00]" />
                <span>Verified Partners Only</span>
              </div>
              <div className="w-1 h-1 bg-white/30 rounded-full" />
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Award className="h-4 w-4 text-[#BFFF00]" />
                <span>Quality Guaranteed</span>
              </div>
              <div className="w-1 h-1 bg-white/30 rounded-full" />
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Users className="h-4 w-4 text-[#BFFF00]" />
                <span>Trusted by Thousands</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
