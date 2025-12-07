import { useState, useEffect } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Loader2, Tag } from "lucide-react";

const Sale = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        // Fetch products with 'sale' tag
        const fetchedProducts = await fetchProducts(50, "tag:sale");
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching sale products:", error);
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
        {/* Sale Banner */}
        <div className="bg-[hsl(var(--announcement-bg))] py-16 md:py-24">
          <div className="container-wide text-center">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 rounded-full px-4 py-1.5 mb-6">
              <Tag className="h-4 w-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground uppercase tracking-wider">
                Limited Time Offer
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-primary-foreground font-light mb-4">
              Festive Sale
            </h1>
            <p className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto">
              Up to 50% off on selected styles. Shop our exclusive festive collection before it's gone.
            </p>
          </div>
        </div>

        <div className="container-wide py-12 md:py-16">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <Tag className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <h2 className="font-display text-2xl mb-2">No Sale Items Currently</h2>
              <p className="text-muted-foreground">
                Check back soon for amazing deals!
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-12">
                <p className="text-muted-foreground">{products.length} items on sale</p>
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

export default Sale;
