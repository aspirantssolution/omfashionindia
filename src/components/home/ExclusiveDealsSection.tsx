import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

const dealTabs = [
  { label: "All Deals", discount: null, query: "" },
  { label: "60% Off", discount: 60, query: "sale" },
  { label: "50% Off", discount: 50, query: "sale" },
  { label: "40% Off", discount: 40, query: "sale" },
];

export const ExclusiveDealsSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const fetchedProducts = await fetchProducts(8, dealTabs[activeTab].query || undefined);
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching deal products:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [activeTab]);

  return (
    <section className="py-8 sm:py-10 md:py-14 bg-background">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground mb-2 md:mb-3">
            Exclusive Deals
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6">
            Limited time offers on premium ethnic wear
          </p>
          
          {/* Tabs */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
            {dealTabs.map((tab, index) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(index)}
                className={cn(
                  "px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-full transition-all touch-manipulation",
                  activeTab === index
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid - Using Unified ProductCard */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="space-y-2 sm:space-y-3">
                  <Skeleton className="aspect-[3/4] rounded-lg" />
                  <Skeleton className="h-3 sm:h-4 w-3/4" />
                  <Skeleton className="h-3 sm:h-4 w-1/2" />
                  <Skeleton className="h-7 sm:h-8 w-full" />
                </div>
              ))
            : products.slice(0, 8).map((product) => (
                <ProductCard key={product.node.id} product={product} />
              ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-8 md:mt-10">
          <Link to="/sale">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground h-10 sm:h-12 text-sm sm:text-base">
              View All Deals
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
