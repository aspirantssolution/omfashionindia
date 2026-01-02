import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { fetchProducts, ShopifyProduct, formatPrice, storefrontApiRequest } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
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
        compareAtPriceRange {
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
  const [items, setItems] = useState<(VideoWithProduct | ShopifyProduct)[]>([]);
  const [loading, setLoading] = useState(true);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const loadData = async () => {
      try {
        const activeVideos = videos.filter(v => v.is_active);
        
        if (activeVideos.length > 0) {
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
          setItems(videosWithProductData);
        } else {
          const fetchedProducts = await fetchProducts(8);
          setItems(fetchedProducts);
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

  const getProduct = (item: VideoWithProduct | ShopifyProduct): ShopifyProduct | null => {
    if (isVideoItem(item)) return item.product || null;
    return item;
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleAddToCart = (product: ShopifyProduct, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const variant = product.node.variants?.edges?.[0]?.node;
    if (!variant) return;
    
    addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title || "Default",
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
    toast.success("Added to cart!", { position: "top-center" });
  };

  const toggleVideo = (id: string) => {
    const video = videoRefs.current[id];
    if (!video) return;

    if (playingVideo === id) {
      video.pause();
      setPlayingVideo(null);
    } else {
      // Pause any currently playing video
      if (playingVideo && videoRefs.current[playingVideo]) {
        videoRefs.current[playingVideo]?.pause();
      }
      video.play();
      setPlayingVideo(id);
    }
  };

  if (loading || videosLoading) {
    return (
      <section className="py-12 md:py-16 bg-secondary/20">
        <div className="container-wide">
          <Skeleton className="h-10 w-48 mx-auto mb-8" />
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="flex-shrink-0 w-[200px] aspect-[3/4] rounded-none" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="py-12 md:py-16 bg-secondary/30">
      <div className="container-wide">
        {/* Header - Aurelia Style */}
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-normal text-foreground tracking-tight">
            Watch & Buy
          </h2>
          <p className="text-sm text-muted-foreground mt-2">
            See our products in action
          </p>
        </div>

        {/* Horizontal Scrollable Cards */}
        <div className="relative group">
          {/* Navigation Arrows */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/90 border border-border rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-background"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-background/90 border border-border rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-background"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
          >
            {items.map((item) => {
              const isVideo = isVideoItem(item);
              const product = getProduct(item);
              const id = isVideo ? item.id : item.node.id;
              const title = isVideo ? (item.product?.node.title || item.title) : item.node.title;
              const thumbnail = isVideo 
                ? (item.thumbnail_url || item.product?.node.images?.edges?.[0]?.node?.url)
                : item.node.images?.edges?.[0]?.node?.url;
              const videoUrl = isVideo ? item.video_url : null;
              const price = product?.node.priceRange?.minVariantPrice;
              const compareAtPrice = product?.node.compareAtPriceRange?.minVariantPrice;
              const hasDiscount = compareAtPrice && price && parseFloat(compareAtPrice.amount) > parseFloat(price.amount);
              const discountPercent = hasDiscount 
                ? Math.round(((parseFloat(compareAtPrice.amount) - parseFloat(price.amount)) / parseFloat(compareAtPrice.amount)) * 100)
                : null;

              return (
                <div
                  key={id}
                  className="flex-shrink-0 w-[200px] md:w-[240px] group/card"
                >
                  {/* Tall Card */}
                  <div 
                    className="relative aspect-[3/4] overflow-hidden bg-secondary/30 cursor-pointer"
                    onClick={() => videoUrl && toggleVideo(id)}
                  >
                    {/* Video or Image */}
                    {videoUrl ? (
                      <>
                        <video
                          ref={(el) => { videoRefs.current[id] = el; }}
                          src={videoUrl}
                          poster={thumbnail || undefined}
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover object-top"
                          onEnded={() => setPlayingVideo(null)}
                        />
                        {/* Play Icon Overlay */}
                        {playingVideo !== id && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                              <Play className="h-5 w-5 text-primary ml-0.5" />
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <img
                        src={thumbnail || ''}
                        alt={title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/card:scale-105"
                      />
                    )}

                    {/* Discount Badge */}
                    {discountPercent && (
                      <span className="absolute top-3 right-3 text-[10px] font-bold bg-primary text-primary-foreground px-2 py-1">
                        -{discountPercent}%
                      </span>
                    )}
                  </div>

                  {/* Product Info */}
                  {product && (
                    <div className="mt-3 space-y-2">
                      <Link to={`/product/${product.node.handle}`}>
                        <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-tight hover:text-primary transition-colors">
                          {title}
                        </h3>
                      </Link>
                      
                      {price && (
                        <div className="flex items-baseline gap-2">
                          {hasDiscount && (
                            <span className="text-xs text-muted-foreground line-through">
                              {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                            </span>
                          )}
                          <span className="text-sm font-semibold text-foreground">
                            {formatPrice(price.amount, price.currencyCode)}
                          </span>
                        </div>
                      )}

                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className="text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};