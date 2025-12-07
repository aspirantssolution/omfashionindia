import { useState, useEffect } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Loader2, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";

const productTypes = [
  "Kurta",
  "Kurta Set",
  "Kurti Set",
  "Anarkali Suit",
  "Wedding Wear",
  "Dress",
];

const Collections = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("featured");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<string>("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts(50);
        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  useEffect(() => {
    let result = [...products];

    // Filter by type
    if (selectedTypes.length > 0) {
      result = result.filter((p) =>
        selectedTypes.includes(p.node.variants?.edges?.[0]?.node?.title || "")
      );
    }

    // Filter by price range
    if (priceRange) {
      result = result.filter((p) => {
        const price = parseFloat(p.node.priceRange.minVariantPrice.amount);
        switch (priceRange) {
          case "under-1000":
            return price < 1000;
          case "1000-2000":
            return price >= 1000 && price < 2000;
          case "2000-3500":
            return price >= 2000 && price < 3500;
          case "above-3500":
            return price >= 3500;
          default:
            return true;
        }
      });
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort(
          (a, b) =>
            parseFloat(a.node.priceRange.minVariantPrice.amount) -
            parseFloat(b.node.priceRange.minVariantPrice.amount)
        );
        break;
      case "price-high":
        result.sort(
          (a, b) =>
            parseFloat(b.node.priceRange.minVariantPrice.amount) -
            parseFloat(a.node.priceRange.minVariantPrice.amount)
        );
        break;
      case "name-az":
        result.sort((a, b) => a.node.title.localeCompare(b.node.title));
        break;
      case "name-za":
        result.sort((a, b) => b.node.title.localeCompare(a.node.title));
        break;
    }

    setFilteredProducts(result);
  }, [products, sortBy, selectedTypes, priceRange]);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setPriceRange("");
    setSortBy("featured");
  };

  const hasActiveFilters = selectedTypes.length > 0 || priceRange;

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Page Header */}
        <div className="bg-secondary py-12 md:py-16">
          <div className="container-wide">
            <h1 className="section-title text-center">All Collections</h1>
            <p className="text-muted-foreground text-center mt-4 max-w-2xl mx-auto">
              Explore our complete range of handcrafted ethnic wear, designed for every occasion
            </p>
          </div>
        </div>

        <div className="container-wide py-8 md:py-12">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              {/* Mobile Filter Button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                    {hasActiveFilters && (
                      <span className="ml-2 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                        {selectedTypes.length + (priceRange ? 1 : 0)}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px]">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    <FilterContent
                      selectedTypes={selectedTypes}
                      toggleType={toggleType}
                      priceRange={priceRange}
                      setPriceRange={setPriceRange}
                    />
                  </div>
                </SheetContent>
              </Sheet>

              <p className="text-sm text-muted-foreground">
                {filteredProducts.length} products
              </p>

              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-muted-foreground"
                >
                  Clear all
                  <X className="h-4 w-4 ml-1" />
                </Button>
              )}
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name-az">Name: A to Z</SelectItem>
                <SelectItem value="name-za">Name: Z to A</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-6">
                <FilterContent
                  selectedTypes={selectedTypes}
                  toggleType={toggleType}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                />
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground">No products found</p>
                  <Button variant="outline" className="mt-4" onClick={clearFilters}>
                    Clear filters
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.node.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

interface FilterContentProps {
  selectedTypes: string[];
  toggleType: (type: string) => void;
  priceRange: string;
  setPriceRange: (value: string) => void;
}

const FilterContent = ({
  selectedTypes,
  toggleType,
  priceRange,
  setPriceRange,
}: FilterContentProps) => (
  <>
    {/* Product Type */}
    <div>
      <h3 className="font-display text-lg font-semibold mb-4">Product Type</h3>
      <div className="space-y-3">
        {productTypes.map((type) => (
          <label key={type} className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              checked={selectedTypes.includes(type)}
              onCheckedChange={() => toggleType(type)}
            />
            <span className="text-sm">{type}</span>
          </label>
        ))}
      </div>
    </div>

    {/* Price Range */}
    <div>
      <h3 className="font-display text-lg font-semibold mb-4">Price Range</h3>
      <Select value={priceRange} onValueChange={setPriceRange}>
        <SelectTrigger>
          <SelectValue placeholder="Select price range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="under-1000">Under ₹1,000</SelectItem>
          <SelectItem value="1000-2000">₹1,000 - ₹2,000</SelectItem>
          <SelectItem value="2000-3500">₹2,000 - ₹3,500</SelectItem>
          <SelectItem value="above-3500">Above ₹3,500</SelectItem>
        </SelectContent>
      </Select>
    </div>
  </>
);

export default Collections;
