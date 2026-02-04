import { useState } from 'react';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Users, 
  Heart,
  MessageCircle,
  Share2,
  Award,
  TrendingUp,
  Sparkles,
  Globe,
  Instagram,
  Twitter,
  Facebook,
  Mail,
  Calendar,
  MapPin,
  Leaf,
  ShoppingBag,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface CommunityPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function CommunityPage({ onNavigate }: CommunityPageProps) {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Welcome to the community! Check your email for confirmation.');
    setEmail('');
  };

  const communityStats = [
    { value: '15K+', label: 'Active Members', icon: Users, color: '#3B9EFF' },
    { value: '52K+', label: 'Items Exchanged', icon: ShoppingBag, color: '#BFFF00' },
    { value: '850T', label: 'CO₂ Saved Together', icon: Leaf, color: '#3B9EFF' },
    { value: '98%', label: 'Satisfaction Rate', icon: Star, color: '#BFFF00' }
  ];

  const topMembers = [
    {
      name: 'Rina Wijaya',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      ecoCoins: 2850,
      itemsSold: 45,
      itemsBought: 32,
      badge: 'Sustainability Champion'
    },
    {
      name: 'Maya Kusuma',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
      ecoCoins: 2640,
      itemsSold: 38,
      itemsBought: 28,
      badge: 'Circular Fashion Leader'
    },
    {
      name: 'Dewi Lestari',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      ecoCoins: 2510,
      itemsSold: 42,
      itemsBought: 25,
      badge: 'Eco Warrior'
    },
    {
      name: 'Sarah Putri',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      ecoCoins: 2380,
      itemsSold: 35,
      itemsBought: 30,
      badge: 'Green Fashion Advocate'
    }
  ];

  const stories = [
    {
      author: 'Lina Chen',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
      title: 'How I Built My Sustainable Wardrobe',
      excerpt: 'Transitioning to circular fashion changed not just my closet, but my entire perspective on consumption...',
      likes: 234,
      comments: 18
    },
    {
      author: 'Ahmad Rizky',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800',
      title: 'Earning While Decluttering',
      excerpt: 'I sold 25 items in my first month and earned enough to upgrade my wardrobe with quality pre-loved pieces...',
      likes: 189,
      comments: 23
    },
    {
      author: 'Sari Indah',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400',
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800',
      title: 'Finding Designer Pieces at Amazing Prices',
      excerpt: 'Baru Lagi helped me discover authenticated designer items I never thought I could afford...',
      likes: 312,
      comments: 31
    }
  ];

  const events = [
    {
      title: 'Sustainable Fashion Workshop',
      date: 'Dec 15, 2024',
      time: '2:00 PM - 5:00 PM',
      location: 'Jakarta Creative Hub',
      attendees: 45,
      type: 'Workshop',
      image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=600'
    },
    {
      title: 'Community Swap Meet',
      date: 'Dec 22, 2024',
      time: '10:00 AM - 4:00 PM',
      location: 'SCBD Jakarta',
      attendees: 120,
      type: 'Event',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600'
    },
    {
      title: 'Circular Fashion Panel Discussion',
      date: 'Jan 5, 2025',
      time: '6:00 PM - 8:00 PM',
      location: 'Online via Zoom',
      attendees: 200,
      type: 'Webinar',
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600'
    }
  ];

  const benefits = [
    {
      icon: Award,
      title: 'Exclusive Rewards',
      description: 'Earn Eco Coins, unlock special badges, and get early access to premium items',
      color: '#3B9EFF'
    },
    {
      icon: Users,
      title: 'Connect & Share',
      description: 'Join a community of like-minded individuals passionate about sustainable fashion',
      color: '#BFFF00'
    },
    {
      icon: Sparkles,
      title: 'Learn & Grow',
      description: 'Access workshops, styling tips, and sustainability education',
      color: '#3B9EFF'
    },
    {
      icon: Globe,
      title: 'Make an Impact',
      description: 'See your environmental contribution and join collective action for change',
      color: '#BFFF00'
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
                <Users className="h-4 w-4 mr-2" />
                Community
              </Badge>
              
              <h1 className="text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, lineHeight: 1.05 }}>
                Join Indonesia's<br />
                <span className="text-[#BFFF00]">Circular Fashion Movement</span>
              </h1>
              
              <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
                Connect with 15,000+ conscious consumers, share your sustainable fashion journey, 
                and be part of a community creating real environmental impact
              </p>

              <Button 
                size="lg"
                className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-xl h-14 px-10"
              >
                Join the Community
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-16 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {communityStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <Card className="p-8 text-center border-2 border-black/5 hover:shadow-2xl transition-all bg-white">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                      style={{ backgroundColor: `${stat.color}${stat.color === '#BFFF00' ? '' : '20'}` }}
                    >
                      <Icon 
                        className="h-8 w-8"
                        style={{ color: stat.color === '#BFFF00' ? '#000' : stat.color }}
                      />
                    </div>
                    <div 
                      className="mb-2"
                      style={{ 
                        fontSize: '2.5rem', 
                        fontWeight: 900, 
                        lineHeight: 1,
                        color: stat.color
                      }}
                    >
                      {stat.value}
                    </div>
                    <p className="text-black/60" style={{ fontWeight: 600 }}>
                      {stat.label}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Benefits */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Why Join Our Community?
              </h2>
              <p className="text-black/60 text-lg max-w-2xl mx-auto">
                Be part of something bigger than fashion
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {benefits.map((benefit, idx) => {
                const Icon = benefit.icon;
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
                        style={{ backgroundColor: `${benefit.color}${benefit.color === '#BFFF00' ? '' : '20'}` }}
                      >
                        <Icon 
                          className="h-8 w-8"
                          style={{ color: benefit.color === '#BFFF00' ? '#000' : benefit.color }}
                        />
                      </div>
                      <h3 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                        {benefit.title}
                      </h3>
                      <p className="text-black/70 leading-relaxed text-lg">
                        {benefit.description}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Top Members */}
      <section className="py-20 bg-gradient-to-b from-[#E6F4FF] to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Top Community Members
              </h2>
              <p className="text-black/60 text-lg">
                Celebrating our sustainability champions
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {topMembers.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className="p-6 text-center border-2 border-black/5 hover:shadow-xl transition-all relative overflow-hidden group">
                    {/* Rank Badge */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-[#BFFF00] rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-black" style={{ fontWeight: 900 }}>
                        #{idx + 1}
                      </span>
                    </div>

                    <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-[#3B9EFF]/20 group-hover:border-[#3B9EFF] transition-all">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>

                    <h3 className="mb-2" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
                      {member.name}
                    </h3>

                    <Badge className="mb-4 bg-[#3B9EFF]/10 text-[#3B9EFF] border-0">
                      <Award className="h-3 w-3 mr-1" />
                      {member.badge}
                    </Badge>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between py-2 border-t border-black/5">
                        <span className="text-black/60">Eco Coins</span>
                        <span className="text-[#BFFF00]" style={{ fontWeight: 700 }}>
                          {member.ecoCoins.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2 border-t border-black/5">
                        <span className="text-black/60">Items Sold</span>
                        <span style={{ fontWeight: 700 }}>{member.itemsSold}</span>
                      </div>
                      <div className="flex items-center justify-between py-2 border-t border-black/5">
                        <span className="text-black/60">Items Bought</span>
                        <span style={{ fontWeight: 700 }}>{member.itemsBought}</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community Stories */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Community Stories
              </h2>
              <p className="text-black/60 text-lg">
                Real experiences from our community members
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {stories.map((story, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className="overflow-hidden border-2 border-black/5 hover:shadow-2xl transition-all group cursor-pointer">
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                      <ImageWithFallback
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={story.avatar} alt={story.author} />
                          <AvatarFallback>{story.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: '0.9375rem' }}>
                            {story.author}
                          </p>
                        </div>
                      </div>

                      <h3 className="mb-3" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
                        {story.title}
                      </h3>
                      
                      <p className="text-black/70 text-sm mb-4 line-clamp-2">
                        {story.excerpt}
                      </p>

                      <div className="flex items-center gap-4 pt-4 border-t border-black/5 text-sm text-black/60">
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          <span>{story.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-4 w-4" />
                          <span>{story.comments}</span>
                        </div>
                        <Button variant="ghost" size="sm" className="ml-auto p-0 h-auto">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', fontWeight: 900 }}>
                Upcoming Events
              </h2>
              <p className="text-black/60 text-lg">
                Join us for workshops, meetups, and webinars
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {events.map((event, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className="overflow-hidden border-2 border-black/5 hover:shadow-xl transition-all h-full">
                    <div className="aspect-video overflow-hidden bg-gray-100 relative">
                      <ImageWithFallback
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-4 right-4 bg-[#3B9EFF] text-white border-0 shadow-lg">
                        {event.type}
                      </Badge>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="mb-4" style={{ fontSize: '1.125rem', fontWeight: 800 }}>
                        {event.title}
                      </h3>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3 text-sm text-black/70">
                          <Calendar className="h-4 w-4 text-[#3B9EFF]" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-black/70">
                          <Clock className="h-4 w-4 text-[#3B9EFF]" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-black/70">
                          <MapPin className="h-4 w-4 text-[#3B9EFF]" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-black/70">
                          <Users className="h-4 w-4 text-[#3B9EFF]" />
                          <span>{event.attendees} attending</span>
                        </div>
                      </div>

                      <Button 
                        className="w-full bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90"
                        size="sm"
                      >
                        Register Now
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-10 md:p-12 border-0 shadow-2xl">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-[#3B9EFF] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Mail className="h-8 w-8 text-white" />
                </div>
                
                <h2 className="mb-4" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 900 }}>
                  Stay Connected
                </h2>
                <p className="text-black/70 text-lg">
                  Get community updates, event invitations, and exclusive content
                </p>
              </div>

              <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
                <div className="flex gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-14 border-2 border-black/10"
                  />
                  <Button 
                    type="submit"
                    size="lg"
                    className="bg-[#3B9EFF] text-white hover:bg-[#3B9EFF]/90 px-8 h-14"
                  >
                    Join
                  </Button>
                </div>
              </form>

              <div className="flex items-center justify-center gap-6 mt-8 pt-8 border-t border-black/10">
                <p className="text-sm text-black/60">Follow us:</p>
                {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    className="hover:bg-[#3B9EFF]/10 rounded-full w-10 h-10 p-0"
                  >
                    <Icon className="h-5 w-5 text-[#3B9EFF]" />
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
