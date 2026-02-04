import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { 
  ShieldCheck, 
  Eye, 
  Microscope,
  Award,
  Package,
  CheckCircle2,
  XCircle,
  Camera,
  FileText,
  Star,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface QualityProcessPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function QualityProcessPage({ onNavigate }: QualityProcessPageProps) {
  const authenticationSteps = [
    {
      step: '1',
      title: 'Initial Inspection',
      description: 'Visual examination of overall condition, labels, and authenticity markers',
      icon: Eye,
      checks: ['Brand labels & tags', 'Overall condition', 'Visible defects', 'Hardware quality'],
      color: '#3B9EFF'
    },
    {
      step: '2',
      title: 'Material Analysis',
      description: 'Detailed assessment of fabric quality, stitching, and construction',
      icon: Microscope,
      checks: ['Fabric authenticity', 'Stitching quality', 'Construction methods', 'Material composition'],
      color: '#BFFF00'
    },
    {
      step: '3',
      title: 'Brand Verification',
      description: 'Cross-reference with brand databases and authentication markers',
      icon: ShieldCheck,
      checks: ['Serial numbers', 'Date codes', 'Brand-specific features', 'Authentication databases'],
      color: '#3B9EFF'
    },
    {
      step: '4',
      title: 'Documentation',
      description: 'Comprehensive photography and condition reporting',
      icon: Camera,
      checks: ['Multi-angle photos', 'Detail close-ups', 'Condition notes', 'Measurement recording'],
      color: '#BFFF00'
    },
    {
      step: '5',
      title: 'Final Certification',
      description: 'Expert review and certificate of authenticity issuance',
      icon: Award,
      checks: ['Expert final review', 'Certificate creation', 'Quality grade assigned', 'Listing approval'],
      color: '#3B9EFF'
    }
  ];

  const qualityGrades = [
    {
      grade: 'New with Tags',
      description: 'Brand new, unworn items with original tags attached',
      icon: Sparkles,
      color: '#3B9EFF',
      features: ['Never worn', 'Original tags', 'Perfect condition', 'Original packaging']
    },
    {
      grade: 'Like New',
      description: 'Excellent condition with minimal signs of use',
      icon: Star,
      color: '#BFFF00',
      features: ['Barely worn', 'No visible flaws', 'Clean & fresh', 'May lack tags']
    },
    {
      grade: 'Very Good',
      description: 'Minor signs of wear but well-maintained',
      icon: CheckCircle2,
      color: '#3B9EFF',
      features: ['Light wear signs', 'No major defects', 'Good condition', 'Fully functional']
    },
    {
      grade: 'Good',
      description: 'Noticeable wear but still in usable condition',
      icon: Package,
      color: '#BFFF00',
      features: ['Visible wear', 'Minor imperfections', 'Clean & wearable', 'All flaws disclosed']
    }
  ];

  const rejectionReasons = [
    { reason: 'Counterfeit items', icon: XCircle },
    { reason: 'Severe damage or stains', icon: AlertTriangle },
    { reason: 'Missing authentication markers', icon: FileText },
    { reason: 'Excessive wear beyond standards', icon: XCircle },
    { reason: 'Odors that can\'t be removed', icon: AlertTriangle },
    { reason: 'Alterations affecting value', icon: XCircle }
  ];

  const guarantees = [
    {
      icon: ShieldCheck,
      title: '100% Authenticity Guarantee',
      description: 'Every item is thoroughly authenticated by our expert team. If it\'s not authentic, we don\'t list it.',
      color: '#3B9EFF'
    },
    {
      icon: Package,
      title: 'Condition Transparency',
      description: 'Detailed photos and honest descriptions of any imperfections ensure you know exactly what you\'re getting.',
      color: '#BFFF00'
    },
    {
      icon: Award,
      title: 'Quality Standards',
      description: 'We maintain strict quality standards, rejecting items that don\'t meet our criteria for condition and authenticity.',
      color: '#3B9EFF'
    },
    {
      icon: FileText,
      title: 'Certificate of Authenticity',
      description: 'All authenticated items come with a certificate detailing the verification process and quality grade.',
      color: '#BFFF00'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#3B9EFF] via-[#3B9EFF]/95 to-[#3B9EFF]/90 py-20 md:py-24 overflow-hidden">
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
                <ShieldCheck className="h-4 w-4 mr-2" />
                Quality Process
              </Badge>
              
              <h1 className="text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1 }}>
                Rigorous Authentication,<br />
                <span className="text-[#BFFF00]">Guaranteed Quality</span>
              </h1>
              
              <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto">
                Every item on Baru Lagi goes through our comprehensive 5-step authentication process 
                to ensure you receive only authentic, quality products
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="py-16 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="p-10 border-2 border-black/5 shadow-2xl bg-white">
              <div className="grid sm:grid-cols-3 gap-8 text-center">
                {[
                  { value: '100%', label: 'Authentication Rate', icon: ShieldCheck },
                  { value: '98%', label: 'Customer Satisfaction', icon: Star },
                  { value: '10K+', label: 'Items Authenticated', icon: Package }
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx}>
                      <div className="w-16 h-16 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/80 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-[#3B9EFF] mb-2" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                        {stat.value}
                      </div>
                      <p className="text-black/60" style={{ fontWeight: 600 }}>
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Authentication Process */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Our 5-Step Authentication Process
              </h2>
              <p className="text-black/60 text-lg max-w-2xl mx-auto">
                Each item undergoes rigorous inspection by our expert authenticators
              </p>
            </div>

            <div className="space-y-8">
              {authenticationSteps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <Card className="p-8 border-2 border-black/5 hover:border-[#3B9EFF]/30 hover:shadow-xl transition-all">
                      <div className="flex flex-col md:flex-row gap-8">
                        {/* Icon & Number */}
                        <div className="flex-shrink-0">
                          <div className="relative">
                            <div 
                              className="w-24 h-24 rounded-2xl flex items-center justify-center shadow-lg"
                              style={{ backgroundColor: step.color }}
                            >
                              <Icon 
                                className="h-12 w-12"
                                style={{ color: step.color === '#BFFF00' ? '#000' : '#fff' }}
                              />
                            </div>
                            <div className="absolute -top-3 -right-3 w-10 h-10 bg-black rounded-full flex items-center justify-center shadow-lg">
                              <span className="text-white" style={{ fontWeight: 900, fontSize: '1.125rem' }}>
                                {step.step}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <h3 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                            {step.title}
                          </h3>
                          <p className="text-black/70 mb-6 text-lg">
                            {step.description}
                          </p>

                          {/* Checklist */}
                          <div className="grid sm:grid-cols-2 gap-4">
                            {step.checks.map((check, checkIdx) => (
                              <div key={checkIdx} className="flex items-center gap-3">
                                <CheckCircle2 
                                  className="h-5 w-5 flex-shrink-0"
                                  style={{ color: step.color === '#BFFF00' ? '#000' : step.color }}
                                />
                                <span className="text-black/70">{check}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Grades */}
      <section className="py-20 bg-gradient-to-b from-[#E6F4FF] to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Quality Grading System
              </h2>
              <p className="text-black/60 text-lg">
                Understanding the condition of pre-loved items
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {qualityGrades.map((grade, idx) => {
                const Icon = grade.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <Card className="p-8 border-2 border-black/5 hover:shadow-xl transition-all h-full">
                      <div className="flex items-start gap-4 mb-6">
                        <div 
                          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${grade.color}${grade.color === '#BFFF00' ? '' : '20'}` }}
                        >
                          <Icon 
                            className="h-7 w-7"
                            style={{ color: grade.color === '#BFFF00' ? '#000' : grade.color }}
                          />
                        </div>
                        <div>
                          <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                            {grade.grade}
                          </h3>
                          <p className="text-black/70">
                            {grade.description}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {grade.features.map((feature, featureIdx) => (
                          <div key={featureIdx} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
                            <span className="text-sm text-black/70">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What We Reject */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900 }}>
                What We Don't Accept
              </h2>
              <p className="text-black/60 text-lg">
                Maintaining high standards means saying no to items that don't meet our criteria
              </p>
            </div>

            <Card className="p-10 border-2 border-red-100 bg-red-50/30">
              <div className="grid sm:grid-cols-2 gap-6">
                {rejectionReasons.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-red-600" />
                      </div>
                      <span style={{ fontWeight: 600 }}>{item.reason}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-8 border-t border-red-200">
                <p className="text-sm text-black/70">
                  <span style={{ fontWeight: 700 }}>Note:</span> Items that don't pass our authentication process are returned to the seller with a detailed explanation. We never compromise on quality or authenticity.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Guarantees */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Our Guarantees to You
              </h2>
              <p className="text-black/60 text-lg">
                Shop with complete confidence
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {guarantees.map((guarantee, idx) => {
                const Icon = guarantee.icon;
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
                        style={{ backgroundColor: `${guarantee.color}${guarantee.color === '#BFFF00' ? '' : '20'}` }}
                      >
                        <Icon 
                          className="h-8 w-8"
                          style={{ color: guarantee.color === '#BFFF00' ? '#000' : guarantee.color }}
                        />
                      </div>
                      <h3 className="mb-3" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                        {guarantee.title}
                      </h3>
                      <p className="text-black/70 leading-relaxed">
                        {guarantee.description}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/90">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-[#BFFF00] rounded-2xl flex items-center justify-center mx-auto mb-8">
              <ShieldCheck className="h-10 w-10 text-black" />
            </div>
            
            <h2 className="text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 900 }}>
              Shop with Confidence
            </h2>
            <p className="text-white/90 text-lg mb-10">
              Every item on Baru Lagi is backed by our rigorous authentication process and quality guarantees
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-xl h-14 px-8"
                onClick={() => onNavigate('shop-women')}
              >
                <Package className="mr-2 h-5 w-5" />
                Browse Authenticated Items
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#3B9EFF] h-14 px-8"
                onClick={() => onNavigate('faqs')}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
