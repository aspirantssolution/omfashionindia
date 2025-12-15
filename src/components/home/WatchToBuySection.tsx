import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Play, ShoppingBag } from "lucide-react";
import { fetchProducts, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

export const WatchToBuySection = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ShopifyProduct | null>(null);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts(6);
        setProducts(fetchedProducts);
        if (fetchedProducts.length > 0) {
          setSelectedProduct(fetchedProducts[0]);
        }
      } catch (error) {
        console.error("Error fetching watch to buy products:", error);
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

  if (loading) {
    return (
      <section className="py-12 md:py-16 bg-secondary/20">
        <div className="container-wide">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="aspect-[4/5] rounded-xl" />
            <div className="grid grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[3/4] rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16 bg-secondary/20">
      <div className="container-wide">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-light text-foreground mb-3">
            Watch to Buy
          </h2>
          <p className="text-muted-foreground">
            See our products in action
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Featured Product / Video Area */}
          {selectedProduct && (
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-secondary group">
              <img
                src={selectedProduct.node.images?.edges?.[0]?.node?.url || ""}
                alt={selectedProduct.node.title}
                className="w-full h-full object-cover object-top"
              />
              
              {/* Play Button Overlay (decorative) */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                  <Play className="h-8 w-8 text-primary ml-1" />
                </div>
              </div>
              
              {/* Product Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2">
                  {selectedProduct.node.title}
                </h3>
                <p className="text-white/90 font-bold text-xl mb-3">
                  {formatPrice(
                    selectedProduct.node.priceRange?.minVariantPrice?.amount || "0",
                    selectedProduct.node.priceRange?.minVariantPrice?.currencyCode || "INR"
                  )}
                </p>
                <div className="flex gap-3">
                  <Link to={`/product/${selectedProduct.node.handle}`}>
                    <Button size="sm" variant="secondary">
                      View Details
                    </Button>
                  </Link>
                  <Button 
                    size="sm" 
                    className="btn-gold"
                    onClick={() => handleAddToCart(selectedProduct)}
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Product Thumbnails Grid */}
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {products.map((product) => {
              const imageUrl = product.node.images?.edges?.[0]?.node?.url;
              const isSelected = selectedProduct?.node.id === product.node.id;
              
              return (
                <button
                  key={product.node.id}
                  onClick={() => setSelectedProduct(product)}
                  className={`relative aspect-[3/4] rounded-lg overflow-hidden transition-all ${
                    isSelected ? "ring-2 ring-primary ring-offset-2" : "hover:opacity-80"
                  }`}
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={product.node.title}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full bg-secondary flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">No image</span>
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="h-6 w-6 text-white" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
