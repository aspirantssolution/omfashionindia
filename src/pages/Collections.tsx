import { useState, useEffect } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Loader2, SlidersHorizontal, X, ChevronDown } from "lucide-react";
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
import { Slider } from "@/components/ui/slider";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const productTypes = [
  "Kurta",
  "Kurta Set",
  "Kurti Set",
  "Anarkali Suit",
  "Wedding Wear",
  "Dress",
  "Lehenga",
  "Saree",
];

const colorOptions = [
  { name: "Red", value: "red", hex: "#DC2626" },
  { name: "Pink", value: "pink", hex: "#EC4899" },
  { name: "Blue", value: "blue", hex: "#3B82F6" },
  { name: "Navy", value: "navy", hex: "#1E3A5F" },
  { name: "Green", value: "green", hex: "#22C55E" },
  { name: "Yellow", value: "yellow", hex: "#EAB308" },
  { name: "Orange", value: "orange", hex: "#F97316" },
  { name: "Purple", value: "purple", hex: "#A855F7" },
  { name: "Maroon", value: "maroon", hex: "#7F1D1D" },
  { name: "White", value: "white", hex: "#FFFFFF" },
  { name: "Black", value: "black", hex: "#171717" },
  { name: "Beige", value: "beige", hex: "#D4C4A8" },
];

const Collections = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("featured");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 15000]);
  const [maxPrice, setMaxPrice] = useState(15000);
  
  // Collapsible states
  const [typesOpen, setTypesOpen] = useState(true);
  const [colorsOpen, setColorsOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts(50);
        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);
        
        // Calculate max price from products
        if (fetchedProducts.length > 0) {
          const prices = fetchedProducts.map(p => 
            parseFloat(p.node.priceRange.minVariantPrice.amount)
          );
          const calculatedMax = Math.ceil(Math.max(...prices) / 1000) * 1000;
          setMaxPrice(calculatedMax);
          setPriceRange([0, calculatedMax]);
        }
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
      result = result.filter((p) => {
        const productType = p.node.variants?.edges?.[0]?.node?.title?.toLowerCase() || "";
        const productTitle = p.node.title.toLowerCase();
        return selectedTypes.some(type => 
          productType.includes(type.toLowerCase()) || 
          productTitle.includes(type.toLowerCase())
        );
      });
    }

    // Filter by color
    if (selectedColors.length > 0) {
      result = result.filter((p) => {
        const title = p.node.title.toLowerCase();
        const description = p.node.description?.toLowerCase() || "";
        return selectedColors.some(color => 
          title.includes(color.toLowerCase()) || 
          description.includes(color.toLowerCase())
        );
      });
    }

    // Filter by price range
    result = result.filter((p) => {
      const price = parseFloat(p.node.priceRange.minVariantPrice.amount);
      return price >= priceRange[0] && price <= priceRange[1];
    });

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
      case "newest":
        // Keep original order (assuming newest first from API)
        break;
    }

    setFilteredProducts(result);
  }, [products, sortBy, selectedTypes, selectedColors, priceRange]);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedColors([]);
    setPriceRange([0, maxPrice]);
    setSortBy("featured");
  };

  const activeFilterCount = selectedTypes.length + selectedColors.length + 
    (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0);
  const hasActiveFilters = activeFilterCount > 0;

  const formatPriceLabel = (value: number) => {
    if (value >= 1000) {
      return `₹${(value / 1000).toFixed(0)}K`;
    }
    return `₹${value}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Page Header */}
        <div className="bg-secondary py-12 md:py-16">
          <div className="container-wide">
            <ScrollReveal>
              <h1 className="section-title text-center">All Collections</h1>
              <p className="text-muted-foreground text-center mt-4 max-w-2xl mx-auto">
                Explore our complete range of handcrafted ethnic wear, designed for every occasion
              </p>
            </ScrollReveal>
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
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[320px] overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle className="flex items-center justify-between">
                      Filters
                      {hasActiveFilters && (
                        <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs">
                          Clear all
                        </Button>
                      )}
                    </SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    <FilterContent
                      selectedTypes={selectedTypes}
                      toggleType={toggleType}
                      selectedColors={selectedColors}
                      toggleColor={toggleColor}
                      priceRange={priceRange}
                      setPriceRange={setPriceRange}
                      maxPrice={maxPrice}
                      formatPriceLabel={formatPriceLabel}
                      typesOpen={typesOpen}
                      setTypesOpen={setTypesOpen}
                      colorsOpen={colorsOpen}
                      setColorsOpen={setColorsOpen}
                      priceOpen={priceOpen}
                      setPriceOpen={setPriceOpen}
                    />
                  </div>
                </SheetContent>
              </Sheet>

              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{filteredProducts.length}</span> products
              </p>

              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-muted-foreground hover:text-foreground"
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
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name-az">Name: A to Z</SelectItem>
                <SelectItem value="name-za">Name: Z to A</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Active Filters Tags */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedTypes.map((type) => (
                <Button
                  key={type}
                  variant="secondary"
                  size="sm"
                  onClick={() => toggleType(type)}
                  className="h-7 text-xs"
                >
                  {type}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {selectedColors.map((color) => {
                const colorOption = colorOptions.find(c => c.value === color);
                return (
                  <Button
                    key={color}
                    variant="secondary"
                    size="sm"
                    onClick={() => toggleColor(color)}
                    className="h-7 text-xs"
                  >
                    <span
                      className="w-3 h-3 rounded-full mr-1.5 border border-border"
                      style={{ backgroundColor: colorOption?.hex }}
                    />
                    {colorOption?.name}
                    <X className="h-3 w-3 ml-1" />
                  </Button>
                );
              })}
              {(priceRange[0] > 0 || priceRange[1] < maxPrice) && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPriceRange([0, maxPrice])}
                  className="h-7 text-xs"
                >
                  {formatPriceLabel(priceRange[0])} - {formatPriceLabel(priceRange[1])}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              )}
            </div>
          )}

          <div className="flex gap-8">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-1">
                <FilterContent
                  selectedTypes={selectedTypes}
                  toggleType={toggleType}
                  selectedColors={selectedColors}
                  toggleColor={toggleColor}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  maxPrice={maxPrice}
                  formatPriceLabel={formatPriceLabel}
                  typesOpen={typesOpen}
                  setTypesOpen={setTypesOpen}
                  colorsOpen={colorsOpen}
                  setColorsOpen={setColorsOpen}
                  priceOpen={priceOpen}
                  setPriceOpen={setPriceOpen}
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
                  <p className="text-muted-foreground mb-2">No products found</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Try adjusting your filters to find what you're looking for
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear all filters
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {filteredProducts.map((product, index) => (
                    <ScrollReveal key={product.node.id} delay={index * 0.05}>
                      <ProductCard product={product} />
                    </ScrollReveal>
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
  selectedColors: string[];
  toggleColor: (color: string) => void;
  priceRange: [number, number];
  setPriceRange: (value: [number, number]) => void;
  maxPrice: number;
  formatPriceLabel: (value: number) => string;
  typesOpen: boolean;
  setTypesOpen: (value: boolean) => void;
  colorsOpen: boolean;
  setColorsOpen: (value: boolean) => void;
  priceOpen: boolean;
  setPriceOpen: (value: boolean) => void;
}

const FilterContent = ({
  selectedTypes,
  toggleType,
  selectedColors,
  toggleColor,
  priceRange,
  setPriceRange,
  maxPrice,
  formatPriceLabel,
  typesOpen,
  setTypesOpen,
  colorsOpen,
  setColorsOpen,
  priceOpen,
  setPriceOpen,
}: FilterContentProps) => (
  <>
    {/* Product Type */}
    <Collapsible open={typesOpen} onOpenChange={setTypesOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
        <h3 className="font-display text-base font-semibold">Category</h3>
        <ChevronDown className={cn(
          "h-4 w-4 text-muted-foreground transition-transform",
          typesOpen && "rotate-180"
        )} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4 pb-2">
        <div className="space-y-3">
          {productTypes.map((type) => (
            <label key={type} className="flex items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={selectedTypes.includes(type)}
                onCheckedChange={() => toggleType(type)}
              />
              <span className="text-sm group-hover:text-primary transition-colors">{type}</span>
            </label>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>

    {/* Color Filter */}
    <Collapsible open={colorsOpen} onOpenChange={setColorsOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
        <h3 className="font-display text-base font-semibold">Color</h3>
        <ChevronDown className={cn(
          "h-4 w-4 text-muted-foreground transition-transform",
          colorsOpen && "rotate-180"
        )} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4 pb-2">
        <div className="grid grid-cols-6 gap-2">
          {colorOptions.map((color) => (
            <button
              key={color.value}
              onClick={() => toggleColor(color.value)}
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-all duration-200 relative",
                selectedColors.includes(color.value)
                  ? "border-primary ring-2 ring-primary/30 scale-110"
                  : "border-border hover:border-primary/50 hover:scale-105",
                color.value === "white" && "border-border"
              )}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            >
              {selectedColors.includes(color.value) && (
                <span className={cn(
                  "absolute inset-0 flex items-center justify-center text-xs font-bold",
                  ["white", "yellow", "beige"].includes(color.value) ? "text-foreground" : "text-white"
                )}>
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
        {selectedColors.length > 0 && (
          <p className="text-xs text-muted-foreground mt-3">
            Selected: {selectedColors.map(c => colorOptions.find(o => o.value === c)?.name).join(", ")}
          </p>
        )}
      </CollapsibleContent>
    </Collapsible>

    {/* Price Range */}
    <Collapsible open={priceOpen} onOpenChange={setPriceOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
        <h3 className="font-display text-base font-semibold">Price</h3>
        <ChevronDown className={cn(
          "h-4 w-4 text-muted-foreground transition-transform",
          priceOpen && "rotate-180"
        )} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4 pb-2">
        <div className="px-1">
          <Slider
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as [number, number])}
            min={0}
            max={maxPrice}
            step={100}
            className="mb-4"
          />
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">{formatPriceLabel(priceRange[0])}</span>
            <span className="text-muted-foreground">—</span>
            <span className="font-medium text-foreground">{formatPriceLabel(priceRange[1])}</span>
          </div>
        </div>
        
        {/* Quick Price Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPriceRange([0, 2000])}
            className={cn(
              "text-xs h-8",
              priceRange[0] === 0 && priceRange[1] === 2000 && "border-primary bg-primary/5"
            )}
          >
            Under ₹2K
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPriceRange([2000, 5000])}
            className={cn(
              "text-xs h-8",
              priceRange[0] === 2000 && priceRange[1] === 5000 && "border-primary bg-primary/5"
            )}
          >
            ₹2K - ₹5K
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPriceRange([5000, 10000])}
            className={cn(
              "text-xs h-8",
              priceRange[0] === 5000 && priceRange[1] === 10000 && "border-primary bg-primary/5"
            )}
          >
            ₹5K - ₹10K
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPriceRange([10000, maxPrice])}
            className={cn(
              "text-xs h-8",
              priceRange[0] === 10000 && priceRange[1] === maxPrice && "border-primary bg-primary/5"
            )}
          >
            Above ₹10K
          </Button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  </>
);

export default Collections;
