import { useState } from 'react';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  MessageCircle,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';

interface ContactPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent successfully! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      info: 'support@barulagi.com',
      description: 'Response within 2-4 hours',
      action: 'Send Email',
      color: '#3B9EFF'
    },
    {
      icon: Phone,
      title: 'Call Us',
      info: '+62 21 1234 5678',
      description: 'Mon-Fri, 9AM-6PM WIB',
      action: 'Call Now',
      color: '#BFFF00'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      info: 'Available Now',
      description: 'Instant support',
      action: 'Start Chat',
      color: '#3B9EFF'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      info: 'Jakarta HQ',
      description: 'By appointment only',
      action: 'Get Directions',
      color: '#BFFF00'
    }
  ];

  const socialLinks = [
    { icon: Instagram, name: 'Instagram', handle: '@barulagi', color: '#E4405F' },
    { icon: Facebook, name: 'Facebook', handle: 'BaruLagiID', color: '#1877F2' },
    { icon: Twitter, name: 'Twitter', handle: '@barulagi', color: '#1DA1F2' },
    { icon: Youtube, name: 'YouTube', handle: 'Baru Lagi', color: '#FF0000' }
  ];

  const faqs = [
    {
      question: 'How long does shipping take?',
      answer: '2-5 business days within Indonesia'
    },
    {
      question: 'What is your return policy?',
      answer: '7-day returns on unworn items'
    },
    {
      question: 'How do I track my order?',
      answer: 'Check your email for tracking link'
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
                <Mail className="h-4 w-4 mr-2" />
                Contact Us
              </Badge>
              
              <h1 className="text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.1 }}>
                We're Here to Help
              </h1>
              
              <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto">
                Have questions? Need support? Our team is ready to assist you with anything you need
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {contactMethods.map((method, idx) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <Card className="p-6 border-2 border-black/5 hover:border-[#3B9EFF]/30 hover:shadow-2xl transition-all group cursor-pointer bg-white h-full">
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: `${method.color}${method.color === '#BFFF00' ? '' : '20'}` }}
                    >
                      <Icon 
                        className="h-7 w-7"
                        style={{ color: method.color === '#BFFF00' ? '#000' : method.color }}
                      />
                    </div>
                    <h3 className="mb-2" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
                      {method.title}
                    </h3>
                    <p className="text-black mb-1" style={{ fontWeight: 600 }}>
                      {method.info}
                    </p>
                    <p className="text-sm text-black/60 mb-4">
                      {method.description}
                    </p>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="w-full group-hover:bg-[#3B9EFF]/10 transition-colors"
                      style={{ color: method.color === '#BFFF00' ? '#000' : method.color }}
                    >
                      {method.action}
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-8">
                  <h2 className="mb-3" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900 }}>
                    Send Us a Message
                  </h2>
                  <p className="text-black/60 text-lg">
                    Fill out the form below and we'll get back to you as soon as possible
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" style={{ fontWeight: 600 }}>
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-2 h-12 border-2 border-black/10 focus:border-[#3B9EFF]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" style={{ fontWeight: 600 }}>
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-2 h-12 border-2 border-black/10 focus:border-[#3B9EFF]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject" style={{ fontWeight: 600 }}>
                      Subject *
                    </Label>
                    <Input
                      id="subject"
                      type="text"
                      required
                      placeholder="How can we help?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="mt-2 h-12 border-2 border-black/10 focus:border-[#3B9EFF]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" style={{ fontWeight: 600 }}>
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      required
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="mt-2 min-h-[150px] border-2 border-black/10 focus:border-[#3B9EFF] resize-none"
                    />
                  </div>

                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 shadow-lg h-14"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>

                  <p className="text-sm text-black/50 text-center">
                    We typically respond within 2-4 hours during business hours
                  </p>
                </form>
              </motion.div>

              {/* Info & FAQs */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-8"
              >
                {/* Office Hours */}
                <Card className="p-8 border-2 border-black/5 bg-gradient-to-br from-[#E6F4FF] to-white">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-[#3B9EFF] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                        Office Hours
                      </h3>
                      <p className="text-black/60">
                        We're available to help you during these times
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {[
                      { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM WIB' },
                      { day: 'Saturday', hours: '10:00 AM - 4:00 PM WIB' },
                      { day: 'Sunday & Holidays', hours: 'Closed' }
                    ].map((schedule, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b border-black/5 last:border-0">
                        <span style={{ fontWeight: 600 }}>{schedule.day}</span>
                        <span className="text-black/60">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Location */}
                <Card className="p-8 border-2 border-black/5">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-[#BFFF00] rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-black" />
                    </div>
                    <div>
                      <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                        Visit Our Office
                      </h3>
                      <p className="text-black/70 mb-4">
                        Jl. Sudirman Kav. 52-53<br />
                        SCBD, Jakarta Selatan 12190<br />
                        Indonesia
                      </p>
                      <Button 
                        variant="outline"
                        size="sm"
                        className="border-2 border-[#3B9EFF] text-[#3B9EFF]"
                      >
                        Get Directions
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Quick FAQs */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-[#3B9EFF]/10 rounded-xl flex items-center justify-center">
                      <HelpCircle className="h-5 w-5 text-[#3B9EFF]" />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                      Quick Answers
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                      <Card key={idx} className="p-4 border-2 border-black/5 hover:border-[#3B9EFF]/20 transition-all">
                        <p className="mb-2" style={{ fontWeight: 700, fontSize: '0.9375rem' }}>
                          {faq.question}
                        </p>
                        <p className="text-sm text-black/60">
                          {faq.answer}
                        </p>
                      </Card>
                    ))}
                  </div>

                  <Button 
                    variant="ghost"
                    className="w-full mt-4 text-[#3B9EFF]"
                    onClick={() => onNavigate('faqs')}
                  >
                    View All FAQs
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900 }}>
              Connect With Us
            </h2>
            <p className="text-black/60 text-lg mb-10">
              Follow us on social media for updates, tips, and exclusive offers
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                  >
                    <Card className="p-6 border-2 border-black/5 hover:shadow-xl transition-all group cursor-pointer">
                      <div 
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: `${social.color}15` }}
                      >
                        <Icon 
                          className="h-8 w-8"
                          style={{ color: social.color }}
                        />
                      </div>
                      <h3 className="mb-1" style={{ fontWeight: 700 }}>
                        {social.name}
                      </h3>
                      <p className="text-sm text-black/60">
                        {social.handle}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Response Time Banner */}
      <section className="py-12 bg-gradient-to-r from-[#3B9EFF] to-[#3B9EFF]/90">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 bg-[#BFFF00] rounded-2xl flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="h-8 w-8 text-black" />
            </div>
            <div>
              <h2 className="text-white mb-1" style={{ fontSize: '1.75rem', fontWeight: 900 }}>
                Average Response Time: 2-4 Hours
              </h2>
              <p className="text-white/90 text-lg">
                We're committed to providing quick and helpful support
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
