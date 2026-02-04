import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { 
  Truck, 
  Package, 
  Clock, 
  MapPin, 
  CheckCircle2,
  Zap,
  Ship,
  Home,
  Store,
  Calendar,
  AlertCircle,
  Globe
} from 'lucide-react';
import { motion } from 'motion/react';

interface ShippingPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function ShippingPage({ onNavigate }: ShippingPageProps) {
  const shippingOptions = [
    {
      id: 'standard',
      name: 'Standard Shipping',
      icon: Truck,
      time: '3-5 Business Days',
      price: 'Rp 25,000',
      description: 'Reliable delivery for most locations across Indonesia',
      features: ['Track your order', 'Signature required', 'Eco-friendly packaging'],
      color: '#3B9EFF'
    },
    {
      id: 'express',
      name: 'Express Shipping',
      icon: Zap,
      time: '1-2 Business Days',
      price: 'Rp 50,000',
      description: 'Fast delivery for urgent orders',
      features: ['Priority handling', 'Real-time tracking', 'Same-day dispatch'],
      color: '#BFFF00',
      popular: true
    },
    {
      id: 'nextday',
      name: 'Next Day Delivery',
      icon: Ship,
      time: 'Next Business Day',
      price: 'Rp 75,000',
      description: 'Guaranteed next-day delivery for Jakarta area',
      features: ['Order by 2 PM', 'Weekend delivery available', 'Premium handling'],
      color: '#3B9EFF'
    }
  ];

  const deliveryLocations = [
    { area: 'Jakarta & Tangerang', standard: '2-3 days', express: '1 day', nextDay: 'Next day' },
    { area: 'Bandung & Bekasi', standard: '3-4 days', express: '1-2 days', nextDay: 'Next day' },
    { area: 'Surabaya', standard: '3-5 days', express: '2 days', nextDay: 'Not available' },
    { area: 'Bali', standard: '4-6 days', express: '2-3 days', nextDay: 'Not available' },
    { area: 'Outer Islands', standard: '5-7 days', express: '3-4 days', nextDay: 'Not available' }
  ];

  const shippingProcess = [
    {
      step: '1',
      title: 'Order Confirmed',
      description: 'Your order is received and payment verified',
      icon: CheckCircle2,
      color: '#3B9EFF'
    },
    {
      step: '2',
      title: 'Quality Check',
      description: 'Item undergoes final authentication and packaging',
      icon: Package,
      color: '#3B9EFF'
    },
    {
      step: '3',
      title: 'Dispatched',
      description: 'Package handed to courier with tracking number',
      icon: Truck,
      color: '#BFFF00'
    },
    {
      step: '4',
      title: 'Delivered',
      description: 'Item delivered to your doorstep',
      icon: Home,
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
                <Truck className="h-4 w-4 mr-2" />
                Shipping & Delivery
              </Badge>
              
              <h1 className="text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1 }}>
                Fast & Sustainable Delivery
              </h1>
              
              <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto">
                We deliver your sustainable fashion choices across Indonesia with care and eco-friendly packaging
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Free Shipping Banner */}
      <section className="py-12 bg-gradient-to-r from-[#BFFF00] to-[#BFFF00]/90">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center flex-shrink-0">
              <Package className="h-8 w-8 text-[#BFFF00]" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 900 }} className="mb-1">
                Free Shipping Over Rp 500,000
              </h2>
              <p className="text-black/70 text-lg">
                On all orders within Jakarta and surrounding areas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Options */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900 }}>
              Choose Your Delivery Speed
            </h2>
            <p className="text-black/60 text-lg max-w-2xl mx-auto">
              Select the shipping option that works best for you
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {shippingOptions.map((option, idx) => {
              const Icon = option.icon;
              return (
                <motion.div
                  key={option.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className={`p-8 border-2 hover:shadow-2xl transition-all relative ${
                    option.popular ? 'border-[#3B9EFF] shadow-xl' : 'border-black/5'
                  }`}>
                    {option.popular && (
                      <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#3B9EFF] text-white border-0 shadow-lg">
                        Most Popular
                      </Badge>
                    )}
                    
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                      style={{ backgroundColor: `${option.color}${option.id === 'express' ? '' : '20'}` }}
                    >
                      <Icon 
                        className="h-8 w-8"
                        style={{ color: option.id === 'express' ? '#000' : option.color }}
                      />
                    </div>

                    <h3 className="mb-2" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                      {option.name}
                    </h3>
                    
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-[#3B9EFF]" style={{ fontSize: '2rem', fontWeight: 900 }}>
                        {option.price}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-4 pb-4 border-b border-black/10">
                      <Clock className="h-5 w-5 text-black/40" />
                      <span className="text-black/70" style={{ fontWeight: 600 }}>
                        {option.time}
                      </span>
                    </div>

                    <p className="text-black/60 mb-6">
                      {option.description}
                    </p>

                    <div className="space-y-3">
                      {option.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-[#BFFF00] flex-shrink-0 mt-0.5" />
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
      </section>

      {/* Delivery Timeline */}
      <section className="py-16 bg-gradient-to-b from-[#E6F4FF] to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900 }}>
                Delivery Times by Location
              </h2>
              <p className="text-black/60 text-lg">
                Estimated delivery times for different regions in Indonesia
              </p>
            </div>

            <Card className="p-8 border-2 border-black/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-black/10">
                      <th className="text-left pb-4 pr-4" style={{ fontWeight: 700 }}>Location</th>
                      <th className="text-left pb-4 pr-4" style={{ fontWeight: 700 }}>Standard</th>
                      <th className="text-left pb-4 pr-4" style={{ fontWeight: 700 }}>Express</th>
                      <th className="text-left pb-4" style={{ fontWeight: 700 }}>Next Day</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deliveryLocations.map((location, idx) => (
                      <tr key={idx} className="border-b border-black/5">
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-[#3B9EFF]" />
                            <span style={{ fontWeight: 600 }}>{location.area}</span>
                          </div>
                        </td>
                        <td className="py-4 pr-4 text-black/70">{location.standard}</td>
                        <td className="py-4 pr-4 text-black/70">{location.express}</td>
                        <td className="py-4">
                          <span className={location.nextDay === 'Not available' ? 'text-black/40' : 'text-black/70'}>
                            {location.nextDay}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Shipping Process */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900 }}>
                How Shipping Works
              </h2>
              <p className="text-black/60 text-lg">
                Track your order every step of the way
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {shippingProcess.map((process, idx) => {
                const Icon = process.icon;
                return (
                  <motion.div
                    key={idx}
                    className="relative"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    {/* Connector Line */}
                    {idx < shippingProcess.length - 1 && (
                      <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#3B9EFF]/30 to-transparent -z-10" />
                    )}

                    <div className="text-center">
                      <div 
                        className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg relative"
                        style={{ backgroundColor: process.color }}
                      >
                        <Icon className="h-10 w-10 text-white" />
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-black rounded-full flex items-center justify-center shadow-lg">
                          <span className="text-white" style={{ fontWeight: 900 }}>
                            {process.step}
                          </span>
                        </div>
                      </div>
                      
                      <h3 className="mb-2" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
                        {process.title}
                      </h3>
                      <p className="text-sm text-black/60">
                        {process.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Important Information */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-8 text-center" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900 }}>
              Important Shipping Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Calendar,
                  title: 'Processing Time',
                  description: 'Orders are processed within 24 hours on business days. Orders placed after 2 PM will be processed the next business day.'
                },
                {
                  icon: Store,
                  title: 'Store Pickup',
                  description: 'Free pickup available at our Jakarta showroom. Select "Store Pickup" at checkout and collect within 7 days.'
                },
                {
                  icon: AlertCircle,
                  title: 'Customs & Duties',
                  description: 'Currently shipping within Indonesia only. All prices include local taxes. International shipping coming soon.'
                },
                {
                  icon: Globe,
                  title: 'Eco-Friendly Packaging',
                  description: 'All orders use recycled and biodegradable packaging materials. We\'re committed to sustainable delivery.'
                }
              ].map((info, idx) => {
                const Icon = info.icon;
                return (
                  <Card key={idx} className="p-6 border-2 border-black/5 hover:border-[#3B9EFF]/30 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#3B9EFF]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-[#3B9EFF]" />
                      </div>
                      <div>
                        <h3 className="mb-2" style={{ fontWeight: 700, fontSize: '1.0625rem' }}>
                          {info.title}
                        </h3>
                        <p className="text-sm text-black/70 leading-relaxed">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/90">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-white mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900 }}>
            Questions About Shipping?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto text-lg">
            Our customer support team is here to help with any delivery questions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-lg"
              onClick={() => onNavigate('contact')}
            >
              Contact Support
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[#3B9EFF]"
              onClick={() => onNavigate('faqs')}
            >
              View FAQs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
