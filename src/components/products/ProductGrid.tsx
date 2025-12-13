import { useEffect, useState } from "react";
import { ShopifyProduct, fetchProducts } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";
import { Loader2, Package } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface ProductGridProps {
  title?: string;
  subtitle?: string;
  limit?: number;
  searchQuery?: string;
}

export const ProductGrid = ({ 
  title = "Our Collection", 
  subtitle = "Discover our handpicked selection of ethnic wear",
  limit = 8,
  searchQuery
}: ProductGridProps) => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts(limit, searchQuery);
        setProducts(data);
      } catch (err) {
        setError("Failed to load products");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [limit, searchQuery]);

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container-wide">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">{title}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
          </div>
        </ScrollReveal>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-destructive">{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 max-w-md mx-auto">
            <Package className="h-16 w-16 mx-auto text-muted-foreground/40 mb-6" />
            <h3 className="font-display text-2xl font-medium mb-3">No Products Yet</h3>
            <p className="text-muted-foreground mb-6">
              Your store is ready! Tell me about the products you'd like to add, 
              including their name, description, and price.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, index) => (
              <ScrollReveal 
                key={product.node.id} 
                delay={index * 0.05}
              >
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};