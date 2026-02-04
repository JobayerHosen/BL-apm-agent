import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Scissors, 
  ArrowRight, 
  Sparkles,
  Heart,
  Users,
  TrendingUp,
  CheckCircle2,
  Star,
  Palette,
  Lightbulb,
  Award,
  Zap,
  Store
} from 'lucide-react';

interface RepurposePageProps {
  onNavigate: (page: string) => void;
}

export function RepurposePage({ onNavigate }: RepurposePageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#BFFF00] via-[#BFFF00]/95 to-[#BFFF00]/85 text-black py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px'
            }}
          />
        </div>

        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3B9EFF]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-black/10 text-black border-0 backdrop-blur-md px-6 py-2.5">
              <Scissors className="h-4 w-4 mr-2" />
              Creative Transformation
            </Badge>
            
            <h1 className="mb-6" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.1 }}>
              Repurpose
              <br />
              <span className="text-black/70">Transform Old into Gold</span>
            </h1>
            
            <p className="text-xl text-black/80 mb-10 leading-relaxed max-w-2xl mx-auto">
              Partner with Indonesia's talented local designers to breathe new life into your old clothing. Turn forgotten pieces into unique fashion statements.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => onNavigate('partner')}
                className="bg-black text-[#BFFF00] hover:bg-black/90 shadow-2xl transition-all px-10"
              >
                <Store className="mr-2 h-5 w-5" />
                Find Designer Partners
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => onNavigate('drop')}
                className="border-2 border-black text-black hover:bg-black hover:text-[#BFFF00] transition-all px-10"
              >
                Submit Items for Redesign
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Users, value: '150+', label: 'Designer Partners', color: 'text-[#BFFF00]' },
              { icon: Scissors, value: '5,000+', label: 'Items Redesigned', color: 'text-[#3B9EFF]' },
              { icon: Award, value: '98%', label: 'Satisfaction Rate', color: 'text-emerald-500' },
              { icon: TrendingUp, value: '100%', label: 'Unique Designs', color: 'text-[#BFFF00]' }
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

      {/* Why Repurpose Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <Badge className="mb-6 bg-[#BFFF00]/20 text-black border-0 px-5 py-2">
              <Sparkles className="h-4 w-4 mr-2" />
              Why Choose Repurpose
            </Badge>
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              Give Your Clothes
              <br />
              <span className="text-[#BFFF00]">A Second Story</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Palette,
                title: 'Unique & Personal',
                description: 'Work directly with talented Indonesian designers to create one-of-a-kind pieces that reflect your personal style and story.',
                color: 'bg-gradient-to-br from-purple-500/10 to-purple-500/5',
                iconBg: 'bg-purple-500'
              },
              {
                icon: Lightbulb,
                title: 'Sustainable Creativity',
                description: 'Extend garment life by 5-10 years through redesign. Save 80% more resources compared to buying new while supporting local artisans.',
                color: 'bg-gradient-to-br from-amber-500/10 to-amber-500/5',
                iconBg: 'bg-amber-500'
              },
              {
                icon: Heart,
                title: 'Support Local Talent',
                description: 'Empower Indonesian designers and craftspeople. Every repurpose project directly supports local creative communities.',
                color: 'bg-gradient-to-br from-rose-500/10 to-rose-500/5',
                iconBg: 'bg-rose-500'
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

      {/* Transformation Services */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              Popular Transformation Services
            </h2>
            <p className="text-black/70 text-lg">
              From simple alterations to complete redesigns, our partners offer endless possibilities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: 'Upcycle & Redesign',
                description: 'Transform outdated pieces into modern fashion statements',
                price: 'From Rp 150K',
                popular: true
              },
              {
                title: 'Custom Embroidery',
                description: 'Add personalized embroidery and decorative elements',
                price: 'From Rp 75K',
                popular: false
              },
              {
                title: 'Size Alterations',
                description: 'Perfect fit adjustments and resizing services',
                price: 'From Rp 50K',
                popular: false
              },
              {
                title: 'Patchwork & Repair',
                description: 'Creative repairs that add character and style',
                price: 'From Rp 100K',
                popular: true
              },
              {
                title: 'Dyeing & Color Change',
                description: 'Give old colors new life with eco-friendly dyes',
                price: 'From Rp 125K',
                popular: false
              },
              {
                title: 'Complete Makeover',
                description: 'Full garment transformation with designer consultation',
                price: 'From Rp 300K',
                popular: true
              }
            ].map((service, idx) => (
              <Card key={idx} className="p-6 border-2 border-black/5 hover:border-[#BFFF00] hover:shadow-xl transition-all duration-300 relative">
                {service.popular && (
                  <Badge className="absolute -top-3 right-4 bg-[#BFFF00] text-black border-0">
                    <Star className="h-3 w-3 mr-1 fill-black" />
                    Popular
                  </Badge>
                )}
                <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                  {service.title}
                </h3>
                <p className="text-black/70 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[#BFFF00]" style={{ fontWeight: 700 }}>
                    {service.price}
                  </span>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="text-black hover:text-[#BFFF00]"
                    onClick={() => onNavigate('partner')}
                  >
                    Learn More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              How Repurpose Works
            </h2>
            <p className="text-black/70 text-lg">
              Simple steps to transform your wardrobe with professional designers
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: '01',
                  title: 'Choose Your Items',
                  description: 'Select pieces from your wardrobe that need new life. Anything from jeans to jackets, dresses to bags.'
                },
                {
                  step: '02',
                  title: 'Find Your Designer',
                  description: 'Browse 150+ local designer partners. View portfolios, read reviews, and choose based on style and specialization.'
                },
                {
                  step: '03',
                  title: 'Collaborate & Create',
                  description: 'Work with your designer on concepts. They\'ll handle the transformation while keeping you updated throughout.'
                },
                {
                  step: '04',
                  title: 'Receive Your Unique Piece',
                  description: 'Get your redesigned item delivered within 2-4 weeks. Love it or we\'ll make it right with our satisfaction guarantee.'
                }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-[#BFFF00] to-[#BFFF00]/80 rounded-2xl flex items-center justify-center text-black group-hover:scale-110 transition-transform duration-300 shadow-lg">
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
      <section className="py-16 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 max-w-4xl mx-auto">
            {[
              { icon: CheckCircle2, label: 'Vetted Designers' },
              { icon: Award, label: 'Quality Guaranteed' },
              { icon: Star, label: '4.9/5 Rating' },
              { icon: Zap, label: '2-4 Week Turnaround' }
            ].map((trust, idx) => {
              const Icon = trust.icon;
              return (
                <div key={idx} className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-[#BFFF00]" />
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
            Ready to Transform Your Wardrobe?
          </h2>
          <p className="text-white/70 text-xl mb-10 max-w-2xl mx-auto">
            Connect with talented local designers and give your clothes a creative second life
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => onNavigate('partner')}
              className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-2xl hover:shadow-[0_20px_50px_rgba(191,255,0,0.3)] transition-all px-10"
            >
              <Scissors className="mr-2 h-5 w-5" />
              Browse Designer Partners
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
