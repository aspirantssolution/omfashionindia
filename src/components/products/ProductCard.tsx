import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShopifyProduct, formatPrice, CartItem } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { ProductQuickView } from "./ProductQuickView";
import { InlineSizeSelector } from "./InlineSizeSelector";
import fallbackProductImage from "@/assets/hero/pink-anarkali.png";

interface ProductCardProps {
  product: ShopifyProduct;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { node } = product;
  const addItem = useCartStore((state) => state.addItem);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const primaryImage = node.images?.edges?.[0]?.node;
  const secondaryImage = node.images?.edges?.[1]?.node;
  const firstVariant = node.variants?.edges?.[0]?.node;
  const price = node.priceRange?.minVariantPrice;
  const compareAtPrice = node.compareAtPriceRange?.minVariantPrice;

  // Check if product is on sale
  const isOnSale = node.tags?.includes('sale') || 
    (compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price?.amount || '0'));
  
  // Calculate discount percentage
  const discountPercentage = isOnSale && compareAtPrice && price
    ? Math.round(((parseFloat(compareAtPrice.amount) - parseFloat(price.amount)) / parseFloat(compareAtPrice.amount)) * 100)
    : node.tags?.includes('sale') ? 20 : 0;

  // Check for special badges
  const isOnlineExclusive = node.tags?.includes('online-exclusive') || node.tags?.includes('exclusive');
  const isNewArrival = node.tags?.includes('new') || node.tags?.includes('new-arrival');

  // Check if product has multiple variants (sizes)
  const hasMultipleVariants = (node.variants?.edges?.length || 0) > 1;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // If product has multiple variants (sizes), open QuickView for selection
    if (hasMultipleVariants) {
      setQuickViewOpen(true);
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
      <Link to={`/product/${node.handle}`} className="group card-product block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary/30">
          {/* Badges */}
          <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
            {isOnlineExclusive && (
              <Badge className="bg-foreground text-background font-medium text-[10px] px-2 py-0.5 rounded-none">
                ONLINE EXCLUSIVE
              </Badge>
            )}
            {isNewArrival && (
              <Badge className="bg-accent text-accent-foreground font-medium text-[10px] px-2 py-0.5 rounded-none">
                NEW ARRIVAL
              </Badge>
            )}
          </div>

          {/* Sale Badge - Top Right */}
          {isOnSale && discountPercentage > 0 && (
            <Badge className="absolute top-2 right-2 z-10 bg-destructive text-destructive-foreground font-bold text-xs px-2 py-1 rounded-none">
              -{discountPercentage}%
            </Badge>
          )}

          <img
            src={primaryImage?.url || fallbackProductImage}
            alt={primaryImage?.altText || node.title}
            className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 group-hover:opacity-0"
          />
          {secondaryImage && (
            <img
              src={secondaryImage.url}
              alt={secondaryImage.altText || node.title}
              className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}

          {/* Quick Actions on Hover */}
          <div className="absolute bottom-0 left-0 right-0 p-3
                          translate-y-full group-hover:translate-y-0 
                          transition-transform duration-300 ease-out space-y-2 bg-gradient-to-t from-background/90 to-transparent pt-8">
            <Button
              onClick={handleAddToCart}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold uppercase tracking-wide text-xs h-10"
              size="sm"
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
            <Button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setQuickViewOpen(true);
              }}
              variant="outline"
              className="w-full bg-background/80 hover:bg-background text-foreground border-border text-xs h-9"
              size="sm"
            >
              <Eye className="h-4 w-4 mr-2" />
              Quick View
            </Button>
          </div>

          {/* Wishlist */}
          <button
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm
                       flex items-center justify-center text-foreground/60 hover:text-destructive
                       opacity-0 group-hover:opacity-100 transition-all duration-300"
            style={{ right: isOnSale && discountPercentage > 0 ? '60px' : '8px' }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toast.info("Wishlist coming soon!");
            }}
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-3 space-y-2">
          <h3 className="font-medium text-sm text-foreground line-clamp-2 group-hover:text-primary transition-colors leading-tight">
            {node.title}
          </h3>
          
          {/* Price Display - Aurelia Style */}
          {price && (
            <div className="flex items-center gap-2 flex-wrap">
              {isOnSale && compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price.amount) && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                </span>
              )}
              <span className="font-semibold text-base text-foreground">
                {formatPrice(price.amount, price.currencyCode)}
              </span>
              {isOnSale && discountPercentage > 0 && (
                <span className="text-xs font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                  {discountPercentage}% off
                </span>
              )}
            </div>
          )}

          {/* Inline Size Selector - Aurelia Style */}
          <InlineSizeSelector product={product} className="pt-1" />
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
