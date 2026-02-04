import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';
import { 
  RefreshCcw, 
  Scissors, 
  Recycle, 
  ArrowRight, 
  Leaf, 
  ShieldCheck,
  Truck,
  Award,
  Heart,
  Users,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Mail,
  ShoppingBag,
  Star,
  Package,
  Zap,
  Globe,
  Store
} from 'lucide-react';
import { brands, partners } from '../lib/data';
import { useState, useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { useWishlist } from '../lib/wishlist-context';

interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [email, setEmail] = useState('');
  const { isInWishlist, toggleWishlist } = useWishlist();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Successfully subscribed!', {
        description: 'You\'ll receive updates about sustainable fashion and exclusive offers.'
      });
      setEmail('');
    }
  };

  const featuredProducts = [
    { id: '1', name: 'Vintage Denim Jacket', brand: 'Erigo', price: 275000, originalPrice: 385000, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500', sustainability: 95, partnerId: 'erigo-official', partnerName: 'Erigo Official Store' },
    { id: '2', name: 'Cotton Midi Dress', brand: 'Cotton Ink', price: 185000, img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', sustainability: 92, partnerId: 'thrift-queen', partnerName: 'Thrift Queen Jakarta' },
    { id: '3', name: 'Oversized Shirt', brand: 'Shopatvelvet', price: 145000, originalPrice: 220000, img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500', sustainability: 88, partnerId: 'velvet-closet', partnerName: 'Velvet Closet' },
    { id: '4', name: 'Tailored Trousers', brand: 'The Executive', price: 225000, img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500', sustainability: 90, partnerId: 'executive-preloved', partnerName: 'Executive Preloved' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Bold & Dynamic */}
      <section className="relative bg-white overflow-hidden">
        {/* Subtle Batik Pattern Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1616125162686-770bf85622b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRpayUyMHBhdHRlcm4lMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzYxMDIxMTgxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
              backgroundSize: '400px 400px',
              backgroundRepeat: 'repeat',
            }}
          />
        </div>

        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#3B9EFF]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#BFFF00]/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 py-16 md:py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <Badge className="bg-black text-white hover:bg-black/90 border-0 shadow-lg px-5 py-2.5 text-sm">
                  <Globe className="h-4 w-4 mr-2" />
                  Platform Fashion Sirkular Indonesia
                </Badge>
                
                <div>
                  <h1 
                    className="text-black mb-4" 
                    style={{ 
                      fontSize: 'clamp(2.75rem, 6vw, 5rem)', 
                      fontWeight: 900, 
                      lineHeight: 1, 
                      letterSpacing: '-0.03em' 
                    }}
                  >
                    Fashion dengan Tujuan
                    <br />
                    <span className="text-[#3B9EFF]">Bukan Sekadar</span>
                    <br />
                    Konsumsi
                  </h1>
                  <div className="h-2 w-32 bg-[#BFFF00] rounded-full" />
                </div>
                
                <p className="text-xl md:text-2xl text-black/70 max-w-xl leading-relaxed">
                  Jadi bagian dari revolusi fashion sirkular dengan 
                  <span className="text-black" style={{ fontWeight: 700 }}> beri kehidupan baru pada baju lamamu.</span>
                </p>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 shadow-xl hover:shadow-2xl transition-all text-lg px-8 h-14"
                  onClick={() => onNavigate('shop-women')}
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Mulai langkah kecilmu
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-black text-black hover:bg-black hover:text-white transition-all text-lg px-8 h-14"
                  onClick={() => onNavigate('drop-submission')}
                >
                  <Package className="mr-2 h-5 w-5" />
                  Submit baju lamamu!
                </Button>
              </div>

              {/* Trust Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-black/10">
                {[
                  { value: '5K+', label: 'Items Sold' },
                  { value: '15K+', label: 'Happy Members' },
                  { value: '98%', label: 'Satisfaction' }
                ].map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-[#3B9EFF] mb-1" style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1 }}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-black/60 uppercase tracking-wide" style={{ fontWeight: 600 }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image Grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {/* Large Featured Image */}
                <div className="col-span-2 relative h-[400px] rounded-3xl overflow-hidden shadow-2xl group">
                  <img 
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80"
                    alt="Sustainable Fashion"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <Badge className="absolute bottom-6 left-6 bg-[#BFFF00] text-black border-0 px-4 py-2">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Featured Collection
                  </Badge>
                </div>

                {/* Two Smaller Images */}
                <div className="relative h-[240px] rounded-2xl overflow-hidden shadow-lg group">
                  <img 
                    src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&q=80"
                    alt="Men's Fashion"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
                <div className="relative h-[240px] rounded-2xl overflow-hidden shadow-lg group">
                  <img 
                    src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80"
                    alt="Women's Fashion"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
              </div>

              {/* Floating Trust Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 border border-black/5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3B9EFF] to-[#BFFF00] border-2 border-white" />
                    ))}
                  </div>
                  <div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#BFFF00] text-[#BFFF00]" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-black" style={{ fontWeight: 700 }}>4.9/5 from 3K+ reviews</p>
                <p className="text-xs text-black/60">Trusted by thousands</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <Badge className="mb-6 bg-[#E6F4FF] text-[#3B9EFF] border-0 px-4 py-2">
              Simple & Easy
            </Badge>
            <h2 className="mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, lineHeight: 1.15 }}>
              Cara Gabung Gerakan BaruLagi
            </h2>
            <p className="text-black/70 text-lg leading-relaxed">
              aksi memperpanjang usia barang & mengurangi sampah bumi
            </p>
          </div>

          {/* Circular Design - Desktop Only */}
          <div className="hidden lg:block">
            <div className="relative w-full h-[650px] max-w-5xl mx-auto">
              {/* Center Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-[#3B9EFF] to-[#BFFF00] rounded-full flex items-center justify-center shadow-2xl z-10">
                <div className="w-60 h-60 bg-white rounded-full flex flex-col items-center justify-center p-8 text-center">
                  <RefreshCcw className="h-20 w-20 text-[#3B9EFF] mb-4 animate-spin" style={{ animationDuration: '8s' }} />
                  <div style={{ fontWeight: 900, fontSize: '1.5rem' }} className="text-black mb-2">
                    Circular
                  </div>
                  <div className="text-black/60">
                    Fashion Economy
                  </div>
                </div>
              </div>

              {/* Circular Path Border */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] border-4 border-dashed border-[#3B9EFF]/20 rounded-full" />

              {/* Step 1 - Top (12 o'clock) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 z-20">
                <button 
                  onClick={() => onNavigate('shop-women')}
                  className="w-full text-left relative bg-white rounded-[24px] p-6 border-2 border-black/5 hover:border-[#3B9EFF]/30 hover:shadow-2xl transition-all group shadow-lg cursor-pointer active:scale-95"
                  style={{ touchAction: 'manipulation' }}
                >
                  <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-[#3B9EFF] to-[#BFFF00] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white" style={{ fontWeight: 900, fontSize: '1rem' }}>01</span>
                  </div>
                  
                  <div className="w-16 h-16 bg-gradient-to-br from-[#3B9EFF]/10 to-[#BFFF00]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <ShoppingBag className="h-8 w-8 text-[#3B9EFF]" />
                  </div>
                  
                  <h3 className="mb-2" style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                    Jual Lagi
                  </h3>
                  
                  <p className="text-black/60 text-sm leading-relaxed">
                   Belanja barang preloved dari Top Brand Indonesia dengan harga terjangkau
                  </p>
                </button>
              </div>

              {/* Step 2 - Bottom Left (7-8 o'clock) */}
              <div className="absolute top-[65%] left-[5%] w-72 z-20">
                <button 
                  onClick={() => onNavigate('drop-submission')}
                  className="w-full text-left relative bg-white rounded-2xl p-6 border-2 border-black/5 hover:border-[#3B9EFF]/30 hover:shadow-2xl transition-all group shadow-lg cursor-pointer active:scale-95"
                  style={{ touchAction: 'manipulation' }}
                >
                  <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-[#3B9EFF] to-[#BFFF00] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white" style={{ fontWeight: 900, fontSize: '1rem' }}>02</span>
                  </div>
                  
                  <div className="w-16 h-16 bg-gradient-to-br from-[#3B9EFF]/10 to-[#BFFF00]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Package className="h-8 w-8 text-[#3B9EFF]" />
                  </div>
                  
                  <h3 className="mb-2" style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                    Rework
                  </h3>
                  
                  <p className="text-black/60 text-sm leading-relaxed">
                   Ubah pakaian lamamu menjadi desain baru
                  </p>
                </button>
              </div>

              {/* Step 3 - Bottom Right (4-5 o'clock) */}
              <div className="absolute top-[65%] right-[5%] w-72 z-20">
                <button 
                  onClick={() => onNavigate('impact')}
                  className="w-full text-left relative bg-white rounded-2xl p-6 border-2 border-black/5 hover:border-[#3B9EFF]/30 hover:shadow-2xl transition-all group shadow-lg cursor-pointer active:scale-95"
                  style={{ touchAction: 'manipulation' }}
                >
                  <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-[#3B9EFF] to-[#BFFF00] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white" style={{ fontWeight: 900, fontSize: '1rem' }}>03</span>
                  </div>
                  
                  <div className="w-16 h-16 bg-gradient-to-br from-[#3B9EFF]/10 to-[#BFFF00]/10 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <RefreshCcw className="h-8 w-8 text-[#3B9EFF]" />
                  </div>
                  
                  <h3 className="mb-2" style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                   Daur Ulang

                  </h3>
                  
                  <p className="text-black/60 text-sm leading-relaxed">
                    Jadikan material pakaian lamamu menjadi barang baru
                  </p>
                </button>
              </div>

              {/* Curved Arrows connecting steps */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#3B9EFF" opacity="0.3" />
                  </marker>
                </defs>
                {/* Arrow from step 1 to step 2 */}
                <path 
                  d="M 350 180 Q 150 280 120 420" 
                  stroke="#3B9EFF" 
                  strokeWidth="3" 
                  fill="none" 
                  strokeDasharray="8,8"
                  opacity="0.3"
                  markerEnd="url(#arrowhead)"
                />
                {/* Arrow from step 2 to step 3 */}
                <path 
                  d="M 260 500 Q 500 560 740 500" 
                  stroke="#3B9EFF" 
                  strokeWidth="3" 
                  fill="none" 
                  strokeDasharray="8,8"
                  opacity="0.3"
                  markerEnd="url(#arrowhead)"
                />
                {/* Arrow from step 3 to step 1 */}
                <path 
                  d="M 880 420 Q 850 280 650 180" 
                  stroke="#3B9EFF" 
                  strokeWidth="3" 
                  fill="none" 
                  strokeDasharray="8,8"
                  opacity="0.3"
                  markerEnd="url(#arrowhead)"
                />
              </svg>
            </div>
          </div>

          {/* Tablet & Mobile - Stacked Layout */}
          <div className="lg:hidden grid gap-6 max-w-2xl mx-auto">
            {[
              {
                step: '01',
                icon: ShoppingBag,
                title: 'Browse & Shop',
                description: 'Explore thousands of authenticated pre-loved items from Indonesia\'s top brands. Every purchase makes a difference.'
              },
              {
                step: '02',
                icon: Package,
                title: 'Drop & Earn',
                description: 'Submit unwanted clothes through our drop-off program. Earn BaruCoins for every item you contribute to the circular economy.'
              },
              {
                step: '03',
                icon: RefreshCcw,
                title: 'Repeat & Impact',
                description: 'Use your coins to shop more or donate to environmental causes. Track your personal impact on the planet.'
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="relative bg-white rounded-2xl p-6 border-2 border-black/5 shadow-xl">
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-[#3B9EFF] to-[#BFFF00] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white" style={{ fontWeight: 900, fontSize: '0.875rem' }}>
                      {item.step}
                    </span>
                  </div>
                  
                  <div className="w-14 h-14 bg-gradient-to-br from-[#3B9EFF]/10 to-[#BFFF00]/10 rounded-2xl flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-[#3B9EFF]" />
                  </div>
                  
                  <h3 className="mb-2" style={{ fontWeight: 800, fontSize: '1.25rem' }}>
                    {item.title}
                  </h3>
                  
                  <p className="text-black/60 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Stats Bar */}
      <section className="py-12 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1616125162686-770bf85622b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRpayUyMHBhdHRlcm4lMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzYxMDIxMTgxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
              backgroundSize: '300px 300px',
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#BFFF00] text-black border-0">
              <Leaf className="h-4 w-4 mr-2" />
              Dampak Nyata Kami Pada Lingkungan

            </Badge>
            <h2 className="text-white mb-3" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800 }}>
              Bersama, kita ubah cara dunia melihat fashion

            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '2.4M', label: 'Liters Water Saved', icon: Leaf },
              { value: '850', label: 'Tons CO₂ Reduced', icon: Globe },
              { value: '52K+', label: 'Items Resold', icon: RefreshCcw },
              { value: '15K+', label: 'Active Members', icon: Users }
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center group">
                  <div className="w-14 h-14 bg-[#BFFF00] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-black" />
                  </div>
                  <div className="text-[#BFFF00] mb-2" style={{ fontSize: '2.25rem', fontWeight: 900, lineHeight: 1 }}>
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-sm uppercase tracking-wide" style={{ fontWeight: 600 }}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Button 
              variant="outline"
              className="border-2 border-white text-[rgb(10,10,10)] hover:bg-white hover:text-black transition-all"
              onClick={() => onNavigate('impact')}
            >
              View Full Impact Report
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Drop-Off Feature - Highlight Section */}
      <section className="py-24 bg-gradient-to-br from-emerald-50 via-white to-[#E6F4FF]/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3B9EFF]/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Visual */}
            <div className="relative order-2 lg:order-1">
              <div className="relative h-[560px] rounded-3xl overflow-hidden shadow-2xl border border-emerald-100/50">
                <img 
                  src="https://images.unsplash.com/photo-1583316174775-bd6dc0e9f298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb24lMjBzb3J0aW5nfGVufDF8fHx8MTc2Mjc0NjM5M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Drop Off Fashion Items"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-emerald-900/30 to-transparent" />
                
                {/* Floating Coin Card */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-5 border border-white/40">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                      <Sparkles className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-black/50 uppercase tracking-wider mb-1" style={{ fontWeight: 600 }}>Earn Up To</p>
                      <p className="text-emerald-600" style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1 }}>
                        400 Coins
                      </p>
                      <p className="text-xs text-black/60 mt-1">per item dropped</p>
                    </div>
                  </div>
                </div>

                {/* Floating Stats */}
                <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 border border-white/40">
                  <p className="text-emerald-600 mb-1" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>52K+</p>
                  <p className="text-xs text-black/60 uppercase tracking-wider" style={{ fontWeight: 600 }}>Items Processed</p>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="space-y-8 order-1 lg:order-2">
              <div>
                <Badge className="bg-emerald-500 text-white border-0 px-5 py-2.5 shadow-lg mb-6">
                  <Zap className="h-4 w-4 mr-2" />
                  Baju Lama, Manfaat Baru!

                </Badge>

                <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1 }}>
                  Tukar baju lamamu dengan
                  <br />
                  <span className="text-emerald-600">poin hadiah</span>
                </h2>
                <div className="h-2 w-32 bg-emerald-500 rounded-full mb-6" />
                <p className="text-black/70 text-lg leading-relaxed max-w-xl">
                  Dapatkan BaruCoin dengan menukar baju lamamu. Gampang! Pilih tempat drop off bajumu atau minta jemput dirumah. Dapat hadiah, serta membantu bumi. Menang banyak!
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-4">
                {[
                  {
                    icon: Sparkles,
                    title: '+200 bonus koin',
                    description: 'Langsung dapat koin saat sudah mengirimkan baju lamamu'
                  },
                  {
                    icon: Package,
                    title: 'Kemudahan Drop Off',
                    description: '100 lokasi tempat drop off, atau minta jemput dirumah.'
                  },
                  {
                    icon: TrendingUp,
                    title: 'Lacak Secara Live',
                    description: 'Kemudahan melacak bajumu secara real time dari submit hingga sampai'
                  }
                ].map((benefit, idx) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 p-5 bg-white/90 backdrop-blur-sm rounded-2xl border border-emerald-100/80 shadow-sm hover:shadow-lg transition-all">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1" style={{ fontWeight: 700, fontSize: '1.0625rem' }}>{benefit.title}</h4>
                        <p className="text-sm text-black/70 leading-relaxed">{benefit.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button 
                  size="lg" 
                  className="bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg hover:shadow-xl transition-all px-8"
                  onClick={() => onNavigate('drop-submission')}
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Submit baju lamamu!
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 hover:shadow-md transition-all px-8"
                  onClick={() => onNavigate('tracking')}
                >
                  <Package className="mr-2 h-5 w-5" />
                  Lacak
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Brands */}
      <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#3B9EFF]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-[#BFFF00]/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className="text-center mb-8 md:mb-12 max-w-3xl mx-auto">
            <h2 className="mb-3 md:mb-4" style={{ fontSize: 'clamp(1.75rem, 5vw, 3rem)', fontWeight: 900, lineHeight: 1.1 }}>
              Brand Fashion
              <br />
              <span className="text-[#3B9EFF]">
                Ternama Indonesia
              </span>
            </h2>
            <p className="text-black/60 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              Kami bekerja sama dengan lokal brand & internasional brand terbaik untuk memberikan pengalaman belanja preloved yang autentik.
            </p>
          </div>

          {/* Stats Bar - Clean & Simple */}
          <div className="flex items-center justify-center gap-6 md:gap-12 mb-10 md:mb-14">
            {[
              { label: 'Brands', value: '50+' },
              { label: 'Stores', value: '120+' },
              { label: 'Products', value: '10K+' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-black mb-1" style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, lineHeight: 1 }}>
                  {stat.value}
                </p>
                <p className="text-black/50 text-xs md:text-sm" style={{ fontWeight: 500 }}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Brand Carousel */}
          <div className="max-w-7xl mx-auto mb-10 md:mb-12 px-4 md:px-8">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-3 md:-ml-4">
                {brands.map((brand, idx) => (
                  <CarouselItem key={brand.id} className="pl-3 md:pl-4 basis-4/5 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                    <div className="group relative bg-gray-100 rounded-none overflow-hidden cursor-pointer h-[400px] md:h-[450px]">
                      {/* Background Image */}
                      <div className="absolute inset-0">
                        <img 
                          src={brand.logo || 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80'}
                          alt={brand.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                      </div>

                      {/* Content */}
                      <div className="relative h-full flex flex-col">
                        {/* Brand Name at Top */}
                        <div className="p-4 md:p-5">
                          <p className="text-white text-xs md:text-sm uppercase tracking-wider" style={{ fontWeight: 600 }}>
                            {brand.name}
                          </p>
                        </div>

                        {/* Logo in Center */}
                        <div className="flex-1 flex items-center justify-center">
                          <div className="bg-black px-8 py-4 md:px-10 md:py-5">
                            <p className="text-white text-xl md:text-2xl uppercase tracking-wide" style={{ fontWeight: 800 }}>
                              {brand.name}
                            </p>
                          </div>
                        </div>

                        {/* Action Buttons at Bottom */}
                        <div className="p-4 md:p-5 flex gap-2">
                          <button
                            onClick={() => onNavigate('brand', { slug: brand.slug })}
                            className="bg-black text-white px-4 py-2 text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all border border-black"
                            style={{ fontWeight: 700 }}
                          >
                            SHOP
                          </button>
                          <button
                            onClick={() => onNavigate('brand', { slug: brand.slug })}
                            className="bg-black text-white px-4 py-2 text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all border border-black"
                            style={{ fontWeight: 700 }}
                          >
                            EXPLORE
                          </button>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-12 w-10 h-10 bg-black text-white border-0 hover:bg-gray-800 transition-all rounded-none" />
              <CarouselNext className="hidden md:flex -right-12 w-10 h-10 bg-black text-white border-0 hover:bg-gray-800 transition-all rounded-none" />
            </Carousel>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <Button 
              size="lg"
              onClick={() => onNavigate('brands')}
              className="bg-black text-white hover:bg-[#3B9EFF] transition-all px-8 md:px-10 h-11 md:h-12 rounded-full text-sm md:text-base"
              style={{ fontWeight: 700 }}
            >
              Lihat Semua Brand
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <Badge className="mb-4 bg-black text-white border-0">
                <Star className="h-3 w-3 mr-2 fill-white" />
                Trending Now
              </Badge>
              <h2 className="mb-2" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900 }}>
                Featured This Week
              </h2>
              <p className="text-black/60 text-lg">Curated pre-loved pieces from verified sellers</p>
            </div>
            <Button 
              variant="ghost" 
              className="text-black hover:text-[#3B9EFF] transition-colors gap-2"
              onClick={() => onNavigate('shop-women')}
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((item) => {
              const partner = partners.find(p => p.id === item.partnerId);
              const inWishlist = isInWishlist(item.id);
              
              return (
                <Card 
                  key={item.id}
                  className="group cursor-pointer overflow-hidden border-0 shadow-md hover:shadow-2xl transition-all duration-500"
                  onClick={() => onNavigate('product', { id: item.id })}
                >
                  <div className="aspect-[3/4] bg-gray-50 overflow-hidden relative">
                    <img 
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {item.originalPrice && (
                      <Badge className="absolute top-3 left-3 bg-black text-white border-0 shadow-lg">
                        -{Math.round((1 - item.price / item.originalPrice) * 100)}%
                      </Badge>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(item.id, item);
                      }}
                      className="absolute top-3 right-3 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                    >
                      <Heart className={`h-5 w-5 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-black/70'}`} />
                    </button>
                    <Badge className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm text-emerald-600 border-0 shadow-lg">
                      <Leaf className="h-3 w-3 mr-1" />
                      {item.sustainability}%
                    </Badge>
                  </div>
                  
                  <div className="p-4">
                    {partner && (
                      <div className="flex items-center gap-2 mb-2">
                        <Store className="h-3 w-3 text-black/40" />
                        <span className="text-xs text-black/60">{partner.name}</span>
                      </div>
                    )}
                    <h3 className="mb-1 text-black line-clamp-1" style={{ fontWeight: 700 }}>
                      {item.name}
                    </h3>
                    <p className="text-sm text-black/60 mb-3">{item.brand}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-black" style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                        Rp {(item.price / 1000).toFixed(0)}K
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-black/40 line-through">
                          Rp {(item.originalPrice / 1000).toFixed(0)}K
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* View All CTA */}
          <div className="text-center mt-12">
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-black text-black hover:bg-black hover:text-white transition-all px-12"
              onClick={() => onNavigate('shop-women')}
            >
              Explore All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Three Pillars - Minimalist Cards */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50 hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12 max-w-2xl mx-auto">
            <Badge className="mb-4 md:mb-6 bg-[#E6F4FF] text-[#3B9EFF] border-0 px-4 py-2">
              Our Circular Model
            </Badge>
            <h2 className="mb-3 md:mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 900 }}>
              Three Ways to Join the Movement
            </h2>
            <p className="text-black/70 text-base md:text-lg">
              Every action extends clothing life and reduces fashion waste
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: RefreshCcw,
                title: 'Resale',
                description: 'Shop pre-loved fashion from Indonesia\'s top brands at affordable prices.',
                cta: 'Learn More',
                color: 'from-[#3B9EFF]/10 to-[#3B9EFF]/5',
                iconBg: 'bg-[#3B9EFF]',
                link: 'resale'
              },
              {
                icon: Scissors,
                title: 'Repurpose',
                description: 'Transform old pieces with local designers into unique fashion statements.',
                cta: 'Learn More',
                color: 'from-[#BFFF00]/10 to-[#BFFF00]/5',
                iconBg: 'bg-[#BFFF00] text-black',
                link: 'repurpose'
              },
              {
                icon: Recycle,
                title: 'Recycle',
                description: 'Turn unwanted clothing into new materials through our textile program.',
                cta: 'Learn More',
                color: 'from-emerald-500/10 to-emerald-500/5',
                iconBg: 'bg-emerald-500',
                link: 'recycle'
              }
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Card 
                  key={idx}
                  className={`p-6 md:p-8 border-2 border-black/5 hover:border-black/10 hover:shadow-2xl transition-all duration-500 bg-gradient-to-br ${pillar.color} cursor-pointer group`}
                  onClick={() => onNavigate(pillar.link)}
                >
                  <div className={`w-14 h-14 md:w-16 md:h-16 ${pillar.iconBg} rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                    <Icon className="h-7 w-7 md:h-8 md:w-8 text-white" />
                  </div>
                  
                  <h3 className="mb-2 md:mb-3" style={{ fontSize: 'clamp(1.5rem, 3vw, 1.75rem)', fontWeight: 800 }}>
                    {pillar.title}
                  </h3>
                  
                  <p className="text-black/70 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                    {pillar.description}
                  </p>
                  
                  <div className="flex items-center text-black group-hover:gap-3 gap-2 transition-all text-sm md:text-base" style={{ fontWeight: 700 }}>
                    {pillar.cta}
                    <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative py-20 overflow-hidden bg-[#3B9EFF]">
        {/* Batik Pattern Background */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute inset-0" style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1761516659539-20ec6f407ca4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRpayUyMHBhdHRlcm4lMjBpbmRvbmVzaWF8ZW58MXx8fHwxNzYyOTE0NTUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
            backgroundSize: '400px 400px',
            backgroundRepeat: 'repeat',
          }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center text-white">
            <div className="mb-8">
              {/* Icon */}
              <div className="w-16 h-16 bg-[#BFFF00] rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Mail className="h-8 w-8 text-black" />
              </div>
              
              <h2 className="mb-4 text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, lineHeight: 1.1 }}>
               Jadi Bagian Dari Komunitas Ini! 

              </h2>
              <p className="text-white/90 text-lg leading-relaxed">
                Dapatkan eksklusif akses ke barang terbaru,<br className="hidden sm:block" />
                penawaran spesial, dan tips untuk  bergaya hidup berkelanjutan dikeseharianmu.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-6 rounded-xl text-black placeholder:text-black/50 focus:outline-none focus:ring-2 focus:ring-white/30 shadow-lg border-0 h-14"
                required
              />
              <Button 
                type="submit"
                size="lg"
                className="bg-black text-white hover:bg-black/90 shadow-lg hover:shadow-xl transition-all px-8 rounded-xl h-14"
                style={{ fontWeight: 700 }}
              >
                Subscribe Now
              </Button>
            </form>

            <p className="text-white/70 text-sm">
              Join 300,000+ fashion lovers committed to sustainability
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}