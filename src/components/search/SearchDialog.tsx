import { useState, useEffect, useRef } from "react";
import { Search as SearchIcon, X, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchProducts, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const SearchDialog = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [allProducts, setAllProducts] = useState<ShopifyProduct[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load all products on mount
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await fetchProducts(50);
        setAllProducts(products);
      } catch (error) {
        console.error("Error loading products:", error);
      }
    };
    loadProducts();
  }, []);

  // Focus input when dialog opens
  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  // Filter products based on query
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    const searchTerm = query.toLowerCase();
    
    const filtered = allProducts.filter(
      (product) =>
        product.node.title.toLowerCase().includes(searchTerm) ||
        product.node.description?.toLowerCase().includes(searchTerm)
    );

    setResults(filtered.slice(0, 6));
    setLoading(false);
  }, [query, allProducts]);

  const handleClose = () => {
    setOpen(false);
    setQuery("");
    setResults([]);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <SearchIcon className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] p-0">
        <DialogHeader className="px-4 pt-4 pb-0">
          <DialogTitle className="sr-only">Search Products</DialogTitle>
        </DialogHeader>
        
        {/* Search Input */}
        <div className="relative px-4">
          <SearchIcon className="absolute left-7 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="pl-10 pr-10 h-12 text-base border-0 border-b rounded-none focus-visible:ring-0"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-7 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : query && results.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No products found for "{query}"
            </div>
          ) : results.length > 0 ? (
            <div className="divide-y divide-border">
              {results.map((product) => (
                <Link
                  key={product.node.id}
                  to={`/product/${product.node.handle}`}
                  onClick={handleClose}
                  className="flex items-center gap-4 p-4 hover:bg-secondary transition-colors"
                >
                  <div className="w-16 h-16 bg-muted rounded overflow-hidden flex-shrink-0">
                    {product.node.images?.edges?.[0]?.node && (
                      <img
                        src={product.node.images.edges[0].node.url}
                        alt={product.node.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{product.node.title}</h4>
                    <p className="text-sm text-muted-foreground truncate">
                      {product.node.description?.slice(0, 60)}...
                    </p>
                  </div>
                  <div className="font-medium text-primary">
                    {formatPrice(
                      product.node.priceRange.minVariantPrice.amount,
                      product.node.priceRange.minVariantPrice.currencyCode
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-4">
              <p className="text-sm text-muted-foreground mb-4">Popular searches</p>
              <div className="flex flex-wrap gap-2">
                {["Kurta", "Anarkali", "Wedding", "Silk", "Festive"].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 text-sm bg-secondary rounded-full hover:bg-muted transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {query && results.length > 0 && (
          <div className="border-t p-4">
            <Link
              to={`/collections?search=${encodeURIComponent(query)}`}
              onClick={handleClose}
              className="text-sm text-primary hover:underline"
            >
              View all results for "{query}" →
            </Link>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
