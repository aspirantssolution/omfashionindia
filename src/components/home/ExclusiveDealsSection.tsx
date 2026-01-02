import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

const dealTabs = [
  { label: "All Deals", query: "" },
  { label: "60% Off", query: "sale" },
  { label: "50% Off", query: "sale" },
  { label: "40% Off", query: "sale" },
];

export const ExclusiveDealsSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const fetchedProducts = await fetchProducts(12, dealTabs[activeTab].query || undefined);
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching deal products:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [activeTab]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleAddToCart = (product: ShopifyProduct, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const variant = product.node.variants?.edges?.[0]?.node;
    if (!variant) return;
    
    addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title || "Default",
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Added to cart!", { position: "top-center" });
  };

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container-wide">
        {/* Header - Clean, Aurelia-style */}
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-normal text-foreground tracking-tight mb-4">
            Exclusive Deals
          </h2>
          
          {/* Clean Text Tabs */}
          <div className="flex items-center justify-center gap-6 md:gap-8">
            {dealTabs.map((tab, index) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(index)}
                className={cn(
                  "text-sm font-medium transition-all duration-200 pb-1 border-b-2",
                  activeTab === index
                    ? "text-primary border-primary"
                    : "text-muted-foreground border-transparent hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Scrollable Products */}
        <div className="relative group">
          {/* Navigation Arrows */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/90 border border-border rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-background"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/90 border border-border rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-background"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
          >
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex-shrink-0 w-[220px] md:w-[260px]">
                    <Skeleton className="aspect-[3/4] rounded-none" />
                    <div className="mt-3 space-y-2">
                      <Skeleton className="h-3 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                ))
              : products.map((product) => {
                  const { node } = product;
                  const price = node.priceRange?.minVariantPrice;
                  const compareAtPrice = node.compareAtPriceRange?.minVariantPrice;
                  const hasDiscount = compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price?.amount || '0');
                  const discountPercent = hasDiscount 
                    ? Math.round(((parseFloat(compareAtPrice.amount) - parseFloat(price?.amount || '0')) / parseFloat(compareAtPrice.amount)) * 100)
                    : 20;
                  const image = node.images?.edges?.[0]?.node?.url;
                  const isOnlineExclusive = node.tags?.includes('online-exclusive') || node.tags?.includes('exclusive');

                  // Get sizes from variants
                  const variants = node.variants?.edges || [];
                  const sizes = variants.slice(0, 6).map((v) => {
                    const sizeOption = v.node.selectedOptions?.find(opt => opt.name.toLowerCase() === 'size');
                    return sizeOption?.value || v.node.title;
                  });

                  return (
                    <Link
                      key={node.id}
                      to={`/product/${node.handle}`}
                      className="flex-shrink-0 w-[220px] md:w-[260px] group/card"
                    >
                      {/* Product Image */}
                      <div className="relative aspect-[3/4] overflow-hidden bg-secondary/30">
                        {image && (
                          <img
                            src={image}
                            alt={node.title}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/card:scale-105"
                          />
                        )}
                        
                        {/* Badges */}
                        {isOnlineExclusive && (
                          <span className="absolute top-3 left-3 text-[10px] font-medium uppercase tracking-wider bg-foreground text-background px-2 py-1">
                            Online Exclusive
                          </span>
                        )}
                        
                        {/* Discount Badge */}
                        <span className="absolute top-3 right-3 text-[10px] font-bold bg-primary text-primary-foreground px-2 py-1">
                          -{discountPercent}%
                        </span>
                      </div>

                      {/* Product Info */}
                      <div className="mt-3 space-y-2">
                        <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-tight">
                          {node.title}
                        </h3>
                        
                        {/* Price */}
                        {price && (
                          <div className="flex items-baseline gap-2">
                            {hasDiscount && (
                              <span className="text-xs text-muted-foreground line-through">
                                {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                              </span>
                            )}
                            <span className="text-sm font-semibold text-foreground">
                              {formatPrice(price.amount, price.currencyCode)}
                            </span>
                          </div>
                        )}

                        {/* Sizes */}
                        {sizes.length > 1 && (
                          <div className="flex gap-1 flex-wrap">
                            {sizes.map((size, i) => (
                              <span key={i} className="text-[10px] text-muted-foreground border border-border/50 px-1.5 py-0.5">
                                {size}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Add to Cart - Text Link Style */}
                        <button
                          onClick={(e) => handleAddToCart(product, e)}
                          className="text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors mt-2 inline-block"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </Link>
                  );
                })}
          </div>
        </div>

        {/* View All Link */}
        <div className="text-center mt-8">
          <Link 
            to="/sale"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors uppercase tracking-wider"
          >
            View All Deals
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};