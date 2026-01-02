import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ShopifyProduct, formatPrice, CartItem } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { toast } from "sonner";
import { ProductQuickView } from "./ProductQuickView";
import { cn } from "@/lib/utils";
import fallbackProductImage from "@/assets/hero/pink-anarkali.png";

interface ProductCardProps {
  product: ShopifyProduct;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { node } = product;
  const addItem = useCartStore((state) => state.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const isWishlisted = isInWishlist(node.id);

  const primaryImage = node.images?.edges?.[0]?.node;
  const secondaryImage = node.images?.edges?.[1]?.node;
  const firstVariant = node.variants?.edges?.[0]?.node;
  const price = node.priceRange?.minVariantPrice;
  const compareAtPrice = node.compareAtPriceRange?.minVariantPrice;
  const variants = node.variants?.edges || [];

  // Check if product has compareAtPrice set
  const hasCompareAtPrice = compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price?.amount || '0');
  
  // Calculate original price (use compareAtPrice or synthetic 25% markup)
  const originalPriceAmount = hasCompareAtPrice 
    ? parseFloat(compareAtPrice!.amount)
    : price 
      ? Math.round(parseFloat(price.amount) * 1.25)
      : null;

  // Calculate discount percentage
  const discountPercentage = originalPriceAmount && price
    ? Math.round(((originalPriceAmount - parseFloat(price.amount)) / originalPriceAmount) * 100)
    : 20;

  // Check if product is on sale (for badge display)
  const isOnSale = hasCompareAtPrice || node.tags?.includes('sale');

  // Check for special badges
  const isOnlineExclusive = node.tags?.includes('online-exclusive') || node.tags?.includes('exclusive');
  const isNewArrival = node.tags?.includes('new') || node.tags?.includes('new-arrival');

  // Check if product has multiple variants (sizes)
  const hasMultipleVariants = variants.length > 1;

  // Get sizes from variants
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

    if (hasMultipleVariants) {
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
      setSelectedSize(null);
      return;
    }

    if (!firstVariant) return;

    const cartItem: CartItem = {
      product,
      variantId: firstVariant.id,
      variantTitle: firstVariant.title,
      price: firstVariant.price,
      quantity: 1,
      selectedOptions: firstVariant.selectedOptions || [],
    };

    addItem(cartItem);
    toast.success("Added to bag", {
      description: node.title,
      position: "top-center",
    });
  };

  return (
    <>
      <Link 
        to={`/product/${node.handle}`} 
        className="group flex flex-col h-full bg-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary/30 flex-shrink-0">
          {/* Badges - Top Left */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
            {isOnlineExclusive && (
              <Badge className="bg-foreground text-background font-medium text-[10px] px-2 py-0.5 rounded-none">
                ONLINE EXCLUSIVE
              </Badge>
            )}
            {isNewArrival && (
              <Badge className="bg-foreground text-background font-medium text-[10px] px-2 py-0.5 rounded-none">
                NEW ARRIVAL
              </Badge>
            )}
          </div>

          {/* Discount Badge - Top Right */}
          {isOnSale && discountPercentage > 0 && (
            <Badge className="absolute top-3 right-3 z-10 bg-primary text-primary-foreground font-bold text-[10px] px-2 py-0.5 rounded-none">
              -{discountPercentage}%
            </Badge>
          )}

          {/* Primary Image */}
          <img
            src={primaryImage?.url || fallbackProductImage}
            alt={primaryImage?.altText || node.title}
            className={cn(
              "absolute inset-0 w-full h-full object-cover object-top transition-all duration-500",
              secondaryImage && "group-hover:opacity-0"
            )}
          />
          
          {/* Secondary Image on hover */}
          {secondaryImage && (
            <img
              src={secondaryImage.url}
              alt={secondaryImage.altText || node.title}
              className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-all duration-500 group-hover:opacity-100"
            />
          )}

          {/* Wishlist Button */}
          <button
            className={cn(
              "absolute top-3 w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm",
              "flex items-center justify-center transition-all duration-300",
              isWishlisted 
                ? "text-primary opacity-100" 
                : "text-foreground/60 hover:text-primary opacity-0 group-hover:opacity-100"
            )}
            style={{ right: isOnSale && discountPercentage > 0 ? '50px' : '12px' }}
            onClick={async (e) => {
              e.preventDefault();
              e.stopPropagation();
              if (isWishlisted) {
                await removeFromWishlist(node.id);
                toast.success("Removed from wishlist");
              } else {
                await addToWishlist(node.id);
                toast.success("Added to wishlist");
              }
            }}
          >
            <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
          </button>

          {/* Size Selector Overlay - Shows on Hover */}
          {hasMultipleVariants && (
            <div 
              className={cn(
                "absolute bottom-0 left-0 right-0 z-20 bg-background/95 backdrop-blur-md p-3 border-t border-border/50",
                "transition-transform duration-300 ease-out",
                isHovered ? "translate-y-0" : "translate-y-full"
              )}
              style={{ pointerEvents: isHovered ? 'auto' : 'none' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Size Options */}
              <div className="flex flex-wrap gap-1.5 justify-center mb-2">
                {sizes.map((size) => (
                  <button
                    key={size.index}
                    onClick={(e) => handleSizeClick(size.index, e)}
                    disabled={!size.available}
                    className={cn(
                      "min-w-[32px] h-7 px-2 text-[10px] font-medium border transition-all duration-200",
                      selectedSize === size.index
                        ? "border-primary bg-primary text-primary-foreground"
                        : size.available
                        ? "border-border bg-background text-foreground hover:border-primary"
                        : "border-border/40 bg-muted/20 text-muted-foreground/50 line-through cursor-not-allowed"
                    )}
                  >
                    {size.label}
                  </button>
                ))}
              </div>

              {/* ADD TO CART Button in overlay */}
              <button
                onClick={handleAddToCart}
                className="w-full h-9 text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
              >
                {selectedSize !== null ? "Add to Cart" : "Select Size"}
              </button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-3 sm:p-4 flex flex-col flex-grow">
          <h3 className="font-body text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-300 leading-tight min-h-[2.5rem]">
            {node.title}
          </h3>
          
          {/* Price Display */}
          {price && (
            <div className="mt-2 space-y-1">
              <div className="flex items-baseline gap-2 flex-wrap">
                {originalPriceAmount && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(originalPriceAmount.toString(), price.currencyCode)}
                  </span>
                )}
                <span className="font-semibold text-base text-foreground">
                  {formatPrice(price.amount, price.currencyCode)}
                </span>
              </div>
              {originalPriceAmount && (
                <p className="text-[10px] text-primary font-medium">
                  {discountPercentage}% OFF
                </p>
              )}
            </div>
          )}

          {/* Spacer */}
          <div className="flex-grow min-h-2" />

          {/* Add to Cart - Text Link Style (Aurelia) */}
          <div onClick={(e) => e.stopPropagation()} className="mt-3">
            <button
              onClick={handleAddToCart}
              className="text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </Link>

      {/* QuickView Dialog */}
      <ProductQuickView
        product={product}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
      />
    </>
  );
};