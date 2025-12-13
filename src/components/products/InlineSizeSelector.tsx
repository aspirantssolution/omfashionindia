import { useState } from "react";
import { ShopifyProduct, CartItem } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface InlineSizeSelectorProps {
  product: ShopifyProduct;
  className?: string;
}

export const InlineSizeSelector = ({ product, className }: InlineSizeSelectorProps) => {
  const { node } = product;
  const addItem = useCartStore((state) => state.addItem);
  const variants = node.variants?.edges || [];
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  // Only show if there are multiple variants (sizes)
  if (variants.length <= 1) return null;

  // Get size values from variants
  const sizes = variants.map((v, index) => {
    const sizeOption = v.node.selectedOptions?.find(
      (opt) => opt.name.toLowerCase() === 'size'
    );
    return {
      label: sizeOption?.value || v.node.title,
      variant: v.node,
      available: v.node.availableForSale,
      index,
    };
  });

  const handleSizeClick = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedSize(index);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (selectedSize === null) {
      toast.error("Please select a size first");
      return;
    }

    const variant = variants[selectedSize]?.node;
    if (!variant || !variant.availableForSale) {
      toast.error("This size is out of stock");
      return;
    }

    const cartItem: CartItem = {
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    };

    addItem(cartItem);
    toast.success("Added to bag", {
      description: `${node.title} - ${variant.title}`,
      position: "top-center",
    });
    setSelectedSize(null); // Reset selection after adding
  };

  return (
    <div className={cn("space-y-2", className)} onClick={(e) => e.stopPropagation()}>
      {/* Size Selection */}
      <div className="flex flex-wrap gap-1">
        {sizes.map((size) => (
          <button
            key={size.index}
            onClick={(e) => handleSizeClick(size.index, e)}
            disabled={!size.available}
            className={cn(
              "min-w-[32px] h-7 px-2 text-xs font-medium border transition-all",
              "active:scale-95 touch-manipulation",
              selectedSize === size.index
                ? "border-foreground bg-foreground text-background"
                : size.available
                ? "border-border bg-background text-foreground hover:border-foreground"
                : "border-border/50 bg-muted/30 text-muted-foreground line-through cursor-not-allowed opacity-60"
            )}
          >
            {size.label}
          </button>
        ))}
      </div>

      {/* ADD TO CART Button - Aurelia Style */}
      <button
        onClick={handleAddToCart}
        className={cn(
          "w-full h-9 text-xs font-semibold uppercase tracking-wider border-2 transition-all",
          selectedSize !== null
            ? "border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground"
            : "border-border bg-transparent text-muted-foreground cursor-default"
        )}
      >
        Add to Cart
      </button>
    </div>
  );
};
