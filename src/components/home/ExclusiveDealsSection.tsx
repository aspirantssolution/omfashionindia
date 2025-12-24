import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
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
  const addItem = useCartStore((state) => state.addItem);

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

  return (
    <section className="py-10 md:py-14 bg-background">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
            Exclusive Deals
          </h2>
          <p className="text-muted-foreground mb-6">
            Limited time offers on premium ethnic wear
          </p>
          
          {/* Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {dealTabs.map((tab, index) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(index)}
                className={cn(
                  "px-5 py-2.5 text-sm font-semibold whitespace-nowrap rounded-full transition-all",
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

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[3/4] rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            : products.slice(0, 8).map((product) => {
                const price = product.node.priceRange?.minVariantPrice;
                const compareAtPrice = product.node.compareAtPriceRange?.minVariantPrice;
                const imageUrl = product.node.images?.edges?.[0]?.node?.url;
                const discountPercentage = dealTabs[activeTab].discount || 
                  (compareAtPrice && price && parseFloat(compareAtPrice.amount) > parseFloat(price.amount)
                    ? Math.round(((parseFloat(compareAtPrice.amount) - parseFloat(price.amount)) / parseFloat(compareAtPrice.amount)) * 100)
                    : 25);
                
                return (
                  <div key={product.node.id} className="group flex flex-col">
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
                        <span className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded">
                          -{discountPercentage}%
                        </span>
                      </div>
                    </Link>
                    
                    <div className="flex-1 flex flex-col">
                      <h3 className="text-sm font-medium line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                        {product.node.title}
                      </h3>
                      
                      {/* Price Display */}
                      <div className="space-y-1 mb-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          {compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price?.amount || '0') && (
                            <span className="text-sm text-muted-foreground line-through">
                              {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                            </span>
                          )}
                          <span className="font-semibold text-foreground">
                            {price && formatPrice(price.amount, price.currencyCode)}
                          </span>
                        </div>
                        <p className="text-xs text-destructive font-medium">
                          Save {discountPercentage}%
                        </p>
                      </div>
                      
                      <Button 
                        size="sm" 
                        className="w-full mt-auto"
                        onClick={() => handleAddToCart(product)}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                );
              })}
        </div>

        {/* View All Link */}
        <div className="text-center mt-10">
          <Link to="/sale">
            <Button variant="outline" size="lg" className="btn-outline-gold">
              View All Deals
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
