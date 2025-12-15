import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

const dealTabs = [
  { label: "Exclusive Deals", discount: null, query: "" },
  { label: "60% off", discount: 60, query: "sale" },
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
    toast.success("Added to cart!");
  };

  return (
    <section className="py-8 md:py-12 bg-background">
      <div className="container-wide">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {dealTabs.map((tab, index) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(index)}
              className={`px-4 py-2 text-sm font-semibold whitespace-nowrap rounded-full transition-all ${
                activeTab === index
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-[3/4] rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            : products.slice(0, 6).map((product) => {
                const price = product.node.priceRange?.minVariantPrice;
                const imageUrl = product.node.images?.edges?.[0]?.node?.url;
                
                return (
                  <div key={product.node.id} className="group">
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
                        {dealTabs[activeTab].discount && (
                          <span className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded">
                            -{dealTabs[activeTab].discount}%
                          </span>
                        )}
                      </div>
                    </Link>
                    <h3 className="text-sm font-medium line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                      {product.node.title}
                    </h3>
                    <p className="text-sm font-semibold text-primary">
                      {price && formatPrice(price.amount, price.currencyCode)}
                    </p>
                    <Button 
                      size="sm" 
                      className="w-full mt-2 text-xs"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                );
              })}
        </div>

        {/* View All Link */}
        <div className="text-center mt-8">
          <Link to="/sale">
            <Button variant="outline" className="btn-outline-gold">
              View All Deals
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
