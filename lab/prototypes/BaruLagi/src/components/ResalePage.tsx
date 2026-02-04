import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  RefreshCcw, 
  ArrowRight, 
  ShieldCheck,
  Heart,
  Leaf,
  TrendingUp,
  CheckCircle2,
  Star,
  Package,
  Sparkles,
  Users,
  Award
} from 'lucide-react';

interface ResalePageProps {
  onNavigate: (page: string) => void;
}

export function ResalePage({ onNavigate }: ResalePageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#3B9EFF] via-[#3B9EFF]/90 to-[#3B9EFF]/80 text-white py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px'
            }}
          />
        </div>

        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#BFFF00]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-0 backdrop-blur-md px-6 py-2.5">
              <RefreshCcw className="h-4 w-4 mr-2" />
              Circular Fashion
            </Badge>
            
            <h1 className="mb-6" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.1 }}>
              Resale
              <br />
              <span className="text-[#BFFF00]">Pre-Loved Fashion</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
              Discover authentic pre-loved pieces from Indonesia's top brands. Quality fashion at affordable prices, verified and ready for their next chapter.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => onNavigate('shop-women')}
                className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-2xl hover:shadow-[0_20px_50px_rgba(191,255,0,0.3)] transition-all px-10"
              >
                <ShieldCheck className="mr-2 h-5 w-5" />
                Shop Women's Collection
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => onNavigate('shop-men')}
                className="border-2 border-white text-[rgb(169,248,0)] hover:bg-white hover:text-[#3B9EFF] transition-all px-10"
              >
                Shop Men's Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-[#E6F4FF] to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Package, value: '10,000+', label: 'Pre-Loved Items', color: 'text-[#3B9EFF]' },
              { icon: Users, value: '50+', label: 'Trusted Brands', color: 'text-[#BFFF00]' },
              { icon: Award, value: '100%', label: 'Authenticated', color: 'text-emerald-500' },
              { icon: TrendingUp, value: '70%', label: 'Average Savings', color: 'text-[#3B9EFF]' }
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center">
                  <div className="w-16 h-16 bg-white shadow-xl rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  <p className="mb-2" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                    {stat.value}
                  </p>
                  <p className="text-black/60 text-sm uppercase tracking-wider">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Resale Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <Badge className="mb-6 bg-[#E6F4FF] text-[#3B9EFF] border-0 px-5 py-2">
              <Sparkles className="h-4 w-4 mr-2" />
              Why Choose Resale
            </Badge>
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              Fashion That Makes
              <br />
              <span className="text-[#3B9EFF]">Economic & Environmental Sense</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Heart,
                title: 'Affordable Luxury',
                description: 'Save 50-70% on premium brands like Zara, H&M, Uniqlo, and more. Quality fashion without the premium price tag.',
                color: 'bg-gradient-to-br from-rose-500/10 to-rose-500/5',
                iconBg: 'bg-rose-500'
              },
              {
                icon: Leaf,
                title: 'Reduce Carbon Footprint',
                description: 'Every pre-loved purchase saves 20kg of CO₂ emissions. Extend clothing life and reduce fashion waste by up to 80%.',
                color: 'bg-gradient-to-br from-emerald-500/10 to-emerald-500/5',
                iconBg: 'bg-emerald-500'
              },
              {
                icon: ShieldCheck,
                title: 'Quality Guaranteed',
                description: 'Every item is authenticated, inspected, and graded. Shop with confidence knowing you\'re getting genuine quality pieces.',
                color: 'bg-gradient-to-br from-[#3B9EFF]/10 to-[#3B9EFF]/5',
                iconBg: 'bg-[#3B9EFF]'
              }
            ].map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <Card key={idx} className={`p-8 border-2 border-black/5 hover:border-black/10 hover:shadow-2xl transition-all duration-500 ${benefit.color}`}>
                  <div className={`w-14 h-14 ${benefit.iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                    {benefit.title}
                  </h3>
                  <p className="text-black/70 leading-relaxed">
                    {benefit.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              How Resale Works
            </h2>
            <p className="text-black/70 text-lg">
              Simple, transparent, and sustainable shopping in three easy steps
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: '01',
                  title: 'Browse & Discover',
                  description: 'Explore thousands of authenticated pre-loved items from Indonesia\'s top brands. Filter by size, brand, condition, and price.'
                },
                {
                  step: '02',
                  title: 'Verify Quality',
                  description: 'Every item comes with detailed photos, condition grades (A-D), and authenticity guarantee. Know exactly what you\'re getting.'
                },
                {
                  step: '03',
                  title: 'Shop with Confidence',
                  description: 'Secure checkout, fast shipping, and 7-day return policy. Your satisfaction is guaranteed or your money back.'
                }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/80 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span style={{ fontSize: '1.5rem', fontWeight: 900 }}>{step.step}</span>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="mb-2" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                      {step.title}
                    </h3>
                    <p className="text-black/70 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-white border-t border-black/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 max-w-4xl mx-auto">
            {[
              { icon: ShieldCheck, label: '100% Authenticated' },
              { icon: CheckCircle2, label: 'Quality Inspected' },
              { icon: Star, label: '4.8/5 Customer Rating' },
              { icon: Award, label: '7-Day Return Policy' }
            ].map((trust, idx) => {
              const Icon = trust.icon;
              return (
                <div key={idx} className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-[#3B9EFF]" />
                  <span className="text-black/70" style={{ fontWeight: 600 }}>
                    {trust.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#BFFF00]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3B9EFF]/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="mb-6" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900, lineHeight: 1.2 }}>
            Ready to Shop Smarter?
          </h2>
          <p className="text-white/70 text-xl mb-10 max-w-2xl mx-auto">
            Join thousands of conscious shoppers choosing quality pre-loved fashion
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => onNavigate('shop-women')}
              className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-2xl hover:shadow-[0_20px_50px_rgba(191,255,0,0.3)] transition-all px-10"
            >
              <Heart className="mr-2 h-5 w-5" />
              Start Shopping Now
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => onNavigate('home')}
              className="border-2 border-white/30 text-white hover:bg-white/10 transition-all px-10"
            >
              Explore Other Pillars
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
