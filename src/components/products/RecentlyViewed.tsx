import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { ProductCard } from "./ProductCard";

export const RecentlyViewed = () => {
  const { recentlyViewed } = useRecentlyViewed();

  if (recentlyViewed.length === 0) return null;

  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container-wide">
        <h2 className="font-display text-2xl md:text-3xl font-medium mb-8 text-center">
          Recently Viewed
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {recentlyViewed.slice(0, 4).map((product, index) => (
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