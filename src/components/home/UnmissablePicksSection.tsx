import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchProducts, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const UnmissablePicksSection = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts(12);
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching unmissable picks:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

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
    toast.success("Added to cart!", { position: "top-center" });
  };

  // Get sizes from product variants
  const getSizes = (product: ShopifyProduct) => {
    const variants = product.node.variants?.edges || [];
    return variants.slice(0, 5).map((v) => {
      const sizeOption = v.node.selectedOptions?.find(
        (opt) => opt.name.toLowerCase() === 'size'
      );
      return sizeOption?.value || v.node.title;
    });
  };

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container-wide">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-2">
              Unmissable Picks
            </h2>
            <p className="text-muted-foreground">
              Trending styles you can't miss
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex-shrink-0 w-[220px] md:w-[260px] space-y-3">
                  <Skeleton className="aspect-[3/4] rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            : products.map((product) => {
                const price = product.node.priceRange?.minVariantPrice;
                const compareAtPrice = product.node.compareAtPriceRange?.minVariantPrice;
                const imageUrl = product.node.images?.edges?.[0]?.node?.url;
                const sizes = getSizes(product);
                const hasDiscount = compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price?.amount || '0');
                const discountPercentage = hasDiscount
                  ? Math.round(((parseFloat(compareAtPrice.amount) - parseFloat(price?.amount || '0')) / parseFloat(compareAtPrice.amount)) * 100)
                  : 0;
                
                return (
                  <div
                    key={product.node.id}
                    className="flex-shrink-0 w-[220px] md:w-[260px] snap-start group flex flex-col"
                  >
                    <Link to={`/product/${product.node.handle}`}>
                      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary/30 mb-3">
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
                        
                        {/* Discount Badge */}
                        {hasDiscount && (
                          <span className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded">
                            -{discountPercentage}%
                          </span>
                        )}
                      </div>
                    </Link>
                    
                    <h3 className="text-sm font-medium line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                      {product.node.title}
                    </h3>
                    
                    {/* Price Display */}
                    <div className="space-y-1 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        {hasDiscount && (
                          <span className="text-sm text-muted-foreground line-through">
                            {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                          </span>
                        )}
                        <span className="font-semibold text-foreground">
                          {price && formatPrice(price.amount, price.currencyCode)}
                        </span>
                      </div>
                      {hasDiscount && (
                        <p className="text-xs text-destructive font-medium">
                          Save {discountPercentage}%
                        </p>
                      )}
                    </div>
                    
                    {/* Size Options */}
                    {sizes.length > 1 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {sizes.map((size, idx) => (
                          <span
                            key={idx}
                            className={cn(
                              "min-w-[28px] h-6 px-1.5 text-[10px] font-medium border rounded flex items-center justify-center",
                              "border-border bg-background text-muted-foreground"
                            )}
                          >
                            {size}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full mt-auto text-xs"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
};
