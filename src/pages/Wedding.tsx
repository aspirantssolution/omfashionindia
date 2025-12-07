import { useState, useEffect } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Loader2, Sparkles } from "lucide-react";

const Wedding = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        // Fetch wedding wear products
        const fetchedProducts = await fetchProducts(50, "tag:wedding OR tag:bridal");
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching wedding products:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero Banner */}
        <div className="relative bg-gradient-to-r from-[hsl(355,50%,65%)] to-[hsl(35,70%,45%)] py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
          <div className="container-wide relative text-center">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 rounded-full px-4 py-1.5 mb-6">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground uppercase tracking-wider">
                Exclusive Collection
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-primary-foreground font-light mb-4">
              Wedding Collection
            </h1>
            <p className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto">
              Celebrate your special moments with our exquisite wedding wear. 
              Handcrafted with love, designed for elegance.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="bg-secondary py-8 border-b border-border">
          <div className="container-wide">
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-sm text-center">
              <div>
                <span className="font-display text-lg font-medium block">Premium Fabrics</span>
                <span className="text-muted-foreground">Silk, Chanderi, Banarasi</span>
              </div>
              <div>
                <span className="font-display text-lg font-medium block">Handcrafted Details</span>
                <span className="text-muted-foreground">Zari, Embroidery, Mirror Work</span>
              </div>
              <div>
                <span className="font-display text-lg font-medium block">Custom Sizing</span>
                <span className="text-muted-foreground">Tailored to Perfection</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container-wide py-12 md:py-16">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <Sparkles className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h2 className="font-display text-2xl mb-2">Coming Soon</h2>
              <p className="text-muted-foreground">
                Our wedding collection is being curated with the finest pieces.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-12">
                <h2 className="section-title mb-4">Shop Wedding Wear</h2>
                <p className="text-muted-foreground">{products.length} exquisite pieces</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {products.map((product) => (
                  <ProductCard key={product.node.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Wedding;
