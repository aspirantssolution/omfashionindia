import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";

export const FestiveMustHaveSection = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        // Fetch festive/wedding related products
        const fetchedProducts = await fetchProducts(8, "festive OR wedding OR lehenga OR anarkali");
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching festive products:", error);
        // Fallback to regular products if query fails
        try {
          const fallbackProducts = await fetchProducts(8);
          setProducts(fallbackProducts);
        } catch {
          console.error("Fallback fetch also failed");
        }
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container-wide">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-normal text-foreground mb-1">
              Festive Must Have
            </h2>
            <p className="text-sm text-muted-foreground">
              Celebrate in style with our festive collection
            </p>
          </div>
          <Link to="/festive" className="hidden md:flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors font-medium">
            <span>View All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Products Grid - Using Unified ProductCard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[3/4] rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-full" />
                </div>
              ))
            : products.slice(0, 4).map((product) => (
                <ProductCard key={product.node.id} product={product} />
              ))}
        </div>

        {/* Mobile View All */}
        <div className="text-center mt-8 md:hidden">
          <Link to="/festive">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              View Festive Collection
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
