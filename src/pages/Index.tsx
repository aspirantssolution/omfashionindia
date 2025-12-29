import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { ExclusiveDealsSection } from "@/components/home/ExclusiveDealsSection";
import { ShopByCategorySection } from "@/components/home/ShopByCategorySection";
import { WatchToBuySection } from "@/components/home/WatchToBuySection";
import { UnmissablePicksSection } from "@/components/home/UnmissablePicksSection";
import { FestiveMustHaveSection } from "@/components/home/FestiveMustHaveSection";
import { ProductGrid } from "@/components/products/ProductGrid";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { CountdownBanner } from "@/components/promo/CountdownBanner";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Flash sale end date - 7 days from now
const flashSaleEndDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero Section - Full width banners */}
        <HeroSection />
        
        {/* Flash Sale Countdown Banner */}
        <CountdownBanner 
          endDate={flashSaleEndDate}
          title="Flash Sale Ends Soon!"
          subtitle="Up to 50% off on festive collection"
          ctaText="Shop Sale"
          ctaLink="/sale"
        />
        
        {/* Exclusive Deals - Tabs with discount percentages */}
        <ExclusiveDealsSection />
        
        {/* Shop by Category - Visual grid */}
        <ShopByCategorySection />
        
        {/* Watch to Buy - Video/Image showcase */}
        <WatchToBuySection />
        
        {/* Unmissable Picks - Horizontal scroll carousel */}
        <UnmissablePicksSection />
        
        {/* Festive Must Have - Curated festive collection */}
        <FestiveMustHaveSection />
        
        {/* Fresh Arrivals */}
        <ProductGrid 
          title="Fresh Arrivals" 
          subtitle="Discover our latest collection of handcrafted ethnic wear"
          limit={8}
        />
        
        {/* View All CTA */}
        <div className="container-wide pb-16">
          <div className="text-center">
            <Link to="/collections">
              <Button variant="outline" className="btn-outline-gold">
                View All Collections
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        <FeaturesSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
