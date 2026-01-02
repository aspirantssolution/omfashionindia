import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";

export const FestiveMustHaveSection = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        // Fetch festive/wedding related products for editorial images
        const fetchedProducts = await fetchProducts(6, "festive OR wedding OR lehenga OR anarkali");
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching festive products:", error);
        // Fallback to regular products
        try {
          const fallbackProducts = await fetchProducts(6);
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

  // Get 3 products for the editorial layout
  const featuredProducts = products.slice(0, 3);

  if (loading) {
    return (
      <section className="py-12 md:py-16 bg-background">
        <div className="container-wide">
          <Skeleton className="h-10 w-64 mx-auto mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[3/4] rounded-none" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (featuredProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container-wide">
        {/* Header - Aurelia Style */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-normal text-foreground tracking-tight">
            Festive Must-Haves
          </h2>
        </div>

        {/* 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {featuredProducts.map((product, index) => {
            const image = product.node.images?.edges?.[0]?.node?.url;
            const title = product.node.title;
            
            return (
              <Link
                key={product.node.id}
                to={`/product/${product.node.handle}`}
                className="group relative aspect-[3/4] overflow-hidden bg-secondary/30"
              >
                {/* Large Editorial Image */}
                {image && (
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Optional: Minimal text on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block text-xs font-medium uppercase tracking-wider text-white bg-primary/90 px-3 py-1.5">
                    Shop Now
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View All Link */}
        <div className="text-center mt-8">
          <Link 
            to="/festive"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors uppercase tracking-wider"
          >
            View Festive Collection
          </Link>
        </div>
      </div>
    </section>
  );
};