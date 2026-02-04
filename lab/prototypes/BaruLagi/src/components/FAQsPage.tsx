import { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { 
  HelpCircle, 
  Search, 
  Package, 
  CreditCard, 
  RefreshCcw, 
  ShieldCheck,
  Truck,
  Mail,
  MessageCircle,
  Phone,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/language-context';

interface FAQsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function FAQsPage({ onNavigate }: FAQsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useLanguage();

  const faqCategories = [
    {
      id: 'general',
      title: 'General Questions',
      icon: HelpCircle,
      color: '#3B9EFF',
      faqs: [
        {
          question: 'What is Baru Lagi by Findit?',
          answer: 'Baru Lagi is Indonesia\'s premier circular fashion platform focusing on sustainable fashion through three pillars: Resale, Repurpose, and Recycle. We connect conscious consumers with authenticated pre-loved and repurposed fashion items from Indonesia\'s leading brands.'
        },
        {
          question: 'How does Baru Lagi ensure product authenticity?',
          answer: 'Every item undergoes a rigorous authentication process by our expert team. We verify brand labels, construction quality, materials, and unique brand identifiers. All authenticated items receive a certificate of authenticity and are backed by our 100% authenticity guarantee.'
        },
        {
          question: 'What is the Eco Coin system?',
          answer: 'Eco Coins are our rewards currency that you earn through sustainable actions like purchasing pre-loved items, dropping off clothes, and engaging with the community. You can redeem Eco Coins for discounts, exclusive items, or donate to environmental causes.'
        },
        {
          question: 'Can I sell my clothes on Baru Lagi?',
          answer: 'Absolutely! Use our Drop-Off feature to submit your items. You can choose from store drop-off, J&T pickup points, or home pickup. Once authenticated and approved, your items will be listed and you\'ll earn money and Eco Coins.'
        }
      ]
    },
    {
      id: 'orders',
      title: 'Orders & Payments',
      icon: Package,
      color: '#BFFF00',
      faqs: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept various payment methods including credit/debit cards (Visa, Mastercard), bank transfers, e-wallets (GoPay, OVO, Dana), and installment plans through partner services.'
        },
        {
          question: 'Can I modify or cancel my order?',
          answer: 'Orders can be modified or cancelled within 1 hour of placement. After that, the item may already be in preparation. Contact our support team immediately if you need to make changes.'
        },
        {
          question: 'How do I track my order?',
          answer: 'You\'ll receive a tracking number via email once your order ships. You can also track your order in real-time through the Tracking page in your account dashboard.'
        },
        {
          question: 'What if an item is out of stock?',
          answer: 'Since most items are unique pre-loved pieces, they may sell out quickly. You can add items to your wishlist and we\'ll notify you when similar items become available from the same brand.'
        }
      ]
    },
    {
      id: 'shipping',
      title: 'Shipping & Delivery',
      icon: Truck,
      color: '#3B9EFF',
      faqs: [
        {
          question: 'How long does shipping take?',
          answer: 'Standard shipping within Jakarta takes 2-3 business days. For other cities in Java, expect 3-5 business days. Outer islands may take 5-7 business days. Express shipping options are available at checkout.'
        },
        {
          question: 'Do you ship internationally?',
          answer: 'Currently, we only ship within Indonesia. We\'re working on expanding to international markets. Subscribe to our newsletter to be notified when international shipping becomes available.'
        },
        {
          question: 'What are the shipping costs?',
          answer: 'Shipping costs vary by location and order value. Orders over Rp 500,000 qualify for free standard shipping within Jakarta. Shipping calculator is available at checkout.'
        },
        {
          question: 'Can I choose a specific delivery date?',
          answer: 'Yes! During checkout, you can select your preferred delivery date. We offer scheduled delivery options to ensure you receive your items when it\'s convenient for you.'
        }
      ]
    },
    {
      id: 'returns',
      title: 'Returns & Refunds',
      icon: RefreshCcw,
      color: '#BFFF00',
      faqs: [
        {
          question: 'What is your return policy?',
          answer: 'We offer a 7-day return policy for all items. Items must be unworn, unwashed, and in original condition with all tags attached. Shipping costs for returns are covered by us for quality issues, otherwise, return shipping is the customer\'s responsibility.'
        },
        {
          question: 'How do I initiate a return?',
          answer: 'Go to your order history, select the item you wish to return, and click "Request Return". Fill out the return form with your reason, and we\'ll provide you with return instructions and a prepaid shipping label if applicable.'
        },
        {
          question: 'When will I receive my refund?',
          answer: 'Refunds are processed within 5-7 business days after we receive and inspect your return. The refund will be credited to your original payment method. Eco Coins earned from the purchase will be deducted.'
        },
        {
          question: 'Can I exchange an item instead of returning it?',
          answer: 'Yes! If you prefer an exchange, indicate this in your return request. We\'ll help you find a similar item or different size if available. Exchanges are processed as priority orders.'
        }
      ]
    },
    {
      id: 'account',
      title: 'Account & Security',
      icon: ShieldCheck,
      color: '#3B9EFF',
      faqs: [
        {
          question: 'How do I create an account?',
          answer: 'Click "Sign Up" in the top right corner. You can register using your email or link your Google/Facebook account for quick access. Verify your email to activate all features including Eco Coins tracking.'
        },
        {
          question: 'Is my payment information secure?',
          answer: 'Absolutely. We use industry-standard SSL encryption and never store your complete payment information. All transactions are processed through secure, PCI-compliant payment gateways.'
        },
        {
          question: 'How do I reset my password?',
          answer: 'Click "Forgot Password" on the login page. Enter your registered email, and we\'ll send you a secure link to reset your password. The link expires in 24 hours for security.'
        },
        {
          question: 'Can I delete my account?',
          answer: 'Yes, you can request account deletion through your account settings. Note that this will permanently delete your order history, Eco Coins, and wishlist. Active orders must be completed first.'
        }
      ]
    }
  ];

  const quickLinks = [
    { icon: Truck, title: 'Shipping Info', description: 'Delivery times & costs', page: 'shipping' },
    { icon: RefreshCcw, title: 'Returns', description: 'Easy return process', page: 'returns' },
    { icon: Mail, title: 'Contact Us', description: 'Get in touch', page: 'contact' },
    { icon: ShieldCheck, title: 'Quality Process', description: 'How we verify items', page: 'quality-process' }
  ];

  // Filter FAQs based on search
  const filteredCategories = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#3B9EFF] via-[#3B9EFF]/95 to-[#3B9EFF]/90 py-20 md:py-28 overflow-hidden">
        {/* Decorative Elements */}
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
                <HelpCircle className="h-4 w-4 mr-2" />
                Help Center
              </Badge>
              
              <h1 className="text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.1 }}>
                How Can We Help You?
              </h1>
              
              <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                Find answers to common questions about shopping, selling, and sustainability on Baru Lagi
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-black/40" />
                  <Input
                    type="text"
                    placeholder="Search for answers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-16 pl-14 pr-6 text-lg border-0 shadow-2xl bg-white"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {quickLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <Card 
                    className="p-6 border-2 border-black/5 hover:border-[#3B9EFF]/30 hover:shadow-xl transition-all cursor-pointer group bg-white"
                    onClick={() => onNavigate(link.page)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#3B9EFF]/10 to-[#BFFF00]/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="h-6 w-6 text-[#3B9EFF]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-1 flex items-center gap-2" style={{ fontWeight: 700 }}>
                          {link.title}
                          <ChevronRight className="h-4 w-4 text-[#3B9EFF] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h3>
                        <p className="text-sm text-black/60">{link.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {searchQuery && (
              <div className="mb-8">
                <p className="text-black/60">
                  Showing results for <span style={{ fontWeight: 700 }}>"{searchQuery}"</span>
                </p>
              </div>
            )}

            <div className="space-y-12">
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category, catIdx) => {
                  const Icon = category.icon;
                  return (
                    <motion.div
                      key={category.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                    >
                      <div className="mb-6">
                        <div className="flex items-center gap-3 mb-2">
                          <div 
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${category.color}20` }}
                          >
                            <Icon className="h-5 w-5" style={{ color: category.color }} />
                          </div>
                          <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>
                            {category.title}
                          </h2>
                        </div>
                      </div>

                      <Accordion type="single" collapsible className="space-y-4">
                        {category.faqs.map((faq, idx) => (
                          <AccordionItem
                            key={idx}
                            value={`${category.id}-${idx}`}
                            className="border-2 border-black/5 rounded-2xl px-6 bg-white hover:border-[#3B9EFF]/20 transition-all"
                          >
                            <AccordionTrigger className="hover:no-underline py-6">
                              <span className="text-left" style={{ fontWeight: 700, fontSize: '1.0625rem' }}>
                                {faq.question}
                              </span>
                            </AccordionTrigger>
                            <AccordionContent className="pb-6 text-black/70 leading-relaxed">
                              {faq.answer}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </motion.div>
                  );
                })
              ) : (
                <Card className="p-12 text-center border-2 border-dashed border-black/10">
                  <Search className="h-12 w-12 text-black/20 mx-auto mb-4" />
                  <h3 className="mb-2" style={{ fontWeight: 700, fontSize: '1.25rem' }}>
                    No results found
                  </h3>
                  <p className="text-black/60 mb-6">
                    We couldn't find any FAQs matching "{searchQuery}"
                  </p>
                  <Button 
                    variant="outline"
                    onClick={() => setSearchQuery('')}
                    className="border-2 border-[#3B9EFF] text-[#3B9EFF]"
                  >
                    Clear Search
                  </Button>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Still Need Help? */}
      <section className="py-16 bg-gradient-to-br from-[#E6F4FF] to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-10 md:p-12 border-2 border-[#3B9EFF]/20 bg-white shadow-xl">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/80 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="h-8 w-8 text-white" />
                </div>
                
                <h2 className="mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 800 }}>
                  Still Need Help?
                </h2>
                
                <p className="text-black/70 text-lg mb-8 max-w-2xl mx-auto">
                  Can't find what you're looking for? Our customer support team is here to help you with any questions.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 shadow-lg"
                    onClick={() => onNavigate('contact')}
                  >
                    <Mail className="mr-2 h-5 w-5" />
                    Contact Support
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-2 border-[#3B9EFF] text-[#3B9EFF]"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Call Us
                  </Button>
                </div>

                <div className="mt-8 pt-8 border-t border-black/10">
                  <p className="text-sm text-black/50">
                    Average response time: <span style={{ fontWeight: 700 }} className="text-[#3B9EFF]">2-4 hours</span>
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
