import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, Minus, Plus, ShoppingBag, Heart, Loader2, Truck, RefreshCw, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { fetchProductByHandle, formatPrice, ShopifyProduct, CartItem, createStorefrontCheckout } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SizeChart } from "@/components/products/SizeChart";
import { StickyAddToCart } from "@/components/products/StickyAddToCart";
import { ProductRecommendations } from "@/components/products/ProductRecommendations";
import { RecentlyViewed } from "@/components/products/RecentlyViewed";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { ProductDetailSkeleton } from "@/components/ui/skeleton-card";

const ProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<ShopifyProduct["node"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<number>(0);
  const [quantity, setQuantity] = useState(1);
  const [imageZoom, setImageZoom] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [buyNowLoading, setBuyNowLoading] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const { addProduct } = useRecentlyViewed();

  useEffect(() => {
    const loadProduct = async () => {
      if (!handle) return;
      try {
        setLoading(true);
        const data = await fetchProductByHandle(handle);
        setProduct(data);
        // Add to recently viewed
        if (data) {
          addProduct({ node: data });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [handle, addProduct]);

  const handleAddToCart = () => {
    if (!product) return;

    const variant = product.variants?.edges?.[selectedVariant]?.node;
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

  const handleBuyNow = async () => {
    if (!product) return;

    const variant = product.variants?.edges?.[selectedVariant]?.node;
    if (!variant) return;

    setBuyNowLoading(true);
    try {
      const cartItem: CartItem = {
        product: { node: product },
        variantId: variant.id,
        variantTitle: variant.title,
        price: variant.price,
        quantity,
        selectedOptions: variant.selectedOptions || [],
      };

      const checkoutUrl = await createStorefrontCheckout([cartItem]);
      window.open(checkoutUrl, '_blank');
    } catch (error) {
      console.error('Buy now failed:', error);
      toast.error("Checkout failed", {
        description: "Please try again or add to cart first.",
        position: "top-center",
      });
    } finally {
      setBuyNowLoading(false);
    }
  };

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <AnnouncementBar />
        <Header />
        <main className="container-wide py-8 md:py-12">
          <ProductDetailSkeleton />
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <AnnouncementBar />
        <Header />
        <div className="container-wide py-20 text-center">
          <h1 className="font-display text-3xl mb-4">Product Not Found</h1>
          <Link to="/" className="text-primary hover:underline">
            Return to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const images = product.images?.edges || [];
  const variants = product.variants?.edges || [];
  const currentVariant = variants[selectedVariant]?.node;
  const price = currentVariant?.price || product.priceRange?.minVariantPrice;
  const compareAtPrice = currentVariant?.compareAtPrice;
  const isOnSale = compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price?.amount || '0');

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      
      <main className="container-wide py-8 md:py-12">
        {/* Breadcrumb */}
        <Link
          to="/collections"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Collections
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div 
              className="relative aspect-[3/4] bg-secondary/30 rounded-lg overflow-hidden md:cursor-zoom-in"
              onMouseEnter={() => window.innerWidth >= 768 && setImageZoom(true)}
              onMouseLeave={() => setImageZoom(false)}
              onMouseMove={handleImageMouseMove}
            >
              {images[selectedImage] ? (
                <img
                  src={images[selectedImage].node.url}
                  alt={images[selectedImage].node.altText || product.title}
                  className="w-full h-full object-cover object-top transition-transform duration-200"
                  style={{
                    transform: imageZoom ? 'scale(1.5)' : 'scale(1)',
                    transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
                </div>
              )}

              {/* Sale Badge */}
              {isOnSale && (
                <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-3 py-1 text-sm font-semibold">
                  SALE
                </div>
              )}
            </div>
            
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-24 rounded overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-primary/50"
                    }`}
                  >
                    <img
                      src={img.node.url}
                      alt={img.node.altText || ""}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-medium mb-4">
                {product.title}
              </h1>
              <div className="flex items-center gap-3">
                {price && (
                  <p className="font-display text-2xl md:text-3xl text-primary font-semibold">
                    {formatPrice(price.amount, price.currencyCode)}
                  </p>
                )}
                {isOnSale && compareAtPrice && (
                  <p className="text-lg text-muted-foreground line-through">
                    {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                  </p>
                )}
              </div>
            </div>

            {/* Variants with Size Chart - Aurelia Style */}
            {variants.length > 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold uppercase tracking-wide">Select Size</label>
                  <SizeChart />
                </div>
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
                        className={`min-w-[52px] min-h-[48px] px-4 py-3 text-sm font-medium border-2 transition-all touch-manipulation active:scale-95 ${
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
            <div className="space-y-3">
              <label className="text-sm font-medium">Quantity</label>
              <div className="flex items-center border border-border rounded w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3.5 hover:bg-secondary transition-colors touch-manipulation active:bg-secondary"
                >
                  <Minus className="h-5 w-5" />
                </button>
                <span className="w-14 text-center font-medium text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3.5 hover:bg-secondary transition-colors touch-manipulation active:bg-secondary"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 pt-4">
              <div className="flex gap-3">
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
              <Button
                onClick={handleBuyNow}
                variant="secondary"
                size="lg"
                disabled={!currentVariant?.availableForSale || buyNowLoading}
                className="w-full"
              >
                {buyNowLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Zap className="h-5 w-5 mr-2" />
                    Buy Now
                  </>
                )}
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-border">
              {[
                { icon: Truck, title: "Free Shipping", desc: "Above ₹999" },
                { icon: RefreshCw, title: "Easy Returns", desc: "7 Days" },
                { icon: Shield, title: "Secure", desc: "Payment" },
              ].map((badge) => (
                <div key={badge.title} className="text-center">
                  <badge.icon className="h-5 w-5 mx-auto mb-1 text-primary" />
                  <p className="text-xs font-medium">{badge.title}</p>
                  <p className="text-xs text-muted-foreground">{badge.desc}</p>
                </div>
              ))}
            </div>

            {/* Accordion Details */}
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="description">
                <AccordionTrigger className="font-display text-lg">
                  Description
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {product.description || "No description available for this product."}
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="care">
                <AccordionTrigger className="font-display text-lg">
                  Care Instructions
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <ul className="space-y-2">
                    <li>• Dry clean recommended for best results</li>
                    <li>• If washing at home, use cold water and mild detergent</li>
                    <li>• Do not bleach or tumble dry</li>
                    <li>• Iron on low heat, preferably with a pressing cloth</li>
                    <li>• Store in a cool, dry place away from direct sunlight</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="shipping">
                <AccordionTrigger className="font-display text-lg">
                  Shipping & Returns
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <p className="mb-3">
                    <strong>Shipping:</strong> Free shipping on orders above ₹999. 
                    Standard delivery in 3-7 business days across India.
                  </p>
                  <p>
                    <strong>Returns:</strong> Easy returns within 7 days of delivery. 
                    Items must be unworn with original tags attached.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </main>

      {/* Product Recommendations */}
      <ProductRecommendations currentProductId={product.id} />
      
      {/* Recently Viewed */}
      <RecentlyViewed />

      {/* Sticky Add to Cart */}
      <StickyAddToCart 
        product={product} 
        selectedVariant={selectedVariant} 
        quantity={quantity} 
      />

      <Footer />
    </div>
  );
};

export default ProductDetail;