import { useEffect, useState } from "react";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";
import { Loader2 } from "lucide-react";

interface ProductRecommendationsProps {
  currentProductId: string;
  title?: string;
}

export const ProductRecommendations = ({ 
  currentProductId, 
  title = "You May Also Like" 
}: ProductRecommendationsProps) => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const allProducts = await fetchProducts(12);
        // Filter out current product and take up to 4
        const filtered = allProducts
          .filter(p => p.node.id !== currentProductId)
          .slice(0, 4);
        setProducts(filtered);
      } catch (error) {
        console.error("Error fetching recommendations:", error);
      } finally {
        setLoading(false);
      }
    };
    loadRecommendations();
  }, [currentProductId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="py-12 md:py-16 border-t border-border">
      <div className="container-wide">
        <h2 className="font-display text-2xl md:text-3xl font-medium mb-8 text-center">
          {title}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, index) => (
            <div 
              key={product.node.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.05}s`, opacity: 0 }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};