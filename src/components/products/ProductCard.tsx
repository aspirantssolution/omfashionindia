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
  
  // ALWAYS show discount format - use compareAtPrice if available, otherwise synthetic 25% markup
  const showDiscountFormat = true;
  
  // Calculate original price (use compareAtPrice or synthetic 25% markup)
  const originalPriceAmount = hasCompareAtPrice 
    ? parseFloat(compareAtPrice!.amount)
    : price 
      ? Math.round(parseFloat(price.amount) * 1.25) // Add 25% for synthetic discount
      : null;

  // Calculate discount percentage
  const discountPercentage = originalPriceAmount && price
    ? Math.round(((originalPriceAmount - parseFloat(price.amount)) / originalPriceAmount) * 100)
    : 20; // Default 20% (which is ~25% markup inverted)

  // Calculate savings amount
  const savingsAmount = originalPriceAmount && price
    ? originalPriceAmount - parseFloat(price.amount)
    : 0;
  
  // Check if product is on sale (for badge display - only show badge if compareAtPrice exists or tagged)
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

    // If product has multiple variants, require size selection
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

    // Single variant - add directly to cart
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
        className="group flex flex-col h-full card-premium"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary/30 flex-shrink-0">
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
            {isOnlineExclusive && (
              <Badge className="bg-brand-purple text-white font-medium text-[10px] px-2.5 py-1 rounded-sm shadow-lg">
                ONLINE EXCLUSIVE
              </Badge>
            )}
            {isNewArrival && (
              <Badge className="bg-brand-saffron text-brand-deep font-semibold text-[10px] px-2.5 py-1 rounded-sm shadow-lg">
                NEW ARRIVAL
              </Badge>
            )}
          </div>

          {/* Sale Badge - Top Right */}
          {isOnSale && discountPercentage > 0 && (
            <Badge className="absolute top-3 right-3 z-10 bg-primary text-primary-foreground font-bold text-xs px-2.5 py-1 rounded-sm shadow-lg">
              -{discountPercentage}%
            </Badge>
          )}

          {/* Primary Image with scale on hover */}
          <img
            src={primaryImage?.url || fallbackProductImage}
            alt={primaryImage?.altText || node.title}
            className={cn(
              "absolute inset-0 w-full h-full object-cover object-top transition-all duration-700",
              secondaryImage && "group-hover:opacity-0",
              "group-hover:scale-105"
            )}
          />
          {/* Secondary Image - only shown on hover if exists */}
          {secondaryImage && (
            <img
              src={secondaryImage.url}
              alt={secondaryImage.altText || node.title}
              className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
            />
          )}

          {/* Wishlist Button */}
          <button
            className={cn(
              "absolute top-3 w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm shadow-lg",
              "flex items-center justify-center hover:scale-110 transition-all duration-300",
              isWishlisted 
                ? "text-primary opacity-100" 
                : "text-foreground/60 hover:text-primary opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
            )}
            style={{ right: isOnSale && discountPercentage > 0 ? '60px' : '12px' }}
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

          {/* Size Selector Overlay - Shows on Hover (Like Aurelia) */}
          {hasMultipleVariants && (
            <div 
              className={cn(
                "absolute bottom-0 left-0 right-0 z-20 bg-background/95 backdrop-blur-md p-3 border-t border-border/50",
                "transition-transform duration-400 ease-out will-change-transform",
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
                      "min-w-[36px] h-8 px-2.5 text-xs font-medium border rounded-md transition-all duration-200",
                      "active:scale-95 touch-manipulation",
                      selectedSize === size.index
                        ? "border-brand-saffron bg-brand-saffron text-brand-deep shadow-md"
                        : size.available
                        ? "border-border bg-background text-foreground hover:border-brand-saffron hover:text-brand-saffron hover:shadow-sm"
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
                className="w-full h-10 text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground 
                         hover:bg-primary/90 transition-all rounded-md shadow-sm hover:shadow-md"
              >
                {selectedSize !== null ? "Add to Cart" : "Select Size"}
              </button>
            </div>
          )}
        </div>

        {/* Product Info - Flex grow to push button to bottom */}
        <div className="p-3 sm:p-4 flex flex-col flex-grow">
          <h3 className="font-display text-sm sm:text-base font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-300 leading-tight min-h-[2.5rem] sm:min-h-[2.75rem]">
            {node.title}
          </h3>
          
          {/* Price Display */}
          {price && (
            <div className="mt-2 space-y-1">
              <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
                {showDiscountFormat && originalPriceAmount ? (
                  <>
                    <span className="text-xs sm:text-sm text-muted-foreground line-through decoration-muted-foreground/50">
                      {formatPrice(originalPriceAmount.toString(), price.currencyCode)}
                    </span>
                    <span className="font-bold text-base sm:text-lg text-foreground">
                      {formatPrice(price.amount, price.currencyCode)}
                    </span>
                  </>
                ) : (
                  <span className="font-bold text-base sm:text-lg text-foreground">
                    {formatPrice(price.amount, price.currencyCode)}
                  </span>
                )}
              </div>
              {showDiscountFormat && originalPriceAmount && (
                <p className="text-[10px] sm:text-xs text-primary font-semibold">
                  {discountPercentage}% OFF · Save {formatPrice(savingsAmount.toString(), price.currencyCode)}
                </p>
              )}
            </div>
          )}

          {/* Spacer to push button to bottom */}
          <div className="flex-grow min-h-1 sm:min-h-2" />

          {/* Add to Cart Button - Always at bottom */}
          <div onClick={(e) => e.stopPropagation()} className="mt-2 sm:mt-3">
            <button
              onClick={handleAddToCart}
              className="w-full h-10 sm:h-11 text-[10px] sm:text-xs font-bold uppercase tracking-wider 
                       bg-gradient-to-r from-primary via-primary to-brand-maroon
                       text-primary-foreground rounded-md shadow-md
                       hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]
                       transition-all duration-300 touch-manipulation"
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
