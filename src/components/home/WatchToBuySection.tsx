import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Play, ShoppingBag, Pause, Volume2, VolumeX } from "lucide-react";
import { fetchProducts, ShopifyProduct, formatPrice, storefrontApiRequest } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { useProductVideos, ProductVideo } from "@/hooks/useProductVideos";
import { toast } from "sonner";

interface VideoWithProduct extends ProductVideo {
  product?: ShopifyProduct;
}

const PRODUCT_BY_ID_QUERY = `
  query GetProductById($id: ID!) {
    node(id: $id) {
      ... on Product {
        id
        title
        description
        handle
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        images(first: 5) {
          edges {
            node {
              url
              altText
            }
          }
        }
        variants(first: 10) {
          edges {
            node {
              id
              title
              price {
                amount
                currencyCode
              }
              availableForSale
              selectedOptions {
                name
                value
              }
            }
          }
        }
      }
    }
  }
`;

export const WatchToBuySection = () => {
  const { videos, isLoading: videosLoading } = useProductVideos();
  const [videosWithProducts, setVideosWithProducts] = useState<VideoWithProduct[]>([]);
  const [fallbackProducts, setFallbackProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<VideoWithProduct | ShopifyProduct | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const addItem = useCartStore((state) => state.addItem);

  // Fetch linked products for videos OR fallback to Shopify products
  useEffect(() => {
    const loadData = async () => {
      try {
        const activeVideos = videos.filter(v => v.is_active);
        
        if (activeVideos.length > 0) {
          // Fetch products for videos that have shopify_product_id
          const videosWithProductData = await Promise.all(
            activeVideos.map(async (video) => {
              if (video.shopify_product_id) {
                try {
                  const response = await storefrontApiRequest(PRODUCT_BY_ID_QUERY, {
                    id: video.shopify_product_id
                  });
                  if (response?.data?.node) {
                    return { ...video, product: { node: response.data.node } as ShopifyProduct };
                  }
                } catch (err) {
                  console.error("Error fetching product for video:", err);
                }
              }
              return video;
            })
          );
          
          setVideosWithProducts(videosWithProductData);
          if (videosWithProductData.length > 0) {
            setSelectedItem(videosWithProductData[0]);
          }
        }
        
        // Always fetch some products as fallback or for display
        const fetchedProducts = await fetchProducts(6);
        setFallbackProducts(fetchedProducts);
        
        // If no videos, use products
        if (activeVideos.length === 0 && fetchedProducts.length > 0) {
          setSelectedItem(fetchedProducts[0]);
        }
      } catch (error) {
        console.error("Error loading watch to buy data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!videosLoading) {
      loadData();
    }
  }, [videos, videosLoading]);

  const isVideoItem = (item: any): item is VideoWithProduct => {
    return item && 'video_url' in item;
  };

  const getProductFromItem = (item: VideoWithProduct | ShopifyProduct | null): ShopifyProduct | null => {
    if (!item) return null;
    if (isVideoItem(item)) return item.product || null;
    return item;
  };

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

  const getVideoUrl = (): string | null => {
    if (selectedItem && isVideoItem(selectedItem)) {
      return selectedItem.video_url || null;
    }
    return null;
  };

  const getThumbnail = (item: VideoWithProduct | ShopifyProduct): string | null => {
    if (isVideoItem(item)) {
      // First try thumbnail, then product image
      return item.thumbnail_url || item.product?.node.images?.edges?.[0]?.node?.url || null;
    }
    return item.node.images?.edges?.[0]?.node?.url || null;
  };

  const getTitle = (item: VideoWithProduct | ShopifyProduct): string => {
    if (isVideoItem(item)) {
      return item.product?.node.title || item.title;
    }
    return item.node.title;
  };

  const videoUrl = getVideoUrl();
  // If we have videos, show them. Otherwise show products. But if videos have no images, use products.
  const usingVideos = videosWithProducts.length > 0;
  // For the thumbnails grid, use products if videos have no thumbnails
  const items = usingVideos 
    ? (videosWithProducts.some(v => getThumbnail(v)) ? videosWithProducts : fallbackProducts)
    : fallbackProducts;
  const product = getProductFromItem(selectedItem);

  if (loading || videosLoading) {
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

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="py-10 md:py-14 bg-secondary/20">
      <div className="container-wide">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl md:text-3xl font-normal text-foreground mb-1">
            Watch to Buy
          </h2>
          <p className="text-sm text-muted-foreground">
            See our products in action
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 items-start">
          {/* Featured Product / Video Area */}
          {selectedItem && (
            <div className="relative aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] rounded-lg md:rounded-xl overflow-hidden bg-secondary group order-1 lg:order-1">
              {videoUrl ? (
                <>
                  <video
                    ref={videoRef}
                    src={videoUrl}
                    loop
                    muted={isMuted}
                    playsInline
                    poster={getThumbnail(selectedItem)}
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
                    src={getThumbnail(selectedItem)}
                    alt={getTitle(selectedItem)}
                    className="w-full h-full object-cover object-top"
                  />
                  
                  {/* Play Button Overlay (decorative for items without video) */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                      <Play className="h-8 w-8 text-primary ml-1" />
                    </div>
                  </div>
                </>
              )}
              
              {/* Product Info Overlay */}
              {product && (
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-white font-semibold text-base md:text-lg mb-1 md:mb-2 line-clamp-2">
                    {product.node.title}
                  </h3>
                  <p className="text-white/90 font-bold text-lg md:text-xl mb-2 md:mb-3">
                    {formatPrice(
                      product.node.priceRange?.minVariantPrice?.amount || "0",
                      product.node.priceRange?.minVariantPrice?.currencyCode || "INR"
                    )}
                  </p>
                  <div className="flex gap-2 md:gap-3">
                    <Link to={`/product/${product.node.handle}`}>
                      <Button size="sm" variant="secondary" className="text-xs md:text-sm h-8 md:h-9">
                        View Details
                      </Button>
                    </Link>
                    <Button 
                      size="sm" 
                      className="btn-gold text-xs md:text-sm h-8 md:h-9"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              )}
              
              {/* Video-only info overlay (no linked product) */}
              {!product && isVideoItem(selectedItem) && (
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-white font-semibold text-base md:text-lg mb-1 line-clamp-2">
                    {selectedItem.title}
                  </h3>
                  {selectedItem.description && (
                    <p className="text-white/80 text-sm line-clamp-2">
                      {selectedItem.description}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Product/Video Thumbnails Grid */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 order-2 lg:order-2">
            {items.map((item) => {
              const thumbnail = getThumbnail(item);
              const title = getTitle(item);
              const isSelected = isVideoItem(selectedItem) && isVideoItem(item) 
                ? selectedItem.id === item.id 
                : !isVideoItem(selectedItem) && !isVideoItem(item)
                  ? (selectedItem as ShopifyProduct)?.node.id === (item as ShopifyProduct).node.id
                  : false;
              const hasVideo = isVideoItem(item) && item.video_url;
              
              return (
                <button
                  key={isVideoItem(item) ? item.id : item.node.id}
                  onClick={() => {
                    setSelectedItem(item);
                    setIsPlaying(false);
                  }}
                  className={`relative aspect-[3/4] rounded-md md:rounded-lg overflow-hidden transition-all touch-manipulation ${
                    isSelected ? "ring-2 ring-primary ring-offset-1 md:ring-offset-2" : "hover:opacity-80"
                  }`}
                >
                  {thumbnail ? (
                    <img
                      src={thumbnail}
                      alt={title}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full bg-secondary flex items-center justify-center">
                      <Play className="h-6 w-6 text-muted-foreground" />
                    </div>
                  )}
                  
                  {/* Video indicator badge */}
                  {hasVideo && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary/90 flex items-center justify-center">
                      <Play className="h-3 w-3 text-primary-foreground ml-0.5" />
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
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
