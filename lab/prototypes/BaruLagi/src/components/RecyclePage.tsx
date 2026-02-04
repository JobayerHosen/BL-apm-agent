import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Recycle, 
  ArrowRight, 
  Sparkles,
  Leaf,
  TrendingUp,
  CheckCircle2,
  Globe,
  Award,
  Package,
  Zap,
  ShieldCheck,
  Heart,
  Users
} from 'lucide-react';

interface RecyclePageProps {
  onNavigate: (page: string) => void;
}

export function RecyclePage({ onNavigate }: RecyclePageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-emerald-500 to-emerald-600 text-white py-32 overflow-hidden">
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
              <Recycle className="h-4 w-4 mr-2" />
              Textile Innovation
            </Badge>
            
            <h1 className="mb-6" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.1 }}>
              Recycle
              <br />
              <span className="text-[#BFFF00]">Close the Loop</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
              Turn unwanted clothing into new materials through Indonesia's most advanced textile recycling program. Zero waste, maximum impact.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => onNavigate('drop')}
                className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-2xl hover:shadow-[0_20px_50px_rgba(191,255,0,0.3)] transition-all px-10"
              >
                <Package className="mr-2 h-5 w-5" />
                Drop Off Items to Recycle
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => onNavigate('impact')}
                className="border-2 border-white text-[rgb(0,0,0)] hover:bg-white hover:text-emerald-600 transition-all px-10"
              >
                View Our Impact
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Recycle, value: '50K+', label: 'Items Recycled', color: 'text-emerald-500' },
              { icon: Globe, value: '1M kg', label: 'CO₂ Saved', color: 'text-[#3B9EFF]' },
              { icon: Award, value: '95%', label: 'Waste Diverted', color: 'text-[#BFFF00]' },
              { icon: Users, value: '25K+', label: 'Active Contributors', color: 'text-emerald-500' }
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

      {/* Why Recycle Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <Badge className="mb-6 bg-emerald-500/10 text-emerald-600 border-0 px-5 py-2">
              <Sparkles className="h-4 w-4 mr-2" />
              Why Choose Recycle
            </Badge>
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              The Most Sustainable
              <br />
              <span className="text-emerald-500">End-of-Life Solution</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Globe,
                title: 'Maximum Environmental Impact',
                description: 'Prevent textiles from landfills and incineration. Every kg recycled saves 20kg of CO₂ and 5,000L of water.',
                color: 'bg-gradient-to-br from-emerald-500/10 to-emerald-500/5',
                iconBg: 'bg-emerald-500'
              },
              {
                icon: Zap,
                title: 'Advanced Technology',
                description: 'State-of-the-art textile recycling facilities turn old fabrics into new yarn, insulation, and other high-value materials.',
                color: 'bg-gradient-to-br from-[#3B9EFF]/10 to-[#3B9EFF]/5',
                iconBg: 'bg-[#3B9EFF]'
              },
              {
                icon: Heart,
                title: 'Earn Eco Coins',
                description: 'Get rewarded for your contribution. Earn 100-500 Eco Coins per drop that can be redeemed for vouchers and discounts.',
                color: 'bg-gradient-to-br from-amber-500/10 to-amber-500/5',
                iconBg: 'bg-amber-500'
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

      {/* What We Accept */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              What We Accept
            </h2>
            <p className="text-black/70 text-lg">
              We recycle all types of textiles, regardless of condition
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                category: 'Clothing',
                items: ['T-shirts', 'Jeans', 'Dresses', 'Jackets', 'Underwear'],
                icon: '👕'
              },
              {
                category: 'Accessories',
                items: ['Bags', 'Belts', 'Scarves', 'Hats', 'Gloves'],
                icon: '👜'
              },
              {
                category: 'Footwear',
                items: ['Sneakers', 'Boots', 'Sandals', 'Slippers', 'Any shoes'],
                icon: '👟'
              },
              {
                category: 'Home Textiles',
                items: ['Bedsheets', 'Towels', 'Curtains', 'Blankets', 'Cushions'],
                icon: '🛏️'
              }
            ].map((category, idx) => (
              <Card key={idx} className="p-6 border-2 border-black/5 hover:border-emerald-500 hover:shadow-xl transition-all duration-300">
                <div className="text-5xl mb-4 text-center">{category.icon}</div>
                <h3 className="mb-3 text-center" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                  {category.category}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center text-sm text-black/70">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-full px-6 py-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span className="text-black/70">
                <span style={{ fontWeight: 700 }}>Any condition accepted:</span> Torn, stained, worn out, or damaged
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              How Recycling Works
            </h2>
            <p className="text-black/70 text-lg">
              From your closet to new materials in four simple steps
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: '01',
                  title: 'Collect Items',
                  description: 'Gather any unwanted textiles - any condition, any type. Items too worn for resale or repurpose are perfect for recycling.'
                },
                {
                  step: '02',
                  title: 'Choose Drop Method',
                  description: 'Drop off at 120+ partner stores, schedule J&T pickup, or request home collection. We make it convenient for you.'
                },
                {
                  step: '03',
                  title: 'Sorting & Processing',
                  description: 'Our facilities sort by material type and process through mechanical or chemical recycling to create new raw materials.'
                },
                {
                  step: '04',
                  title: 'New Life Cycle',
                  description: 'Recycled materials become new yarn, insulation, carpet padding, and more. You earn Eco Coins and track your impact.'
                }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg">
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

      {/* Environmental Impact */}
      <section className="py-24 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
                Every Item Makes a Difference
              </h2>
              <p className="text-white/90 text-lg">
                Your contribution to textile recycling has real, measurable impact
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  metric: '20 kg',
                  label: 'CO₂ Saved',
                  description: 'Per kilogram recycled vs landfill'
                },
                {
                  metric: '5,000 L',
                  label: 'Water Conserved',
                  description: 'Compared to making new textiles'
                },
                {
                  metric: '95%',
                  label: 'Waste Diverted',
                  description: 'From landfills and incineration'
                }
              ].map((impact, idx) => (
                <div key={idx} className="text-center p-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
                  <p className="mb-2 text-[#BFFF00]" style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>
                    {impact.metric}
                  </p>
                  <p className="mb-1" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                    {impact.label}
                  </p>
                  <p className="text-white/70 text-sm">
                    {impact.description}
                  </p>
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
              { icon: ShieldCheck, label: 'Certified Facilities' },
              { icon: CheckCircle2, label: 'Zero Landfill Guarantee' },
              { icon: Award, label: 'ISO 14001 Certified' },
              { icon: TrendingUp, label: 'Full Transparency' }
            ].map((trust, idx) => {
              const Icon = trust.icon;
              return (
                <div key={idx} className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-emerald-500" />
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
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="mb-6" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900, lineHeight: 1.2 }}>
            Ready to Make an Impact?
          </h2>
          <p className="text-white/70 text-xl mb-10 max-w-2xl mx-auto">
            Start your textile recycling journey today and be part of Indonesia's circular fashion revolution
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => onNavigate('drop')}
              className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-2xl hover:shadow-[0_20px_50px_rgba(191,255,0,0.3)] transition-all px-10"
            >
              <Recycle className="mr-2 h-5 w-5" />
              Start Recycling Now
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => onNavigate('home')}
              className="border-2 border-white/30 text-[rgb(0,0,0)] hover:bg-white/10 transition-all px-10"
            >
              Explore Other Pillars
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
