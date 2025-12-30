import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Play, ShoppingBag, Pause, Volume2, VolumeX } from "lucide-react";
import { fetchProducts, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";

export const WatchToBuySection = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ShopifyProduct | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts(6);
        setProducts(fetchedProducts);
        if (fetchedProducts.length > 0) {
          setSelectedProduct(fetchedProducts[0]);
        }
      } catch (error) {
        console.error("Error fetching watch to buy products:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const handleAddToCart = (product: ShopifyProduct) => {
    const variant = product.node.variants?.edges?.[0]?.node;
    if (!variant) return;
    
    addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title || "Default",
      price: {
        amount: variant.price.amount,
        currencyCode: variant.price.currencyCode,
      },
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Added to cart!", { position: "top-center" });
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Get video URL - placeholder for future video support
  const getVideoUrl = () => {
    // Videos can be added via Shopify metafields in the future
    return null;
  };

  const videoUrl = getVideoUrl();

  if (loading) {
    return (
      <section className="py-12 md:py-16 bg-secondary/20">
        <div className="container-wide">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="aspect-[4/5] rounded-xl" />
            <div className="grid grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[3/4] rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 md:py-12 lg:py-16 bg-secondary/20">
      <div className="container-wide">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground mb-2 md:mb-3">
            Watch to Buy
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            See our products in action
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 items-start">
          {/* Featured Product / Video Area */}
          {selectedProduct && (
            <div className="relative aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] rounded-lg md:rounded-xl overflow-hidden bg-secondary group order-1 lg:order-1">
              {videoUrl ? (
                <>
                  <video
                    ref={videoRef}
                    src={videoUrl}
                    loop
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  />
                  
                  {/* Video Controls */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={toggleMute}
                      className="w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                    >
                      {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    </button>
                  </div>
                  
                  {/* Play/Pause Overlay */}
                  <button
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                      {isPlaying ? (
                        <Pause className="h-8 w-8 text-primary" />
                      ) : (
                        <Play className="h-8 w-8 text-primary ml-1" />
                      )}
                    </div>
                  </button>
                </>
              ) : (
                <>
                  <img
                    src={selectedProduct.node.images?.edges?.[0]?.node?.url || ""}
                    alt={selectedProduct.node.title}
                    className="w-full h-full object-cover object-top"
                  />
                  
                  {/* Play Button Overlay (decorative for products without video) */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                      <Play className="h-8 w-8 text-primary ml-1" />
                    </div>
                  </div>
                </>
              )}
              
              {/* Product Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-semibold text-base md:text-lg mb-1 md:mb-2 line-clamp-2">
                  {selectedProduct.node.title}
                </h3>
                <p className="text-white/90 font-bold text-lg md:text-xl mb-2 md:mb-3">
                  {formatPrice(
                    selectedProduct.node.priceRange?.minVariantPrice?.amount || "0",
                    selectedProduct.node.priceRange?.minVariantPrice?.currencyCode || "INR"
                  )}
                </p>
                <div className="flex gap-2 md:gap-3">
                  <Link to={`/product/${selectedProduct.node.handle}`}>
                    <Button size="sm" variant="secondary" className="text-xs md:text-sm h-8 md:h-9">
                      View Details
                    </Button>
                  </Link>
                  <Button 
                    size="sm" 
                    className="btn-gold text-xs md:text-sm h-8 md:h-9"
                    onClick={() => handleAddToCart(selectedProduct)}
                  >
                    <ShoppingBag className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Product Thumbnails Grid */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 order-2 lg:order-2">
            {products.map((product) => {
              const imageUrl = product.node.images?.edges?.[0]?.node?.url;
              const isSelected = selectedProduct?.node.id === product.node.id;
              
              return (
                <button
                  key={product.node.id}
                  onClick={() => {
                    setSelectedProduct(product);
                    setIsPlaying(false);
                  }}
                  className={`relative aspect-[3/4] rounded-md md:rounded-lg overflow-hidden transition-all touch-manipulation ${
                    isSelected ? "ring-2 ring-primary ring-offset-1 md:ring-offset-2" : "hover:opacity-80"
                  }`}
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={product.node.title}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full bg-secondary flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">No image</span>
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="h-6 w-6 text-white" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
