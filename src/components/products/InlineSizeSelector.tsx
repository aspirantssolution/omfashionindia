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

  // Only show if there are multiple variants (sizes)
  if (variants.length <= 1) return null;

  // Get size values from variants
  const sizes = variants.map((v) => {
    const sizeOption = v.node.selectedOptions?.find(
      (opt) => opt.name.toLowerCase() === 'size'
    );
    return {
      label: sizeOption?.value || v.node.title,
      variant: v.node,
      available: v.node.availableForSale,
    };
  });

  const handleSizeClick = (variant: typeof variants[0]['node'], e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!variant.availableForSale) {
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
  };

  return (
    <div className={cn("flex flex-wrap gap-1", className)}>
      {sizes.map((size, index) => (
        <button
          key={index}
          onClick={(e) => handleSizeClick(size.variant, e)}
          disabled={!size.available}
          className={cn(
            "min-w-[32px] h-7 px-2 text-xs font-medium border transition-all",
            "hover:border-primary hover:bg-primary hover:text-primary-foreground",
            "active:scale-95 touch-manipulation",
            size.available
              ? "border-border bg-background text-foreground"
              : "border-border/50 bg-muted/30 text-muted-foreground line-through cursor-not-allowed opacity-60"
          )}
        >
          {size.label}
        </button>
      ))}
    </div>
  );
};
