import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight } from "lucide-react";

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
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container-wide">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
            Shop by Category
          </h2>
          <p className="text-muted-foreground">
            Explore our curated collections
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category) => {
            const imageUrl = getCategoryImage(category.query);
            return (
              <Link
                key={category.name}
                to={category.href}
                className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-secondary"
              >
                {loading ? (
                  <Skeleton className="w-full h-full" />
                ) : imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={category.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/20" />
                )}
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Category Name */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg md:text-xl drop-shadow-lg mb-1">
                    {category.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-white/90 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    Shop Now <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
