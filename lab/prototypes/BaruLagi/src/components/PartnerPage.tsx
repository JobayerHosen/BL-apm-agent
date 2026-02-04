import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { CheckCircle, TrendingUp, Users, Globe, Building2, Sparkles, Target, Leaf, Award, Handshake, Store, ChartBar, Shield, ArrowRight, Rocket, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PartnerPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function PartnerPage({ onNavigate }: PartnerPageProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brandName: '',
    companyName: '',
    email: '',
    phone: '',
    website: '',
    category: '',
    description: '',
    annualProduction: '',
    sustainabilityPractices: '',
  });

  const handleSubmit = () => {
    if (!formData.brandName || !formData.email || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }
    setStep(2);
    toast.success('Application submitted successfully!');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Ultra Bold */}
      <section className="relative bg-black text-white py-32 overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '80px 80px'
            }}
          />
        </div>

        {/* Gradient Overlays */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#3B9EFF]/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#BFFF00]/20 rounded-full blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <Badge className="mb-8 bg-[#BFFF00] text-black border-0 px-8 py-3 hover:bg-[#BFFF00]/90">
              <Sparkles className="h-5 w-5 mr-2" />
              <span style={{ fontWeight: 800 }}>PARTNERSHIP OPPORTUNITIES</span>
            </Badge>
            
            <h1 className="mb-8" style={{ fontSize: 'clamp(3.5rem, 8vw, 6.5rem)', fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.03em' }}>
              PARTNER WITH
              <br />
              <span className="text-[#BFFF00]">BARU LAGI</span>
            </h1>
            
            <p className="mb-12 leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '1.375rem', fontWeight: 500, color: 'rgba(255,255,255,0.9)' }}>
              Join Indonesia's leading circular fashion platform. Connect with <span style={{ fontWeight: 800 }}>125K+</span> conscious consumers, amplify your brand's sustainability story, and drive real business growth.
            </p>
            
            <Button 
              size="lg"
              onClick={() => {
                const formElement = document.getElementById('partner-form');
                formElement?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-2xl hover:shadow-[0_20px_60px_rgba(191,255,0,0.4)] transition-all duration-300 px-12 py-7 rounded-xl"
              style={{ fontWeight: 900, fontSize: '1.125rem' }}
            >
              APPLY NOW
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar - Bold & Impactful */}
      <section className="py-20 bg-gradient-to-r from-[#3B9EFF] via-[#3B9EFF] to-[#2563eb] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-4 gap-12 max-w-6xl mx-auto">
            {[
              { value: '30+', label: 'PARTNER BRANDS', icon: Store },
              { value: '125K+', label: 'ACTIVE MEMBERS', icon: Users },
              { value: '52K+', label: 'MONTHLY SALES', icon: TrendingUp },
              { value: '98%', label: 'SATISFACTION RATE', icon: Award }
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div 
                  key={idx} 
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                    <Icon className="h-10 w-10 text-[#BFFF00]" />
                  </div>
                  <p className="mb-2 text-[#BFFF00]" style={{ fontSize: '3.5rem', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.02em' }}>
                    {stat.value}
                  </p>
                  <p className="text-white/90 uppercase tracking-widest" style={{ fontSize: '0.875rem', fontWeight: 800 }}>
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Partner Section - Strong Typography */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-4xl mx-auto">
            <Badge className="mb-6 bg-[#3B9EFF]/10 text-[#3B9EFF] border-0 px-6 py-2.5">
              <span style={{ fontWeight: 800 }}>WHY CHOOSE US</span>
            </Badge>
            <h2 className="mb-6" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              GROW YOUR BRAND WITH<br />
              <span className="text-[#3B9EFF]">INDONESIA'S #1 CIRCULAR</span><br />
              <span className="text-[#3B9EFF]">FASHION PLATFORM</span>
            </h2>
            <p className="text-black/70 leading-relaxed" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
              Everything you need to succeed in the sustainable fashion marketplace
            </p>
          </div>

          <div className="max-w-7xl mx-auto space-y-32">
            {/* Benefit 1 - Reach Customers */}
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-black/5">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1760302318620-261f5e4d1940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcmV0YWlsJTIwc3RvcmUlMjBjdXN0b21lcnMlMjBzaG9wcGluZ3xlbnwxfHx8fDE3NjI3NTQ5MjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Fashion retail customers"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#3B9EFF] to-[#2563eb] rounded-3xl flex items-center justify-center mb-8 shadow-xl">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="mb-6" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
                  REACH 300K+<br />
                  CONSCIOUS CONSUMERS
                </h3>
                <p className="text-black/70 mb-8 leading-relaxed" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                  Access Indonesia's fastest-growing community of sustainable fashion enthusiasts. Our members actively seek quality brands that share their values.
                </p>
                <ul className="space-y-4">
                  {[
                    'Target audience already interested in sustainable fashion',
                    'Higher conversion rates than traditional marketplaces',
                    'Built-in customer trust through platform verification',
                    'Access to detailed customer insights and preferences'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-7 h-7 bg-[#3B9EFF] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-black/80" style={{ fontSize: '1rem', fontWeight: 600 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Benefit 2 - Brand Visibility */}
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-2 md:order-1"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#BFFF00] to-[#a3d600] rounded-3xl flex items-center justify-center mb-8 shadow-xl">
                  <Target className="h-10 w-10 text-black" />
                </div>
                <h3 className="mb-6" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
                  AMPLIFY YOUR<br />
                  SUSTAINABILITY STORY
                </h3>
                <p className="text-black/70 mb-8 leading-relaxed" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                  Showcase your brand's commitment to sustainability and stand out in a marketplace that celebrates eco-conscious fashion.
                </p>
                <ul className="space-y-4">
                  {[
                    'Dedicated brand profile page with your story',
                    'Featured in sustainability-focused marketing campaigns',
                    'Verified badge builds instant credibility',
                    'Social media promotion to our engaged community'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-7 h-7 bg-[#BFFF00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="h-4 w-4 text-black" />
                      </div>
                      <span className="text-black/80" style={{ fontSize: '1rem', fontWeight: 600 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 md:order-2"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-black/5">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1588768921672-12779d0e1c61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb24lMjBicmFuZHxlbnwxfHx8fDE3NjI3NTQ5MjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Sustainable fashion brand"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              </motion.div>
            </div>

            {/* Benefit 3 - Business Growth */}
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-black/5">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1730382624761-af8112d26209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGdyb3d0aCUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzYyNzI4NzU1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Business growth"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mb-8 shadow-xl">
                  <TrendingUp className="h-10 w-10 text-white" />
                </div>
                <h3 className="mb-6" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
                  DRIVE REAL<br />
                  REVENUE GROWTH
                </h3>
                <p className="text-black/70 mb-8 leading-relaxed" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                  Our partners see an average <span style={{ fontWeight: 900 }}>40% increase</span> in sales within the first 6 months. We provide the tools and support you need to succeed.
                </p>
                <ul className="space-y-4">
                  {[
                    'Zero upfront costs - only pay commission on sales',
                    'Real-time analytics dashboard to track performance',
                    'Nationwide logistics network handles fulfillment',
                    'Marketing support and promotional opportunities'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-black/80" style={{ fontSize: '1rem', fontWeight: 600 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Benefit 4 - Support */}
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-2 md:order-1"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mb-8 shadow-xl">
                  <Handshake className="h-10 w-10 text-white" />
                </div>
                <h3 className="mb-6" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900, lineHeight: 1.2, letterSpacing: '-0.01em' }}>
                  PERSONAL<br />
                  PARTNERSHIP MANAGER
                </h3>
                <p className="text-black/70 mb-8 leading-relaxed" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                  You're not just a number. Every partner gets a dedicated account manager who helps you maximize your success on our platform.
                </p>
                <ul className="space-y-4">
                  {[
                    'One-on-one onboarding and training sessions',
                    'Regular strategy calls to optimize performance',
                    'Priority support via WhatsApp and email',
                    'Quarterly business reviews and insights'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-7 h-7 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-black/80" style={{ fontSize: '1rem', fontWeight: 600 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 md:order-2"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-black/5">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1733815055491-aee59e27cd98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHBhcnRuZXJzaGlwfGVufDF8fHx8MTc2Mjc1NDkyNHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Team collaboration"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Benefits Grid - Bold Cards */}
      <section className="py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-4xl mx-auto">
            <h2 className="mb-6" style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              EVERYTHING YOU NEED<br />
              <span className="text-[#3B9EFF]">TO SUCCEED</span>
            </h2>
            <p className="text-black/70 leading-relaxed" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
              Comprehensive tools and support for your brand's growth
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                icon: ChartBar,
                title: 'ADVANCED ANALYTICS',
                description: 'Real-time dashboard with sales metrics, customer insights, and performance trends to drive data-based decisions',
                color: 'from-[#3B9EFF]/20 to-[#3B9EFF]/5',
                iconBg: 'bg-gradient-to-br from-[#3B9EFF] to-[#2563eb]',
                iconColor: 'text-white'
              },
              {
                icon: Shield,
                title: 'QUALITY ASSURANCE',
                description: 'We authenticate and verify all products to maintain platform trust and credibility with consumers',
                color: 'from-emerald-500/20 to-emerald-500/5',
                iconBg: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
                iconColor: 'text-white'
              },
              {
                icon: Globe,
                title: 'NATIONAL DISTRIBUTION',
                description: 'Access our logistics network across major Indonesian cities with fast fulfillment and tracking',
                color: 'from-amber-500/20 to-amber-500/5',
                iconBg: 'bg-gradient-to-br from-amber-500 to-amber-600',
                iconColor: 'text-white'
              },
              {
                icon: Leaf,
                title: 'SUSTAINABILITY BADGE',
                description: 'Highlight your eco-friendly practices with our verified sustainability certification and badges',
                color: 'from-green-500/20 to-green-500/5',
                iconBg: 'bg-gradient-to-br from-green-500 to-green-600',
                iconColor: 'text-white'
              },
              {
                icon: Award,
                title: 'FEATURED PLACEMENTS',
                description: 'Regular opportunities to be featured in our marketing campaigns, homepage, and newsletter',
                color: 'from-purple-500/20 to-purple-500/5',
                iconBg: 'bg-gradient-to-br from-purple-500 to-purple-600',
                iconColor: 'text-white'
              },
              {
                icon: Users,
                title: 'COMMUNITY EVENTS',
                description: 'Participate in exclusive partner events, workshops, and networking sessions throughout the year',
                color: 'from-rose-500/20 to-rose-500/5',
                iconBg: 'bg-gradient-to-br from-rose-500 to-rose-600',
                iconColor: 'text-white'
              }
            ].map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className={`p-10 border-4 border-black/5 hover:border-black/10 hover:shadow-2xl transition-all duration-300 h-full bg-gradient-to-br ${benefit.color}`}>
                    <div className={`w-20 h-20 ${benefit.iconBg} rounded-3xl flex items-center justify-center mb-8 shadow-xl`}>
                      <Icon className={`h-10 w-10 ${benefit.iconColor}`} />
                    </div>
                    <h3 className="mb-4 uppercase tracking-tight" style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.01em' }}>
                      {benefit.title}
                    </h3>
                    <p className="text-black/70 leading-relaxed" style={{ fontSize: '1.0625rem', fontWeight: 500 }}>
                      {benefit.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#3B9EFF]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#BFFF00]/10 rounded-full blur-[120px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Rocket className="h-24 w-24 text-[#BFFF00] mx-auto mb-8" />
            <h2 className="mb-8" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              READY TO GROW<br />
              <span className="text-[#BFFF00]">YOUR BRAND?</span>
            </h2>
            <p className="mb-12 leading-relaxed" style={{ fontSize: '1.375rem', fontWeight: 500, color: 'rgba(255,255,255,0.9)' }}>
              Join 30+ successful brands already partnering with Baru Lagi.<br />
              Start your application today and get a response within <span style={{ fontWeight: 800 }}>3-5 business days</span>.
            </p>
            <Button 
              size="lg"
              onClick={() => {
                const formElement = document.getElementById('partner-form');
                formElement?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-2xl hover:shadow-[0_20px_60px_rgba(191,255,0,0.4)] transition-all duration-300 px-12 py-7 rounded-xl"
              style={{ fontWeight: 900, fontSize: '1.125rem' }}
            >
              START YOUR APPLICATION
              <Zap className="ml-3 h-6 w-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Application Form - Bold Design */}
      <section id="partner-form" className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {step === 1 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card className="p-12 md:p-16 border-4 border-black/10 shadow-2xl rounded-3xl">
                  <div className="text-center mb-12">
                    <div className="w-24 h-24 bg-gradient-to-br from-[#3B9EFF] to-[#2563eb] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                      <Building2 className="h-12 w-12 text-white" />
                    </div>
                    <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900, letterSpacing: '-0.02em' }}>
                      APPLY TO BECOME<br />
                      A PARTNER
                    </h2>
                    <p className="text-black/60 leading-relaxed" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                      Fill in your details and we'll review your application<br />
                      within <span style={{ fontWeight: 800 }}>3-5 business days</span>
                    </p>
                  </div>

                  <div className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-black mb-3 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                          BRAND NAME *
                        </Label>
                        <Input
                          className="border-2 border-black/20 focus:border-[#3B9EFF] h-14 text-base rounded-xl"
                          placeholder="e.g., Erigo, Shopatvelvet"
                          value={formData.brandName}
                          onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                          required
                          style={{ fontWeight: 600 }}
                        />
                      </div>
                      <div>
                        <Label className="text-black mb-3 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                          COMPANY NAME *
                        </Label>
                        <Input
                          className="border-2 border-black/20 focus:border-[#3B9EFF] h-14 text-base rounded-xl"
                          placeholder="Legal company name"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          style={{ fontWeight: 600 }}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-black mb-3 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                          EMAIL ADDRESS *
                        </Label>
                        <Input
                          className="border-2 border-black/20 focus:border-[#3B9EFF] h-14 text-base rounded-xl"
                          type="email"
                          placeholder="contact@yourbrand.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          style={{ fontWeight: 600 }}
                        />
                      </div>
                      <div>
                        <Label className="text-black mb-3 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                          PHONE NUMBER *
                        </Label>
                        <Input
                          className="border-2 border-black/20 focus:border-[#3B9EFF] h-14 text-base rounded-xl"
                          type="tel"
                          placeholder="+62 812 3456 7890"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          style={{ fontWeight: 600 }}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-black mb-3 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                          WEBSITE
                        </Label>
                        <Input
                          className="border-2 border-black/20 focus:border-[#3B9EFF] h-14 text-base rounded-xl"
                          placeholder="https://yourbrand.com"
                          value={formData.website}
                          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          style={{ fontWeight: 600 }}
                        />
                      </div>
                      <div>
                        <Label className="text-black mb-3 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                          CATEGORY
                        </Label>
                        <Input
                          className="border-2 border-black/20 focus:border-[#3B9EFF] h-14 text-base rounded-xl"
                          placeholder="e.g., Streetwear, Modest Fashion"
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          style={{ fontWeight: 600 }}
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-black mb-3 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                        BRAND DESCRIPTION
                      </Label>
                      <Textarea
                        className="border-2 border-black/20 focus:border-[#3B9EFF] min-h-[140px] text-base rounded-xl resize-none"
                        placeholder="Tell us about your brand's story, values, and products..."
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        style={{ fontWeight: 500 }}
                      />
                    </div>

                    <div>
                      <Label className="text-black mb-3 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                        ANNUAL PRODUCTION VOLUME
                      </Label>
                      <Input
                        className="border-2 border-black/20 focus:border-[#3B9EFF] h-14 text-base rounded-xl"
                        placeholder="Estimated number of items per year"
                        value={formData.annualProduction}
                        onChange={(e) => setFormData({ ...formData, annualProduction: e.target.value })}
                        style={{ fontWeight: 600 }}
                      />
                    </div>

                    <div>
                      <Label className="text-black mb-3 block" style={{ fontWeight: 800, fontSize: '0.9375rem' }}>
                        SUSTAINABILITY PRACTICES
                      </Label>
                      <Textarea
                        className="border-2 border-black/20 focus:border-[#3B9EFF] min-h-[140px] text-base rounded-xl resize-none"
                        placeholder="Describe your current sustainability initiatives and practices..."
                        value={formData.sustainabilityPractices}
                        onChange={(e) => setFormData({ ...formData, sustainabilityPractices: e.target.value })}
                        style={{ fontWeight: 500 }}
                      />
                    </div>

                    <div className="pt-8 flex gap-4">
                      <Button 
                        className="flex-1 bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 h-16 rounded-xl shadow-xl"
                        onClick={handleSubmit}
                        style={{ fontWeight: 900, fontSize: '1.0625rem' }}
                      >
                        SUBMIT APPLICATION
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-2 border-black/20 hover:bg-black/5 h-16 rounded-xl"
                        onClick={() => onNavigate('brands')}
                        style={{ fontWeight: 800, fontSize: '1rem' }}
                      >
                        VIEW PARTNERS
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <Card className="p-16 md:p-20 border-4 border-[#3B9EFF]/20 text-center shadow-2xl rounded-3xl bg-gradient-to-br from-[#E6F4FF] to-white">
                  <div className="w-32 h-32 bg-gradient-to-br from-[#BFFF00] to-[#a3d600] rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl">
                    <CheckCircle className="h-16 w-16 text-black" />
                  </div>
                  <h2 className="mb-6" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900, letterSpacing: '-0.02em' }}>
                    APPLICATION<br />
                    <span className="text-[#3B9EFF]">SUBMITTED!</span>
                  </h2>
                  <p className="text-black/70 mb-12 max-w-2xl mx-auto leading-relaxed" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                    Thank you for your interest in partnering with Baru Lagi! Our team will review your application and get back to you within <span style={{ fontWeight: 800 }}>3-5 business days</span>.
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button 
                      className="bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 h-14 px-10 rounded-xl shadow-xl"
                      onClick={() => onNavigate('home')}
                      style={{ fontWeight: 900, fontSize: '1rem' }}
                    >
                      BACK TO HOME
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-2 border-black/20 hover:bg-black/5 h-14 px-10 rounded-xl"
                      onClick={() => onNavigate('brands')}
                      style={{ fontWeight: 800, fontSize: '1rem' }}
                    >
                      VIEW PARTNERS
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
