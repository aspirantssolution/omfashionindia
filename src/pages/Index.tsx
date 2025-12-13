import { BrandBar } from "@/components/layout/BrandBar";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { CategorySection } from "@/components/home/CategorySection";
import { ProductGrid } from "@/components/products/ProductGrid";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CountdownBanner } from "@/components/promo/CountdownBanner";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Set sale end date to 3 days from now for demo
const saleEndDate = new Date();
saleEndDate.setDate(saleEndDate.getDate() + 3);
saleEndDate.setHours(23, 59, 59, 999);

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <BrandBar />
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        
        {/* Countdown Banner */}
        <CountdownBanner 
          endDate={saleEndDate}
          title="Festive Sale Ends Soon!"
          subtitle="Up to 50% off on selected ethnic wear"
          ctaText="Shop Sale"
          ctaLink="/sale"
        />
        
        <FeaturesSection />
        <CategorySection />
        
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

        <TestimonialsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
