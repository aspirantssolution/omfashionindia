import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShopifyProduct, formatPrice, CartItem } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { ProductQuickView } from "./ProductQuickView";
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
    : node.tags?.includes('sale') ? 20 : 0; // Default 20% for tagged sale items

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
          {/* Sale Badge */}
          {isOnSale && (
            <Badge className="absolute top-3 left-3 z-10 bg-destructive text-destructive-foreground font-semibold px-2 py-1">
              SALE {discountPercentage > 0 && `${discountPercentage}% OFF`}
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

          {/* Quick Actions */}
          <div className="absolute bottom-0 left-0 right-0 p-4 
                          translate-y-full group-hover:translate-y-0 
                          transition-transform duration-300 ease-out space-y-2">
            <Button
              onClick={handleAddToCart}
              className="w-full btn-gold"
              size="sm"
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Add to Bag
            </Button>
            <Button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setQuickViewOpen(true);
              }}
              variant="secondary"
              className="w-full"
              size="sm"
            >
              <Eye className="h-4 w-4 mr-2" />
              Quick View
            </Button>
          </div>

          {/* Wishlist */}
          <button
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm
                       flex items-center justify-center text-foreground/60 hover:text-primary
                       opacity-0 group-hover:opacity-100 transition-all duration-300"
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
        <div className="p-4">
          <h3 className="font-medium text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {node.title}
          </h3>
          {price && (
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-display text-lg font-semibold text-primary">
                {formatPrice(price.amount, price.currencyCode)}
              </p>
              {isOnSale && compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price.amount) && (
                <p className="text-sm text-muted-foreground line-through">
                  {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                </p>
              )}
              {isOnSale && discountPercentage > 0 && (
                <span className="text-xs font-medium text-destructive">
                  {discountPercentage}% off
                </span>
              )}
            </div>
          )}
        </div>
      </Link>

      {/* QuickView Dialog - rendered outside the Link */}
      <ProductQuickView
        product={product}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
      />
    </>
  );
};
