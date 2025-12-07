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
                    transform transition-transform duration-300 animate-slide-up">
      <div className="container-wide py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {primaryImage && (
              <div className="w-12 h-12 rounded overflow-hidden bg-secondary/30 hidden sm:block">
                <img 
                  src={primaryImage.url} 
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              <h4 className="font-medium text-sm line-clamp-1">{product.title}</h4>
              {price && (
                <p className="text-primary font-semibold">
                  {formatPrice(price.amount, price.currencyCode)}
                </p>
              )}
            </div>
          </div>

          <Button
            onClick={handleAddToCart}
            className="btn-gold"
            disabled={!variant?.availableForSale}
          >
            <ShoppingBag className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Add to Bag</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </div>
    </div>
  );
};