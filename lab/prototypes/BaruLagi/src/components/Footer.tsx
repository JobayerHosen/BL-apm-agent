import { Instagram, Twitter, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps = {}) {
  const handleClick = (e: React.MouseEvent, page: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <footer className="bg-black text-white mt-20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="mb-4 text-[#BFFF00]" style={{ fontWeight: 700 }}>Shop</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" onClick={(e) => handleClick(e, 'shop-women')} className="hover:text-[#3B9EFF] transition-colors">Women</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'shop-men')} className="hover:text-[#3B9EFF] transition-colors">Men</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'brands')} className="hover:text-[#3B9EFF] transition-colors">All Brands</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'partners')} className="hover:text-[#3B9EFF] transition-colors">Partner Stores</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 text-[#BFFF00]" style={{ fontWeight: 700 }}>About</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" onClick={(e) => handleClick(e, 'our-story')} className="hover:text-[#3B9EFF] transition-colors">Our Story</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'sustainability')} className="hover:text-[#3B9EFF] transition-colors">Sustainability</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'quality-process')} className="hover:text-[#3B9EFF] transition-colors">Quality Process</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'community')} className="hover:text-[#3B9EFF] transition-colors">Community</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 text-[#BFFF00]" style={{ fontWeight: 700 }}>Help</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" onClick={(e) => handleClick(e, 'faqs')} className="hover:text-[#3B9EFF] transition-colors">FAQs</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'shipping')} className="hover:text-[#3B9EFF] transition-colors">Shipping</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'returns')} className="hover:text-[#3B9EFF] transition-colors">Returns</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'contact')} className="hover:text-[#3B9EFF] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[#BFFF00]" style={{ fontWeight: 700 }}>Sell & Drop</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="#" onClick={(e) => handleClick(e, 'drop-submission')} className="hover:text-[#3B9EFF] transition-colors">Drop Off Items</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'tracking')} className="hover:text-[#3B9EFF] transition-colors">Track Drops</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'rewards')} className="hover:text-[#3B9EFF] transition-colors">Eco Coins</a></li>
              <li><a href="#" onClick={(e) => handleClick(e, 'partner')} className="hover:text-[#3B9EFF] transition-colors">Become a Partner</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex flex-col items-start">
              <span className="tracking-tight leading-none text-white" style={{ fontSize: '1.5rem', letterSpacing: '-0.02em' }}>
                <span style={{ fontWeight: 800 }}>Baru</span>
                <span style={{ fontWeight: 300 }}>Lagi</span>
              </span>
            </div>
            <a
              href="https://findit.id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/50 hover:text-[#3B9EFF] transition-colors leading-none self-end mb-1"
              style={{ fontWeight: 500 }}
            >
              by Findit
            </a>
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#3B9EFF] transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="hover:text-[#3B9EFF] transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="hover:text-[#3B9EFF] transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
          
          <p className="text-sm opacity-60">© 2025 Baru Lagi by Findit. Circular fashion for Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
