import { useState } from 'react';
import { ShoppingBag, User, Heart, Menu, Search, Coins, Globe, Package, Settings, LogOut, Recycle, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { useCart } from '../lib/cart-context';
import { useWishlist } from '../lib/wishlist-context';
import { useCoins } from '../lib/coin-context';
import { useLanguage } from '../lib/language-context';
import { useUser } from '../lib/user-context';
import { toast } from 'sonner';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  onCartClick: () => void;
}

// Mobile Menu Item Component
interface MobileMenuItemProps {
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  badge?: number;
  onClick: () => void;
}

function MobileMenuItem({ label, icon, active, badge, onClick }: MobileMenuItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between p-4 rounded-xl transition-all active:scale-95 ${
        active ? 'bg-[#3B9EFF]/10 text-[#3B9EFF]' : 'hover:bg-black/5 text-black'
      }`}
    >
      <div className="flex items-center gap-3">
        {icon && <span className={active ? 'text-[#3B9EFF]' : 'text-black/60'}>{icon}</span>}
        <span style={{ fontWeight: active ? 700 : 600 }}>{label}</span>
      </div>
      {badge !== undefined && badge > 0 && (
        <Badge className="bg-[#BFFF00] text-black border-0">
          {badge}
        </Badge>
      )}
      {!badge && <ChevronRight className="h-5 w-5 text-black/30" />}
    </button>
  );
}

export function Header({ onNavigate, currentPage, onCartClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const { balance } = useCoins();
  const { language, setLanguage, t } = useLanguage();
  const { user, isLoggedIn, login, logout } = useUser();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    onNavigate('home');
    setMobileMenuOpen(false);
  };

  const handleMobileNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onNavigate('home')}
              className="text-black hover:opacity-70 transition-opacity"
            >
              <div className="flex flex-col items-start">
                <span className="tracking-tight leading-none text-black" style={{ fontSize: '1.75rem', letterSpacing: '-0.02em' }}>
                  <span style={{ fontWeight: 800 }}>Baru</span>
                  <span style={{ fontWeight: 300 }}>Lagi</span>
                </span>
              </div>
            </button>
            <a
              href="https://findit.id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-black/50 hover:text-[#3B9EFF] transition-colors leading-none self-end mb-1"
              style={{ fontWeight: 500 }}
            >
              by Findit
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => onNavigate('shop-women')}
              className={`hover:text-[#3B9EFF] transition-colors ${currentPage === 'shop-women' ? 'text-[#3B9EFF]' : 'text-black'}`}
            >
              {t('nav.women')}
            </button>
            <button 
              onClick={() => onNavigate('shop-men')}
              className={`hover:text-[#3B9EFF] transition-colors ${currentPage === 'shop-men' ? 'text-[#3B9EFF]' : 'text-black'}`}
            >
              {t('nav.men')}
            </button>
            <button 
              onClick={() => onNavigate('shop-kids')}
              className={`hover:text-[#3B9EFF] transition-colors ${currentPage === 'shop-kids' ? 'text-[#3B9EFF]' : 'text-black'}`}
            >
              {t('nav.kids') || 'Kids'}
            </button>
            <button 
              onClick={() => onNavigate('brands')}
              className={`hover:text-[#3B9EFF] transition-colors ${currentPage === 'brands' ? 'text-[#3B9EFF]' : 'text-black'}`}
            >
              {t('nav.brands')}
            </button>
            <button 
              onClick={() => onNavigate('partner')}
              className={`hover:text-[#3B9EFF] transition-colors ${currentPage === 'partner' ? 'text-[#3B9EFF]' : 'text-black'}`}
            >
              {t('nav.partner')}
            </button>
            <button 
              onClick={() => onNavigate('impact')}
              className={`hover:text-[#3B9EFF] transition-colors ${currentPage === 'impact' ? 'text-[#3B9EFF]' : 'text-black'}`}
            >
              {t('nav.impact')}
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 hover:bg-[#3B9EFF]/10 rounded-lg transition-colors group"
              title="Change Language"
            >
              <Globe className="h-4 w-4 text-black/60 group-hover:text-[#3B9EFF]" />
              <span className="text-sm text-black/70 group-hover:text-[#3B9EFF]" style={{ fontWeight: 600 }}>
                {language === 'en' ? 'EN' : 'ID'}
              </span>
            </button>

            {/* Coin Balance - Desktop */}
            <button
              onClick={() => onNavigate('dashboard')}
              className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white rounded-full transition-all shadow-md hover:shadow-lg group"
            >
              <Coins className="h-4 w-4 group-hover:rotate-12 transition-transform" />
              <span style={{ fontWeight: 800, fontSize: '0.875rem' }}>{balance}</span>
            </button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden md:flex hover:bg-[#3B9EFF]/10 hover:text-[#3B9EFF]"
              onClick={() => onNavigate('search')}
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:bg-[#3B9EFF]/10 hover:text-[#3B9EFF] relative"
              onClick={() => onNavigate('favourites')}
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full" style={{ fontWeight: 700 }}>
                  {wishlist.length}
                </span>
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:bg-[#3B9EFF]/10 hover:text-[#3B9EFF] relative"
              onClick={onCartClick}
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#BFFF00] text-black text-xs w-5 h-5 flex items-center justify-center rounded-full" style={{ fontWeight: 700 }}>
                  {totalItems}
                </span>
              )}
            </Button>
            {isLoggedIn && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="hidden md:block hover:opacity-70 transition-opacity focus:outline-none">
                    <Avatar className="w-9 h-9 border-2 border-[#3B9EFF]/20">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="bg-[#3B9EFF] text-white text-xs" style={{ fontWeight: 700 }}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-3 py-2 border-b border-gray-100">
                    <p style={{ fontWeight: 700 }} className="text-sm">{user.name}</p>
                    <p className="text-xs text-black/60">{user.email}</p>
                  </div>
                  <DropdownMenuItem onClick={() => onNavigate('profile')} className="cursor-pointer">
                    <User className="h-4 w-4 mr-2" />
                    My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onNavigate('orders')} className="cursor-pointer">
                    <Package className="h-4 w-4 mr-2" />
                    My Orders
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onNavigate('tracking')} className="cursor-pointer">
                    <Recycle className="h-4 w-4 mr-2" />
                    Track My Drops
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onNavigate('favourites')} className="cursor-pointer">
                    <Heart className="h-4 w-4 mr-2" />
                    Wishlist
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onNavigate('rewards')} className="cursor-pointer">
                    <Coins className="h-4 w-4 mr-2" />
                    Eco Rewards
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => toast.info('Settings coming soon!')} className="cursor-pointer">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    Log Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button 
                variant="ghost" 
                size="icon" 
                className="hidden md:flex hover:bg-[#3B9EFF]/10 hover:text-[#3B9EFF]"
                onClick={() => {
                  // Mock auto-login for demo purposes
                  login('demo@example.com', 'password');
                  toast.success('Welcome back, Sarah!');
                  onNavigate('profile');
                }}
              >
                <User className="h-5 w-5" />
              </Button>
            )}
            
            {/* Mobile Menu Button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="md:hidden hover:bg-[#3B9EFF]/10"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] sm:w-[400px] p-0">
                <div className="flex flex-col h-full">
                  {/* Menu Header */}
                  <SheetHeader className="border-b border-black/10 p-6 pb-4">
                    <div className="flex items-center justify-between">
                      <SheetTitle className="text-left">
                        <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>Menu</span>
                      </SheetTitle>
                    </div>
                  </SheetHeader>

                  <div className="flex-1 overflow-y-auto">
                    {/* User Profile Section */}
                    {isLoggedIn && user ? (
                      <div className="p-6 border-b border-black/10">
                        <div className="flex items-center gap-4 mb-4">
                          <Avatar className="w-16 h-16 border-2 border-[#3B9EFF]/20">
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback className="bg-[#3B9EFF] text-white" style={{ fontWeight: 700 }}>
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p style={{ fontWeight: 700 }} className="text-black mb-1">{user.name}</p>
                            <p className="text-sm text-black/60">{user.email}</p>
                          </div>
                        </div>
                        
                        {/* Eco Coins Badge */}
                        <button
                          onClick={() => handleMobileNavigate('dashboard')}
                          className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-amber-400 to-amber-500 rounded-xl text-white active:scale-95 transition-transform"
                        >
                          <div className="flex items-center gap-2">
                            <Coins className="h-5 w-5" />
                            <span style={{ fontWeight: 700 }}>Eco Coins</span>
                          </div>
                          <span style={{ fontWeight: 900, fontSize: '1.125rem' }}>{balance}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="p-6 border-b border-black/10">
                        <Button 
                          onClick={() => {
                            login('demo@example.com', 'password');
                            toast.success('Welcome back, Sarah!');
                            handleMobileNavigate('profile');
                          }}
                          className="w-full bg-[#3B9EFF] hover:bg-[#3B9EFF]/90"
                          style={{ fontWeight: 700 }}
                        >
                          <User className="h-5 w-5 mr-2" />
                          Sign In / Sign Up
                        </Button>
                      </div>
                    )}

                    {/* Main Navigation */}
                    <div className="p-6 space-y-1">
                      <p className="text-xs text-black/50 uppercase tracking-wider mb-3" style={{ fontWeight: 700 }}>Shop</p>
                      <MobileMenuItem 
                        label={t('nav.women')}
                        active={currentPage === 'shop-women'}
                        onClick={() => handleMobileNavigate('shop-women')}
                      />
                      <MobileMenuItem 
                        label={t('nav.men')}
                        active={currentPage === 'shop-men'}
                        onClick={() => handleMobileNavigate('shop-men')}
                      />
                      <MobileMenuItem 
                        label={t('nav.kids') || 'Kids'}
                        active={currentPage === 'shop-kids'}
                        onClick={() => handleMobileNavigate('shop-kids')}
                      />
                      <MobileMenuItem 
                        label={t('nav.brands')}
                        active={currentPage === 'brands'}
                        onClick={() => handleMobileNavigate('brands')}
                      />
                    </div>

                    {/* Account Section */}
                    {isLoggedIn && (
                      <div className="p-6 pt-0 space-y-1">
                        <p className="text-xs text-black/50 uppercase tracking-wider mb-3" style={{ fontWeight: 700 }}>Account</p>
                        <MobileMenuItem 
                          icon={<User className="h-5 w-5" />}
                          label="My Profile"
                          onClick={() => handleMobileNavigate('profile')}
                        />
                        <MobileMenuItem 
                          icon={<Package className="h-5 w-5" />}
                          label="My Orders"
                          onClick={() => handleMobileNavigate('orders')}
                        />
                        <MobileMenuItem 
                          icon={<Heart className="h-5 w-5" />}
                          label="Wishlist"
                          badge={wishlist.length}
                          onClick={() => handleMobileNavigate('favourites')}
                        />
                        <MobileMenuItem 
                          icon={<Recycle className="h-5 w-5" />}
                          label="Track My Drops"
                          onClick={() => handleMobileNavigate('tracking')}
                        />
                        <MobileMenuItem 
                          icon={<Coins className="h-5 w-5" />}
                          label="Eco Rewards"
                          onClick={() => handleMobileNavigate('rewards')}
                        />
                      </div>
                    )}

                    {/* About Section */}
                    <div className="p-6 pt-0 space-y-1">
                      <p className="text-xs text-black/50 uppercase tracking-wider mb-3" style={{ fontWeight: 700 }}>About</p>
                      <MobileMenuItem 
                        label={t('nav.partner')}
                        active={currentPage === 'partner'}
                        onClick={() => handleMobileNavigate('partner')}
                      />
                      <MobileMenuItem 
                        label={t('nav.impact')}
                        active={currentPage === 'impact'}
                        onClick={() => handleMobileNavigate('impact')}
                      />
                    </div>

                    {/* Language Switcher */}
                    <div className="p-6 pt-0">
                      <button
                        onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
                        className="w-full flex items-center justify-between p-4 border border-black/10 rounded-xl hover:bg-black/5 active:scale-95 transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <Globe className="h-5 w-5 text-[#3B9EFF]" />
                          <span style={{ fontWeight: 600 }}>Language</span>
                        </div>
                        <span className="text-black/60" style={{ fontWeight: 600 }}>
                          {language === 'en' ? 'English' : 'Bahasa Indonesia'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  {isLoggedIn && (
                    <div className="border-t border-black/10 p-6">
                      <Button 
                        variant="outline"
                        onClick={handleLogout}
                        className="w-full border-red-200 text-red-600 hover:bg-red-50"
                        style={{ fontWeight: 700 }}
                      >
                        <LogOut className="h-5 w-5 mr-2" />
                        Log Out
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile Navigation - Horizontal Scroll (kept for quick access) */}
        <nav className="md:hidden flex items-center gap-6 pb-3 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
            className="whitespace-nowrap text-sm flex items-center gap-1.5 hover:text-[#3B9EFF] transition-colors text-black/70"
          >
            <Globe className="h-4 w-4" />
            {language === 'en' ? 'EN' : 'ID'}
          </button>
          <button 
            onClick={() => onNavigate('shop-women')}
            className={`whitespace-nowrap text-sm hover:text-[#3B9EFF] transition-colors ${currentPage === 'shop-women' ? 'text-[#3B9EFF]' : 'text-black'}`}
          >
            {t('nav.women')}
          </button>
          <button 
            onClick={() => onNavigate('shop-men')}
            className={`whitespace-nowrap text-sm hover:text-[#3B9EFF] transition-colors ${currentPage === 'shop-men' ? 'text-[#3B9EFF]' : 'text-black'}`}
          >
            {t('nav.men')}
          </button>
          <button 
            onClick={() => onNavigate('shop-kids')}
            className={`whitespace-nowrap text-sm hover:text-[#3B9EFF] transition-colors ${currentPage === 'shop-kids' ? 'text-[#3B9EFF]' : 'text-black'}`}
          >
            {t('nav.kids') || 'Kids'}
          </button>
          <button 
            onClick={() => onNavigate('brands')}
            className={`whitespace-nowrap text-sm hover:text-[#3B9EFF] transition-colors ${currentPage === 'brands' ? 'text-[#3B9EFF]' : 'text-black'}`}
          >
            {t('nav.brands')}
          </button>
          <button 
            onClick={() => onNavigate('partner')}
            className={`whitespace-nowrap text-sm hover:text-[#3B9EFF] transition-colors ${currentPage === 'partner' ? 'text-[#3B9EFF]' : 'text-black'}`}
          >
            {t('nav.partner')}
          </button>
          <button 
            onClick={() => onNavigate('impact')}
            className={`whitespace-nowrap text-sm hover:text-[#3B9EFF] transition-colors ${currentPage === 'impact' ? 'text-[#3B9EFF]' : 'text-black'}`}
          >
            {t('nav.impact')}
          </button>
        </nav>
      </div>
    </header>
  );
}
