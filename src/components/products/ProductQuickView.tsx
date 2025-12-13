import { useState } from "react";
import { X, Minus, Plus, ShoppingBag, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { ShopifyProduct, formatPrice, CartItem } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

interface ProductQuickViewProps {
  product: ShopifyProduct;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ProductQuickView = ({ product, open, onOpenChange }: ProductQuickViewProps) => {
  const { node } = product;
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const images = node.images?.edges || [];
  const variants = node.variants?.edges || [];
  const currentVariant = variants[selectedVariant]?.node;
  const price = currentVariant?.price || node.priceRange?.minVariantPrice;
  const compareAtPrice = node.compareAtPriceRange?.minVariantPrice;
  const isOnSale = node.tags?.includes('sale') || 
    (compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price?.amount || '0'));

  const handleAddToCart = () => {
    if (!currentVariant) return;

    const cartItem: CartItem = {
      product,
      variantId: currentVariant.id,
      variantTitle: currentVariant.title,
      price: currentVariant.price,
      quantity,
      selectedOptions: currentVariant.selectedOptions || [],
    };

    addItem(cartItem);
    toast.success("Added to bag", {
      description: `${node.title} x ${quantity}`,
      position: "top-center",
    });
    onOpenChange(false);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 gap-0 overflow-hidden">
        <DialogTitle className="sr-only">{node.title}</DialogTitle>
        
        {/* Close Button */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 z-50 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm
                     flex items-center justify-center hover:bg-background transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image Gallery */}
          <div className="relative aspect-[3/4] bg-secondary/30">
            {images[selectedImage] ? (
              <img
                src={images[selectedImage].node.url}
                alt={images[selectedImage].node.altText || node.title}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
              </div>
            )}

            {/* Image Navigation */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full 
                           bg-background/80 backdrop-blur-sm flex items-center justify-center
                           hover:bg-background transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full 
                           bg-background/80 backdrop-blur-sm flex items-center justify-center
                           hover:bg-background transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Thumbnails */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.slice(0, 5).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        selectedImage === index ? "bg-primary scale-125" : "bg-background/60"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Sale Badge */}
            {isOnSale && (
              <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground 
                            px-3 py-1 text-sm font-semibold">
                SALE
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="p-6 md:p-8 flex flex-col">
            <div className="flex-1 space-y-4">
              <h2 className="font-display text-2xl md:text-3xl font-medium">{node.title}</h2>
              
              {/* Price */}
              <div className="flex items-center gap-3">
                {price && (
                  <span className="font-display text-2xl text-primary font-semibold">
                    {formatPrice(price.amount, price.currencyCode)}
                  </span>
                )}
                {isOnSale && compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price?.amount || '0') && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                  </span>
                )}
              </div>

              {/* Description */}
              {node.description && (
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {node.description}
                </p>
              )}

              {/* Variants - Aurelia Style */}
              {variants.length > 1 && (
                <div className="space-y-3">
                  <label className="text-sm font-semibold uppercase tracking-wide">Select Size</label>
                  <div className="flex flex-wrap gap-2">
                    {variants.map((variant, index) => {
                      const sizeLabel = variant.node.title === "Default Title"
                        ? "One Size"
                        : variant.node.selectedOptions.map((o) => o.value).join(" / ");
                      return (
                        <button
                          key={variant.node.id}
                          onClick={() => setSelectedVariant(index)}
                          disabled={!variant.node.availableForSale}
                          className={`min-w-[44px] min-h-[44px] px-4 py-2.5 text-sm font-medium border-2 transition-all touch-manipulation active:scale-95 ${
                            selectedVariant === index
                              ? "border-foreground bg-foreground text-background"
                              : variant.node.availableForSale
                              ? "border-border hover:border-foreground bg-background"
                              : "border-border/50 text-muted-foreground line-through opacity-50 cursor-not-allowed bg-muted/30"
                          }`}
                        >
                          {sizeLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Quantity</label>
                <div className="flex items-center gap-3 border border-border rounded w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-secondary transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-secondary transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6 pt-6 border-t border-border">
              <Button
                onClick={handleAddToCart}
                className="flex-1 btn-gold"
                size="lg"
                disabled={!currentVariant?.availableForSale}
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                {currentVariant?.availableForSale ? "Add to Bag" : "Out of Stock"}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-4"
                onClick={() => toast.info("Wishlist coming soon!")}
              >
                <Heart className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};