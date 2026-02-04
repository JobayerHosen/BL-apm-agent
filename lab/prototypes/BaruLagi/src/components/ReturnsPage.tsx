import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { 
  RefreshCcw, 
  CheckCircle2, 
  XCircle,
  Package,
  Truck,
  CreditCard,
  Clock,
  Shield,
  AlertTriangle,
  FileText,
  Mail
} from 'lucide-react';
import { motion } from 'motion/react';

interface ReturnsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function ReturnsPage({ onNavigate }: ReturnsPageProps) {
  const returnProcess = [
    {
      step: '1',
      title: 'Request Return',
      description: 'Submit return request through your order history',
      icon: FileText,
      time: '1 minute'
    },
    {
      step: '2',
      title: 'Get Approval',
      description: 'Receive return instructions and shipping label',
      icon: CheckCircle2,
      time: '2-4 hours'
    },
    {
      step: '3',
      title: 'Ship Item',
      description: 'Pack and ship item using provided label',
      icon: Package,
      time: '1-2 days'
    },
    {
      step: '4',
      title: 'Inspection',
      description: 'We verify item condition upon receipt',
      icon: Shield,
      time: '2-3 days'
    },
    {
      step: '5',
      title: 'Refund Issued',
      description: 'Receive refund to original payment method',
      icon: CreditCard,
      time: '5-7 days'
    }
  ];

  const returnableItems = [
    {
      icon: CheckCircle2,
      title: 'Unworn Items',
      description: 'Item must be in original, unworn condition with all tags attached',
      acceptable: true
    },
    {
      icon: CheckCircle2,
      title: 'Original Packaging',
      description: 'Item should be in original packaging when possible',
      acceptable: true
    },
    {
      icon: CheckCircle2,
      title: 'Within 7 Days',
      description: 'Returns must be initiated within 7 days of delivery',
      acceptable: true
    },
    {
      icon: XCircle,
      title: 'Worn or Altered',
      description: 'Items that have been worn, washed, or altered cannot be returned',
      acceptable: false
    },
    {
      icon: XCircle,
      title: 'Missing Tags',
      description: 'Items with removed or damaged tags are not eligible',
      acceptable: false
    },
    {
      icon: XCircle,
      title: 'Final Sale Items',
      description: 'Items marked as "Final Sale" cannot be returned',
      acceptable: false
    }
  ];

  const returnReasons = [
    { reason: 'Wrong size/fit', refundType: 'Full refund', shippingCovered: true },
    { reason: 'Item damaged/defective', refundType: 'Full refund', shippingCovered: true },
    { reason: 'Not as described', refundType: 'Full refund', shippingCovered: true },
    { reason: 'Changed my mind', refundType: 'Full refund', shippingCovered: false },
    { reason: 'Found better price', refundType: 'Full refund', shippingCovered: false },
    { reason: 'Ordered by mistake', refundType: 'Full refund', shippingCovered: false }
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
                <RefreshCcw className="h-4 w-4 mr-2" />
                Returns & Refunds
              </Badge>
              
              <h1 className="text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1 }}>
                Easy Returns, Hassle-Free
              </h1>
              
              <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-8">
                Not satisfied with your purchase? We offer a simple 7-day return policy to ensure your complete satisfaction
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6 text-white">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-[#BFFF00]" />
                  <span style={{ fontWeight: 600 }}>7-Day Return Window</span>
                </div>
                <div className="w-1 h-1 bg-white/40 rounded-full" />
                <div className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-[#BFFF00]" />
                  <span style={{ fontWeight: 600 }}>Free Return Shipping*</span>
                </div>
                <div className="w-1 h-1 bg-white/40 rounded-full" />
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-[#BFFF00]" />
                  <span style={{ fontWeight: 600 }}>Quick Refunds</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Return Policy Summary */}
      <section className="py-16 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="p-10 border-2 border-black/5 shadow-2xl bg-white">
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Clock,
                    title: '7 Days',
                    description: 'Return window from delivery date',
                    color: '#3B9EFF'
                  },
                  {
                    icon: CreditCard,
                    title: '5-7 Days',
                    description: 'Refund processing time',
                    color: '#BFFF00'
                  },
                  {
                    icon: Shield,
                    title: '100%',
                    description: 'Money-back guarantee',
                    color: '#3B9EFF'
                  }
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="text-center">
                      <div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                        style={{ backgroundColor: `${stat.color}${stat.color === '#BFFF00' ? '' : '20'}` }}
                      >
                        <Icon 
                          className="h-8 w-8"
                          style={{ color: stat.color === '#BFFF00' ? '#000' : stat.color }}
                        />
                      </div>
                      <h3 className="mb-2" style={{ fontSize: '2rem', fontWeight: 900, color: stat.color === '#BFFF00' ? '#000' : stat.color }}>
                        {stat.title}
                      </h3>
                      <p className="text-black/60">{stat.description}</p>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Return Process */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-[#E6F4FF]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900 }}>
              How Returns Work
            </h2>
            <p className="text-black/60 text-lg max-w-2xl mx-auto">
              Our simple 5-step process makes returns quick and easy
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-5 gap-6">
              {returnProcess.map((process, idx) => {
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
                    {/* Connector */}
                    {idx < returnProcess.length - 1 && (
                      <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#3B9EFF]/30 to-transparent -z-10" />
                    )}

                    <Card className="p-6 border-2 border-black/5 hover:border-[#3B9EFF]/30 hover:shadow-xl transition-all h-full">
                      <div className="text-center">
                        <div className="relative inline-block mb-4">
                          <div className="w-20 h-20 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/80 rounded-2xl flex items-center justify-center">
                            <Icon className="h-9 w-9 text-white" />
                          </div>
                          <div className="absolute -top-2 -right-2 w-7 h-7 bg-[#BFFF00] rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-black text-sm" style={{ fontWeight: 900 }}>
                              {process.step}
                            </span>
                          </div>
                        </div>
                        
                        <h3 className="mb-2" style={{ fontSize: '1.0625rem', fontWeight: 800 }}>
                          {process.title}
                        </h3>
                        
                        <p className="text-sm text-black/60 mb-3">
                          {process.description}
                        </p>

                        <Badge variant="outline" className="text-xs border-[#3B9EFF]/30 text-[#3B9EFF]">
                          <Clock className="h-3 w-3 mr-1" />
                          {process.time}
                        </Badge>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Eligible vs Non-Eligible */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900 }}>
                Return Eligibility
              </h2>
              <p className="text-black/60 text-lg">
                What can and cannot be returned
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Eligible */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                    Eligible for Return
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {returnableItems.filter(item => item.acceptable).map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Card key={idx} className="p-5 border-2 border-green-100 bg-green-50/30">
                        <div className="flex items-start gap-3">
                          <Icon className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="mb-1" style={{ fontWeight: 700 }}>
                              {item.title}
                            </h4>
                            <p className="text-sm text-black/60">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Not Eligible */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                    <XCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                    Not Eligible
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {returnableItems.filter(item => !item.acceptable).map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Card key={idx} className="p-5 border-2 border-red-100 bg-red-50/30">
                        <div className="flex items-start gap-3">
                          <Icon className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="mb-1" style={{ fontWeight: 700 }}>
                              {item.title}
                            </h4>
                            <p className="text-sm text-black/60">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Return Reasons & Policies */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontWeight: 900 }}>
                Return Reasons & Refund Types
              </h2>
              <p className="text-black/60 text-lg">
                Understanding your refund based on return reason
              </p>
            </div>

            <Card className="p-8 border-2 border-black/5">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-black/10">
                      <th className="text-left pb-4 pr-4" style={{ fontWeight: 700 }}>Return Reason</th>
                      <th className="text-left pb-4 pr-4" style={{ fontWeight: 700 }}>Refund Type</th>
                      <th className="text-left pb-4" style={{ fontWeight: 700 }}>Return Shipping</th>
                    </tr>
                  </thead>
                  <tbody>
                    {returnReasons.map((item, idx) => (
                      <tr key={idx} className="border-b border-black/5">
                        <td className="py-4 pr-4">
                          <span style={{ fontWeight: 600 }}>{item.reason}</span>
                        </td>
                        <td className="py-4 pr-4">
                          <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">
                            {item.refundType}
                          </Badge>
                        </td>
                        <td className="py-4">
                          {item.shippingCovered ? (
                            <Badge className="bg-[#BFFF00] text-black border-0">
                              We Cover
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="border-black/20 text-black/60">
                              Customer Pays
                            </Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 pt-6 border-t border-black/10">
                <div className="flex items-start gap-3 text-sm text-black/60">
                  <AlertTriangle className="h-5 w-5 text-[#3B9EFF] flex-shrink-0 mt-0.5" />
                  <p>
                    <span style={{ fontWeight: 700 }}>Note:</span> Eco Coins earned from the original purchase will be deducted from your account upon return approval.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Exchanges */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-10 md:p-12 border-2 border-[#3B9EFF]/20 bg-gradient-to-br from-[#E6F4FF] to-white">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#3B9EFF] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <RefreshCcw className="h-8 w-8 text-white" />
                </div>
                
                <h2 className="mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900 }}>
                  Prefer an Exchange?
                </h2>
                
                <p className="text-black/70 text-lg mb-8 max-w-2xl mx-auto">
                  If you need a different size or want to try another item, we offer free exchanges. Simply indicate "Exchange" when submitting your return request.
                </p>

                <div className="grid sm:grid-cols-3 gap-6 mb-8">
                  {[
                    { icon: RefreshCcw, text: 'Free Exchange Shipping' },
                    { icon: Truck, text: 'Priority Processing' },
                    { icon: CheckCircle2, text: 'Keep Your Eco Coins' }
                  ].map((benefit, idx) => {
                    const Icon = benefit.icon;
                    return (
                      <div key={idx} className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center">
                          <Icon className="h-6 w-6 text-[#3B9EFF]" />
                        </div>
                        <p className="text-sm" style={{ fontWeight: 600 }}>
                          {benefit.text}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <Button 
                  size="lg"
                  className="bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 shadow-lg"
                >
                  Request Exchange
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-black to-black/95">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-[#BFFF00] mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900 }}>
            Need Help with a Return?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto text-lg">
            Our customer support team is ready to assist you with your return
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-lg"
              onClick={() => onNavigate('contact')}
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Support
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-black"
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
