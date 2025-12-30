import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/stores/wishlistStore";
import { fetchProducts, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";

const Wishlist = () => {
  const { items, removeItem, isLoading: wishlistLoading } = useWishlistStore();
  const addToCart = useCartStore((state) => state.addItem);
  const { user } = useAuth();
  
  const [products, setProducts] = useState<Map<string, ShopifyProduct>>(new Map());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      if (items.length === 0) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        // Fetch all products and filter by wishlist items
        const allProducts = await fetchProducts(100);
        const productMap = new Map<string, ShopifyProduct>();
        
        allProducts.forEach(product => {
          if (items.some(item => item.productId === product.node.id)) {
            productMap.set(product.node.id, product);
          }
        });
        
        setProducts(productMap);
      } catch (error) {
        console.error("Error loading wishlist products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [items]);

  const handleRemove = async (productId: string) => {
    await removeItem(productId);
    toast.success("Removed from wishlist");
  };

  const handleAddToCart = (product: ShopifyProduct) => {
    const firstVariant = product.node.variants?.edges?.[0]?.node;
    if (!firstVariant) return;

    addToCart({
      product,
      variantId: firstVariant.id,
      variantTitle: firstVariant.title,
      price: firstVariant.price,
      quantity: 1,
      selectedOptions: firstVariant.selectedOptions || [],
    });
    toast.success("Added to cart", { description: product.node.title });
  };

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      
      <main className="container-wide py-8 lg:py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <span className="text-foreground">Wishlist</span>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Heart className="h-6 w-6 text-primary fill-primary" />
            <h1 className="text-2xl lg:text-3xl font-serif font-bold">My Wishlist</h1>
            <span className="text-muted-foreground">({items.length} items)</span>
          </div>
          <Link to="/collections">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>

        {/* Content */}
        {loading || wishlistLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[3/4] w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-6">
              {user 
                ? "Save your favorite items to your wishlist and they'll appear here."
                : "Sign in to save items to your wishlist across devices."}
            </p>
            <div className="flex gap-3 justify-center">
              <Link to="/collections">
                <Button>Browse Collections</Button>
              </Link>
              {!user && (
                <Link to="/auth">
                  <Button variant="outline">Sign In</Button>
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {items.map((item) => {
              const product = products.get(item.productId);
              if (!product) {
                return (
                  <div key={item.productId} className="border border-border rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Product unavailable</p>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handleRemove(item.productId)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Remove
                    </Button>
                  </div>
                );
              }

              const { node } = product;
              const image = node.images?.edges?.[0]?.node;
              const price = node.priceRange?.minVariantPrice;

              return (
                <div 
                  key={item.productId} 
                  className="group border border-border rounded-lg overflow-hidden bg-card hover:shadow-lg transition-shadow"
                >
                  {/* Image */}
                  <Link to={`/product/${node.handle}`} className="block relative aspect-[3/4] overflow-hidden">
                    <img
                      src={image?.url || "/placeholder.svg"}
                      alt={image?.altText || node.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Remove Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleRemove(item.productId);
                      }}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/90 backdrop-blur-sm shadow-lg flex items-center justify-center text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </Link>

                  {/* Product Info */}
                  <div className="p-4 space-y-3">
                    <Link to={`/product/${node.handle}`}>
                      <h3 className="font-medium text-sm line-clamp-2 hover:text-primary transition-colors">
                        {node.title}
                      </h3>
                    </Link>
                    
                    {price && (
                      <p className="font-bold text-lg">
                        {formatPrice(price.amount, price.currencyCode)}
                      </p>
                    )}

                    <Button 
                      className="w-full" 
                      size="sm"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Wishlist;