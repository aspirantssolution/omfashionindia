import { useState, useEffect } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Loader2, PartyPopper } from "lucide-react";

const Festive = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        // Fetch festive products
        const fetchedProducts = await fetchProducts(50, "tag:festive");
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching festive products:", error);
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
        <div className="relative bg-gradient-to-r from-[hsl(35,70%,45%)] to-[hsl(90,25%,35%)] py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
          <div className="container-wide relative text-center">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 rounded-full px-4 py-1.5 mb-6">
              <PartyPopper className="h-4 w-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground uppercase tracking-wider">
                Celebrate in Style
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-primary-foreground font-light mb-4">
              Festive Collection
            </h1>
            <p className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto">
              Make every celebration memorable with our vibrant festive wear. 
              From Diwali to Eid, we've got you covered.
            </p>
          </div>
        </div>

        {/* Occasions */}
        <div className="bg-secondary py-8 border-b border-border">
          <div className="container-wide">
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm">
              {["Diwali", "Eid", "Holi", "Navratri", "Onam", "Pongal"].map((occasion) => (
                <span key={occasion} className="px-4 py-2 bg-card rounded-full font-medium">
                  {occasion}
                </span>
              ))}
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
              <PartyPopper className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h2 className="font-display text-2xl mb-2">Coming Soon</h2>
              <p className="text-muted-foreground">
                Our festive collection is being prepared with joy.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-12">
                <h2 className="section-title mb-4">Shop Festive Wear</h2>
                <p className="text-muted-foreground">{products.length} colorful pieces</p>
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

export default Festive;
