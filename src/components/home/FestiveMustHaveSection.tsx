import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

export const FestiveMustHaveSection = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((state) => state.addItem);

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

  const handleAddToCart = (product: ShopifyProduct) => {
    const variant = product.node.variants?.edges?.[0]?.node;
    if (!variant) return;
    
    addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title || "Default",
      price: {
        amount: variant.price.amount,
        currencyCode: variant.price.currencyCode,
      },
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Added to cart!");
  };

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-secondary/50 to-background">
      <div className="container-wide">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-light text-foreground mb-2">
              Festive Must Have
            </h2>
            <p className="text-muted-foreground">
              Celebrate in style with our festive collection
            </p>
          </div>
          <Link to="/festive" className="hidden md:flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
            <span className="font-medium">View All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[3/4] rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            : products.slice(0, 4).map((product) => {
                const price = product.node.priceRange?.minVariantPrice;
                const imageUrl = product.node.images?.edges?.[0]?.node?.url;
                
                return (
                  <div key={product.node.id} className="group">
                    <Link to={`/product/${product.node.handle}`}>
                      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-secondary/30 mb-3">
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt={product.node.title}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-secondary">
                            <span className="text-muted-foreground text-sm">No image</span>
                          </div>
                        )}
                        
                        {/* Festive Badge */}
                        <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                          Festive
                        </span>
                      </div>
                    </Link>
                    <h3 className="text-sm md:text-base font-medium line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                      {product.node.title}
                    </h3>
                    <p className="text-sm md:text-base font-semibold text-primary mb-2">
                      {price && formatPrice(price.amount, price.currencyCode)}
                    </p>
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                );
              })}
        </div>

        {/* Mobile View All */}
        <div className="text-center mt-8 md:hidden">
          <Link to="/festive">
            <Button variant="outline" className="btn-outline-gold">
              View Festive Collection
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
