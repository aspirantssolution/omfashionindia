import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const categories = [
  { name: "Kurtas", href: "/topwear/kurtas", query: "kurta" },
  { name: "Kurta Sets", href: "/topwear/kurta-sets", query: "kurta set" },
  { name: "Anarkali Gown", href: "/ethnic/anarkali-gown", query: "anarkali gown" },
  { name: "Lehenga", href: "/ethnic/lehenga", query: "lehenga" },
  { name: "Sarees", href: "/drapewear/sarees", query: "saree" },
  { name: "Sharara", href: "/ethnic/sharara", query: "sharara" },
  { name: "Pakistani Suit", href: "/ethnic/pakistani-suit", query: "pakistani suit" },
  { name: "Co-ord Set", href: "/ethnic/coord-set", query: "co-ord set" },
];

export const ShopByCategorySection = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts(50);
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching products for categories:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const getCategoryImage = (query: string): string | null => {
    const terms = query.toLowerCase().split(' ');
    const matchedProduct = products.find(p => {
      const title = p.node.title.toLowerCase();
      const desc = p.node.description?.toLowerCase() || "";
      return terms.some(term => title.includes(term) || desc.includes(term));
    });
    return matchedProduct?.node.images?.edges?.[0]?.node?.url || null;
  };

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-secondary/30">
      <div className="container-wide">
        <ScrollReveal>
          <div className="text-center mb-8 md:mb-12">
            {/* Decorative element */}
            <div className="flex items-center justify-center gap-3 md:gap-4 mb-3 md:mb-4">
              <div className="w-8 md:w-12 h-px bg-primary/50" />
              <span className="text-xs md:text-sm font-medium tracking-[0.15em] md:tracking-[0.2em] text-primary uppercase">Collections</span>
              <div className="w-8 md:w-12 h-px bg-primary/50" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-light text-foreground mb-3 md:mb-4">
              Shop by Category
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-md mx-auto px-4">
              Explore our curated collections of traditional and contemporary ethnic wear
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {categories.map((category, index) => {
            const imageUrl = getCategoryImage(category.query);
            return (
              <ScrollReveal key={category.name} delay={index * 0.1}>
                <Link
                  to={category.href}
                  className="group relative aspect-[3/4] overflow-hidden rounded-lg md:rounded-xl bg-secondary block card-premium"
                >
                  {loading ? (
                    <Skeleton className="w-full h-full" />
                  ) : imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={category.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/20" />
                  )}
                  
                  {/* Enhanced Overlay with multiple gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                  
                  {/* Hover shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Category Name with better styling */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 lg:p-5">
                    <h3 className="font-display text-white font-medium text-sm sm:text-base md:text-lg lg:text-2xl text-shadow-soft mb-1 md:mb-2 transform group-hover:translate-y-0 transition-transform duration-300">
                      {category.name}
                    </h3>
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-white/90 text-xs md:text-sm font-medium 
                                   opacity-0 group-hover:opacity-100 transition-all duration-300 
                                   transform translate-y-3 group-hover:translate-y-0">
                      Shop Now 
                      <ArrowRight className="h-3 w-3 md:h-4 md:w-4 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
