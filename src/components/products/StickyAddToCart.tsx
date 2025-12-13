import { useState, useEffect } from "react";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, CartItem, ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

interface StickyAddToCartProps {
  product: ShopifyProduct["node"];
  selectedVariant: number;
  quantity: number;
  showThreshold?: number;
}

export const StickyAddToCart = ({ 
  product, 
  selectedVariant, 
  quantity,
  showThreshold = 500 
}: StickyAddToCartProps) => {
  const [visible, setVisible] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > showThreshold);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showThreshold]);

  const variant = product.variants?.edges?.[selectedVariant]?.node;
  const price = variant?.price || product.priceRange?.minVariantPrice;
  const primaryImage = product.images?.edges?.[0]?.node;

  const handleAddToCart = () => {
    if (!variant) return;

    const cartItem: CartItem = {
      product: { node: product },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity,
      selectedOptions: variant.selectedOptions || [],
    };

    addItem(cartItem);
    toast.success("Added to bag", {
      description: `${product.title} x ${quantity}`,
      position: "top-center",
    });
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border shadow-lg
                    transform transition-transform duration-300 animate-slide-up pb-safe">
      <div className="container-wide py-3 px-3 md:px-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            {primaryImage && (
              <div className="w-11 h-11 md:w-12 md:h-12 rounded overflow-hidden bg-secondary/30 flex-shrink-0">
                <img 
                  src={primaryImage.url} 
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="min-w-0">
              <h4 className="font-medium text-sm line-clamp-1">{product.title}</h4>
              {price && (
                <p className="text-primary font-semibold text-sm md:text-base">
                  {formatPrice(price.amount, price.currencyCode)}
                </p>
              )}
            </div>
          </div>

          <Button
            onClick={handleAddToCart}
            className="btn-gold h-11 px-4 md:px-6 flex-shrink-0 touch-manipulation"
            disabled={!variant?.availableForSale}
          >
            <ShoppingBag className="h-4 w-4 md:mr-2" />
            <span className="hidden md:inline">Add to Bag</span>
          </Button>
        </div>
      </div>
    </div>
  );
};