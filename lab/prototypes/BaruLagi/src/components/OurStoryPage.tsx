import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { 
  Heart, 
  Leaf, 
  Users,
  Target,
  Lightbulb,
  Award,
  Globe,
  TrendingUp,
  Sparkles,
  Store,
  Package,
  RefreshCcw
} from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OurStoryPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function OurStoryPage({ onNavigate }: OurStoryPageProps) {
  const milestones = [
    {
      year: '2022',
      title: 'The Beginning',
      description: 'Founded with a mission to revolutionize Indonesia\'s fashion industry through sustainability',
      icon: Lightbulb,
      color: '#3B9EFF'
    },
    {
      year: '2023',
      title: 'Platform Launch',
      description: 'Launched Baru Lagi marketplace connecting conscious consumers with pre-loved fashion',
      icon: Sparkles,
      color: '#BFFF00'
    },
    {
      year: '2023',
      title: 'Brand Partnerships',
      description: 'Partnered with 50+ Indonesian fashion brands to authenticate and resell pre-loved items',
      icon: Store,
      color: '#3B9EFF'
    },
    {
      year: '2024',
      title: 'Eco Coins Launch',
      description: 'Introduced our rewards system to incentivize sustainable fashion choices',
      icon: Award,
      color: '#BFFF00'
    },
    {
      year: '2024',
      title: '10K+ Active Users',
      description: 'Reached 10,000+ conscious consumers and saved 850 tons of CO₂',
      icon: Users,
      color: '#3B9EFF'
    },
    {
      year: '2025',
      title: 'Expanding Impact',
      description: 'Continuing to grow our community and environmental impact across Indonesia',
      icon: TrendingUp,
      color: '#BFFF00'
    }
  ];

  const values = [
    {
      icon: Leaf,
      title: 'Sustainability First',
      description: 'Every decision we make prioritizes environmental impact and circular economy principles',
      color: '#3B9EFF'
    },
    {
      icon: Heart,
      title: 'Community Driven',
      description: 'We build meaningful connections between conscious consumers, sellers, and brands',
      color: '#BFFF00'
    },
    {
      icon: Award,
      title: 'Quality & Authenticity',
      description: 'Rigorous authentication ensures every item meets our high standards',
      color: '#3B9EFF'
    },
    {
      icon: Target,
      title: 'Transparency',
      description: 'Open and honest about our processes, impact, and journey toward sustainability',
      color: '#BFFF00'
    }
  ];

  const team = [
    {
      name: 'Sarah Wijaya',
      role: 'Co-Founder & CEO',
      bio: 'Former fashion industry executive turned sustainability advocate',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400'
    },
    {
      name: 'Ahmad Rahman',
      role: 'Co-Founder & CTO',
      bio: 'Tech entrepreneur passionate about using technology for environmental good',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400'
    },
    {
      name: 'Maya Kusuma',
      role: 'Head of Sustainability',
      bio: 'Environmental scientist dedicated to measuring and maximizing our impact',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400'
    },
    {
      name: 'Budi Santoso',
      role: 'Head of Brand Partnerships',
      bio: '15+ years experience building partnerships in Indonesian fashion',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#3B9EFF] via-[#3B9EFF]/95 to-[#3B9EFF]/90 py-24 md:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#BFFF00]/20 rounded-full -translate-y-32 translate-x-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full translate-y-32 -translate-x-32 blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-[#BFFF00] text-black border-0 shadow-lg">
                <Heart className="h-4 w-4 mr-2" />
                Our Story
              </Badge>
              
              <h1 className="text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.05 }}>
                Fashion That Cares for<br />
                <span className="text-[#BFFF00]">People & Planet</span>
              </h1>
              
              <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Baru Lagi by Findit is Indonesia's pioneering circular fashion platform, 
                connecting conscious consumers with authenticated pre-loved and repurposed fashion 
                from the country's leading brands.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: '10K+', label: 'Active Members', icon: Users },
              { value: '50+', label: 'Brand Partners', icon: Store },
              { value: '52K+', label: 'Items Resold', icon: Package },
              { value: '850T', label: 'CO₂ Saved', icon: Leaf }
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
                  <div className="w-14 h-14 bg-[#BFFF00] rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-7 w-7 text-black" />
                  </div>
                  <div className="text-[#BFFF00] mb-2" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-sm uppercase tracking-wider" style={{ fontWeight: 600 }}>
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-[#3B9EFF]/10 text-[#3B9EFF] border-0">
                <Target className="h-4 w-4 mr-2" />
                Our Mission
              </Badge>
              
              <h2 className="mb-6" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Transforming Fashion Through Circular Economy
              </h2>
              
              <div className="space-y-4 text-black/70 text-lg leading-relaxed">
                <p>
                  We believe that fashion doesn't have to come at the cost of our planet. 
                  Baru Lagi was born from a simple yet powerful idea: what if we could make 
                  sustainable fashion accessible, desirable, and rewarding?
                </p>
                <p>
                  Our mission is to revolutionize Indonesia's fashion industry by creating 
                  a thriving circular economy where quality clothing gets a second, third, 
                  and fourth life. We're building a community of conscious consumers who 
                  understand that every purchase is a vote for the kind of world we want to live in.
                </p>
                <p>
                  Through our three pillars—Resale, Repurpose, and Recycle—we're proving 
                  that sustainability and style can coexist beautifully.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 mt-8">
                {[
                  { icon: RefreshCcw, label: 'Resale', color: '#3B9EFF' },
                  { icon: Sparkles, label: 'Repurpose', color: '#BFFF00' },
                  { icon: Leaf, label: 'Recycle', color: '#3B9EFF' }
                ].map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={idx} className="text-center p-4 rounded-2xl border-2 border-black/5 hover:border-[#3B9EFF]/30 transition-all">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"
                        style={{ backgroundColor: `${pillar.color}${pillar.color === '#BFFF00' ? '' : '20'}` }}
                      >
                        <Icon 
                          className="h-6 w-6"
                          style={{ color: pillar.color === '#BFFF00' ? '#000' : pillar.color }}
                        />
                      </div>
                      <p style={{ fontWeight: 700 }}>{pillar.label}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
                  alt="Sustainable fashion"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#BFFF00] rounded-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gradient-to-b from-[#E6F4FF] to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Our Core Values
              </h2>
              <p className="text-black/60 text-lg max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <Card className="p-8 border-2 border-black/5 hover:border-[#3B9EFF]/30 hover:shadow-xl transition-all h-full">
                      <div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                        style={{ backgroundColor: `${value.color}${value.color === '#BFFF00' ? '' : '20'}` }}
                      >
                        <Icon 
                          className="h-8 w-8"
                          style={{ color: value.color === '#BFFF00' ? '#000' : value.color }}
                        />
                      </div>
                      <h3 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                        {value.title}
                      </h3>
                      <p className="text-black/70 leading-relaxed">
                        {value.description}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Our Journey
              </h2>
              <p className="text-black/60 text-lg">
                From idea to Indonesia's leading circular fashion platform
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#3B9EFF] via-[#BFFF00] to-[#3B9EFF] -translate-x-1/2" />

              <div className="space-y-12">
                {milestones.map((milestone, idx) => {
                  const Icon = milestone.icon;
                  const isEven = idx % 2 === 0;
                  
                  return (
                    <motion.div
                      key={idx}
                      className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                      initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                    >
                      {/* Content */}
                      <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                        <Card className="p-6 border-2 border-black/5 hover:shadow-xl transition-all inline-block w-full md:w-auto">
                          <div className="text-[#3B9EFF] mb-2" style={{ fontSize: '1.5rem', fontWeight: 900 }}>
                            {milestone.year}
                          </div>
                          <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                            {milestone.title}
                          </h3>
                          <p className="text-black/70">
                            {milestone.description}
                          </p>
                        </Card>
                      </div>

                      {/* Icon */}
                      <div className="relative flex-shrink-0 z-10">
                        <div 
                          className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                          style={{ backgroundColor: milestone.color }}
                        >
                          <Icon 
                            className="h-8 w-8"
                            style={{ color: milestone.color === '#BFFF00' ? '#000' : '#fff' }}
                          />
                        </div>
                      </div>

                      {/* Spacer */}
                      <div className="flex-1 hidden md:block" />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Meet Our Team
              </h2>
              <p className="text-black/60 text-lg">
                Passionate people driving change in Indonesian fashion
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className="overflow-hidden border-2 border-black/5 hover:shadow-xl transition-all group">
                    <div className="aspect-square overflow-hidden bg-gray-100">
                      <ImageWithFallback
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="mb-1" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
                        {member.name}
                      </h3>
                      <p className="text-[#3B9EFF] mb-3" style={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                        {member.role}
                      </p>
                      <p className="text-sm text-black/60 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/90">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 900 }}>
              Join Our Mission
            </h2>
            <p className="text-white/90 text-lg mb-10">
              Be part of Indonesia's circular fashion revolution. Every purchase, every sale, every choice makes a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-xl h-14 px-8"
                onClick={() => onNavigate('shop-women')}
              >
                <Package className="mr-2 h-5 w-5" />
                Start Shopping
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#3B9EFF] h-14 px-8"
                onClick={() => onNavigate('sustainability')}
              >
                Learn About Our Impact
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
