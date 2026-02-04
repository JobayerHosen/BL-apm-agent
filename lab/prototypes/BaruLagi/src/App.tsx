import { useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { BaruLagiPage } from "./components/Landing2";
import { ShopPage } from "./components/ShopPage";
import { WomenShopPage } from "./components/WomenShopPage";
import { MenShopPage } from "./components/MenShopPage";
import { KidsShopPage } from "./components/KidsShopPage";
import { CategoryPage } from "./components/CategoryPage";
import { ProductPage } from "./components/ProductPage";
import { PartnerPage } from "./components/PartnerPage";
import { PartnerStorePage } from "./components/PartnerStorePage";
import { BrandsPage } from "./components/BrandsPage";
import { BrandPage } from "./components/BrandPage";
import { ImpactPage } from "./components/ImpactPage";
import { CheckoutPage } from "./components/CheckoutPage";
import { OrderConfirmationPage } from "./components/OrderConfirmationPage";
import { SearchPage } from "./components/SearchPage";
import { FavouritesPage } from "./components/FavouritesPage";
import { CartDrawer } from "./components/CartDrawer";
import { DropSubmission } from "./components/DropSubmission";
import { TrackingPage } from "./components/TrackingPage";
import { RewardsPage } from "./components/RewardsPage";
import { MemberDashboard } from "./components/MemberDashboard";
import { ResalePage } from "./components/ResalePage";
import { RepurposePage } from "./components/RepurposePage";
import { RecyclePage } from "./components/RecyclePage";
import { FAQsPage } from "./components/FAQsPage";
import { ShippingPage } from "./components/ShippingPage";
import { ReturnsPage } from "./components/ReturnsPage";
import { ContactPage } from "./components/ContactPage";
import { OurStoryPage } from "./components/OurStoryPage";
import { QualityProcessPage } from "./components/QualityProcessPage";
import { CommunityPage } from "./components/CommunityPage";
import { CartProvider } from "./lib/cart-context";
import { WishlistProvider } from "./lib/wishlist-context";
import { DropProvider } from "./lib/drop-context";
import { CoinProvider } from "./lib/coin-context";
import { LanguageProvider } from "./lib/language-context";
import { StylingBundleProvider } from "./lib/styling-bundle-context";
import { UserProvider } from "./lib/user-context";
import { ProfilePage } from "./components/ProfilePage";
import { OrdersPage } from "./components/OrdersPage";
import { Toaster } from "./components/ui/sonner";

type Page =
  | "home"
  | "baru-lagi"
  | "shop"
  | "shop-women"
  | "shop-men"
  | "shop-kids"
  | "category"
  | "product"
  | "partner"
  | "partner-store"
  | "brands"
  | "brand"
  | "impact"
  | "checkout"
  | "order-confirmation"
  | "search"
  | "favourites"
  | "drop-submission"
  | "tracking"
  | "rewards"
  | "dashboard"
  | "drop-off"
  | "resale"
  | "repurpose"
  | "recycle"
  | "faqs"
  | "shipping"
  | "returns"
  | "contact"
  | "our-story"
  | "sustainability"
  | "quality-process"
  | "community"
  | "profile"
  | "orders";

interface PageParams {
  id?: string;
  slug?: string;
  category?: string;
  orderNumber?: string;
  ecoPoints?: number;
  orderId?: string;
  trackingNumber?: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [pageParams, setPageParams] = useState<PageParams>({});
  const [cartOpen, setCartOpen] = useState(false);

  const handleNavigate = (page: string, params?: PageParams) => {
    setCurrentPage(page as Page);
    setPageParams(params || {});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <LanguageProvider>
      <UserProvider>
        <CartProvider>
          <WishlistProvider>
            <DropProvider>
              <CoinProvider>
                <StylingBundleProvider>
                  <div className="min-h-screen flex flex-col">
                    <Header
                      onNavigate={handleNavigate}
                      currentPage={currentPage}
                      onCartClick={() => setCartOpen(true)}
                    />

                    <main className="flex-1">
                      {currentPage === "home" && <HomePage onNavigate={handleNavigate} />}
                      {currentPage === "baru-lagi" && <BaruLagiPage onNavigate={handleNavigate} />}
                      {currentPage === "shop" && <ShopPage onNavigate={handleNavigate} />}
                      {currentPage === "shop-women" && <WomenShopPage onNavigate={handleNavigate} />}
                      {currentPage === "shop-men" && <MenShopPage onNavigate={handleNavigate} />}
                      {currentPage === "shop-kids" && <KidsShopPage onNavigate={handleNavigate} />}
                      {currentPage === "category" && (
                        <CategoryPage category={pageParams.category} onNavigate={handleNavigate} />
                      )}
                      {currentPage === "product" && pageParams.id && (
                        <ProductPage productId={pageParams.id} onNavigate={handleNavigate} />
                      )}
                      {currentPage === "partner" && <PartnerPage onNavigate={handleNavigate} />}
                      {currentPage === "partner-store" && pageParams.slug && (
                        <PartnerStorePage partnerSlug={pageParams.slug} onNavigate={handleNavigate} />
                      )}
                      {currentPage === "brands" && <BrandsPage onNavigate={handleNavigate} />}
                      {currentPage === "brand" && pageParams.slug && (
                        <BrandPage brandSlug={pageParams.slug} onNavigate={handleNavigate} />
                      )}
                      {currentPage === "impact" && <ImpactPage onNavigate={handleNavigate} />}
                      {currentPage === "checkout" && <CheckoutPage onNavigate={handleNavigate} />}
                      {currentPage === "order-confirmation" && pageParams.orderNumber && (
                        <OrderConfirmationPage
                          orderNumber={pageParams.orderNumber}
                          ecoPoints={pageParams.ecoPoints || 0}
                          onNavigate={handleNavigate}
                        />
                      )}
                      {currentPage === "search" && <SearchPage onNavigate={handleNavigate} />}
                      {currentPage === "favourites" && <FavouritesPage onNavigate={handleNavigate} />}
                      {currentPage === "drop-submission" && (
                        <DropSubmission
                          onComplete={() => handleNavigate("tracking")}
                          onCancel={() => handleNavigate("home")}
                        />
                      )}
                      {currentPage === "tracking" && <TrackingPage onNavigate={handleNavigate} />}
                      {currentPage === "rewards" && <RewardsPage onNavigate={handleNavigate} />}
                      {currentPage === "dashboard" && <MemberDashboard onNavigate={handleNavigate} />}
                      {currentPage === "drop-off" && (
                        <DropSubmission
                          onComplete={() => handleNavigate("tracking")}
                          onCancel={() => handleNavigate("home")}
                        />
                      )}
                      {currentPage === "resale" && <ResalePage onNavigate={handleNavigate} />}
                      {currentPage === "repurpose" && <RepurposePage onNavigate={handleNavigate} />}
                      {currentPage === "recycle" && <RecyclePage onNavigate={handleNavigate} />}
                      {currentPage === "faqs" && <FAQsPage onNavigate={handleNavigate} />}
                      {currentPage === "shipping" && <ShippingPage onNavigate={handleNavigate} />}
                      {currentPage === "returns" && <ReturnsPage onNavigate={handleNavigate} />}
                      {currentPage === "contact" && <ContactPage onNavigate={handleNavigate} />}
                      {currentPage === "our-story" && <OurStoryPage onNavigate={handleNavigate} />}
                      {currentPage === "sustainability" && <ImpactPage onNavigate={handleNavigate} />}
                      {currentPage === "quality-process" && <QualityProcessPage onNavigate={handleNavigate} />}
                      {currentPage === "community" && <CommunityPage onNavigate={handleNavigate} />}
                      {currentPage === "profile" && <ProfilePage onNavigate={handleNavigate} />}
                      {currentPage === "orders" && (
                        <OrdersPage onNavigate={handleNavigate} orderId={pageParams.orderId} />
                      )}
                    </main>

                    <Footer onNavigate={handleNavigate} />

                    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onNavigate={handleNavigate} />

                    <Toaster position="bottom-right" />
                  </div>
                </StylingBundleProvider>
              </CoinProvider>
            </DropProvider>
          </WishlistProvider>
        </CartProvider>
      </UserProvider>
    </LanguageProvider>
  );
}
