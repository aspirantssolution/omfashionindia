import { useState, useEffect, useMemo } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Loader2, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import collectionsHeader from "@/assets/headers/collections-header.png";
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
  SheetFooter,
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
  "Footwear",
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
  { name: "Gold", value: "gold", hex: "#D4AF37" },
  { name: "Rose", value: "rose", hex: "#F43F5E" },
];

const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL", "2XL", "3XL"];

const discountOptions = [
  { label: "10% and above", value: 10 },
  { label: "20% and above", value: 20 },
  { label: "30% and above", value: 30 },
  { label: "40% and above", value: 40 },
  { label: "50% and above", value: 50 },
  { label: "60% and above", value: 60 },
];

const occasionOptions = [
  "Casual",
  "Festive",
  "Wedding",
  "Party",
  "Work",
  "Daily Wear",
];

const sleeveOptions = [
  "Sleeveless",
  "Short Sleeve",
  "3/4 Sleeve",
  "Full Sleeve",
  "Elbow Sleeve",
];

const Collections = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("featured");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedSleeves, setSelectedSleeves] = useState<string[]>([]);
  const [selectedDiscount, setSelectedDiscount] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 15000]);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  
  // Collapsible states
  const [typesOpen, setTypesOpen] = useState(true);
  const [colorsOpen, setColorsOpen] = useState(false);
  const [sizesOpen, setSizesOpen] = useState(true);
  const [occasionsOpen, setOccasionsOpen] = useState(false);
  const [sleevesOpen, setSleevesOpen] = useState(false);
  const [discountOpen, setDiscountOpen] = useState(true);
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

  // Calculate product counts for filters
  const productCounts = useMemo(() => {
    const typeCounts: Record<string, number> = {};
    const colorCounts: Record<string, number> = {};
    const sizeCounts: Record<string, number> = {};

    products.forEach((p) => {
      // Count by type
      productTypes.forEach((type) => {
        const productType = p.node.variants?.edges?.[0]?.node?.title?.toLowerCase() || "";
        const productTitle = p.node.title.toLowerCase();
        if (productType.includes(type.toLowerCase()) || productTitle.includes(type.toLowerCase())) {
          typeCounts[type] = (typeCounts[type] || 0) + 1;
        }
      });

      // Count by color
      colorOptions.forEach((color) => {
        const title = p.node.title.toLowerCase();
        const description = p.node.description?.toLowerCase() || "";
        if (title.includes(color.value.toLowerCase()) || description.includes(color.value.toLowerCase())) {
          colorCounts[color.value] = (colorCounts[color.value] || 0) + 1;
        }
      });

      // Count by size
      p.node.variants?.edges?.forEach((v) => {
        const sizeOption = v.node.selectedOptions?.find(opt => opt.name.toLowerCase() === 'size');
        if (sizeOption) {
          sizeCounts[sizeOption.value] = (sizeCounts[sizeOption.value] || 0) + 1;
        }
      });
    });

    return { typeCounts, colorCounts, sizeCounts };
  }, [products]);

  // Calculate discount for a product
  const getProductDiscount = (product: ShopifyProduct): number => {
    const price = parseFloat(product.node.priceRange?.minVariantPrice?.amount || '0');
    const compareAtPrice = parseFloat(product.node.compareAtPriceRange?.minVariantPrice?.amount || '0');
    if (compareAtPrice > price) {
      return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
    }
    return 0;
  };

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

    // Filter by size
    if (selectedSizes.length > 0) {
      result = result.filter((p) => {
        return p.node.variants?.edges?.some((v) => {
          const sizeOption = v.node.selectedOptions?.find(opt => opt.name.toLowerCase() === 'size');
          return sizeOption && selectedSizes.includes(sizeOption.value);
        });
      });
    }

    // Filter by occasion (based on tags or title/description)
    if (selectedOccasions.length > 0) {
      result = result.filter((p) => {
        const title = p.node.title.toLowerCase();
        const description = p.node.description?.toLowerCase() || "";
        const tags = p.node.tags?.map(t => t.toLowerCase()) || [];
        return selectedOccasions.some(occasion => 
          title.includes(occasion.toLowerCase()) || 
          description.includes(occasion.toLowerCase()) ||
          tags.some(tag => tag.includes(occasion.toLowerCase()))
        );
      });
    }

    // Filter by sleeve (based on title/description)
    if (selectedSleeves.length > 0) {
      result = result.filter((p) => {
        const title = p.node.title.toLowerCase();
        const description = p.node.description?.toLowerCase() || "";
        return selectedSleeves.some(sleeve => 
          title.includes(sleeve.toLowerCase()) || 
          description.includes(sleeve.toLowerCase())
        );
      });
    }

    // Filter by discount
    if (selectedDiscount !== null) {
      result = result.filter((p) => getProductDiscount(p) >= selectedDiscount);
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
      case "discount":
        result.sort((a, b) => getProductDiscount(b) - getProductDiscount(a));
        break;
      case "newest":
        // Keep original order (assuming newest first from API)
        break;
    }

    setFilteredProducts(result);
  }, [products, sortBy, selectedTypes, selectedColors, selectedSizes, selectedOccasions, selectedSleeves, selectedDiscount, priceRange]);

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

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleOccasion = (occasion: string) => {
    setSelectedOccasions((prev) =>
      prev.includes(occasion) ? prev.filter((o) => o !== occasion) : [...prev, occasion]
    );
  };

  const toggleSleeve = (sleeve: string) => {
    setSelectedSleeves((prev) =>
      prev.includes(sleeve) ? prev.filter((s) => s !== sleeve) : [...prev, sleeve]
    );
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedOccasions([]);
    setSelectedSleeves([]);
    setSelectedDiscount(null);
    setPriceRange([0, maxPrice]);
    setSortBy("featured");
  };

  const activeFilterCount = selectedTypes.length + selectedColors.length + selectedSizes.length + 
    selectedOccasions.length + selectedSleeves.length +
    (selectedDiscount !== null ? 1 : 0) +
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
        <div className="relative h-[300px] md:h-[400px] overflow-hidden">
          <img 
            src={collectionsHeader} 
            alt="All Collections"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="container-wide text-center">
              <ScrollReveal>
                <h1 className="section-title text-white text-center">All Collections</h1>
                <p className="text-white/90 text-center mt-4 max-w-2xl mx-auto">
                  Explore our complete range of handcrafted ethnic wear, designed for every occasion
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>

        <div className="container-wide py-8 md:py-12">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              {/* Mobile Filter Button */}
              <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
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
                <SheetContent side="left" className="w-[320px] flex flex-col p-0">
                  <SheetHeader className="p-4 border-b border-border">
                    <SheetTitle className="text-left font-display text-lg">
                      Filters
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex-1 overflow-y-auto p-4 space-y-1">
                    <FilterContent
                      selectedTypes={selectedTypes}
                      toggleType={toggleType}
                      selectedColors={selectedColors}
                      toggleColor={toggleColor}
                      selectedSizes={selectedSizes}
                      toggleSize={toggleSize}
                      selectedOccasions={selectedOccasions}
                      toggleOccasion={toggleOccasion}
                      selectedSleeves={selectedSleeves}
                      toggleSleeve={toggleSleeve}
                      selectedDiscount={selectedDiscount}
                      setSelectedDiscount={setSelectedDiscount}
                      priceRange={priceRange}
                      setPriceRange={setPriceRange}
                      maxPrice={maxPrice}
                      formatPriceLabel={formatPriceLabel}
                      typesOpen={typesOpen}
                      setTypesOpen={setTypesOpen}
                      colorsOpen={colorsOpen}
                      setColorsOpen={setColorsOpen}
                      sizesOpen={sizesOpen}
                      setSizesOpen={setSizesOpen}
                      occasionsOpen={occasionsOpen}
                      setOccasionsOpen={setOccasionsOpen}
                      sleevesOpen={sleevesOpen}
                      setSleevesOpen={setSleevesOpen}
                      discountOpen={discountOpen}
                      setDiscountOpen={setDiscountOpen}
                      priceOpen={priceOpen}
                      setPriceOpen={setPriceOpen}
                      productCounts={productCounts}
                    />
                  </div>
                  {/* Sticky Footer for Mobile */}
                  <SheetFooter className="p-4 border-t border-border bg-background flex-row gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 uppercase font-semibold tracking-wide"
                      onClick={clearFilters}
                    >
                      Clear
                    </Button>
                    <Button
                      className="flex-1 btn-gold uppercase font-semibold tracking-wide"
                      onClick={() => setMobileFilterOpen(false)}
                    >
                      Apply ({filteredProducts.length})
                    </Button>
                  </SheetFooter>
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
                <SelectItem value="discount">Discount</SelectItem>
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
              {selectedSizes.map((size) => (
                <Button
                  key={size}
                  variant="secondary"
                  size="sm"
                  onClick={() => toggleSize(size)}
                  className="h-7 text-xs"
                >
                  Size: {size}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {selectedOccasions.map((occasion) => (
                <Button
                  key={occasion}
                  variant="secondary"
                  size="sm"
                  onClick={() => toggleOccasion(occasion)}
                  className="h-7 text-xs"
                >
                  {occasion}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {selectedSleeves.map((sleeve) => (
                <Button
                  key={sleeve}
                  variant="secondary"
                  size="sm"
                  onClick={() => toggleSleeve(sleeve)}
                  className="h-7 text-xs"
                >
                  {sleeve}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {selectedDiscount !== null && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSelectedDiscount(null)}
                  className="h-7 text-xs"
                >
                  {selectedDiscount}%+ off
                  <X className="h-3 w-3 ml-1" />
                </Button>
              )}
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
                  selectedSizes={selectedSizes}
                  toggleSize={toggleSize}
                  selectedOccasions={selectedOccasions}
                  toggleOccasion={toggleOccasion}
                  selectedSleeves={selectedSleeves}
                  toggleSleeve={toggleSleeve}
                  selectedDiscount={selectedDiscount}
                  setSelectedDiscount={setSelectedDiscount}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  maxPrice={maxPrice}
                  formatPriceLabel={formatPriceLabel}
                  typesOpen={typesOpen}
                  setTypesOpen={setTypesOpen}
                  colorsOpen={colorsOpen}
                  setColorsOpen={setColorsOpen}
                  sizesOpen={sizesOpen}
                  setSizesOpen={setSizesOpen}
                  occasionsOpen={occasionsOpen}
                  setOccasionsOpen={setOccasionsOpen}
                  sleevesOpen={sleevesOpen}
                  setSleevesOpen={setSleevesOpen}
                  discountOpen={discountOpen}
                  setDiscountOpen={setDiscountOpen}
                  priceOpen={priceOpen}
                  setPriceOpen={setPriceOpen}
                  productCounts={productCounts}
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
  selectedSizes: string[];
  toggleSize: (size: string) => void;
  selectedOccasions: string[];
  toggleOccasion: (occasion: string) => void;
  selectedSleeves: string[];
  toggleSleeve: (sleeve: string) => void;
  selectedDiscount: number | null;
  setSelectedDiscount: (value: number | null) => void;
  priceRange: [number, number];
  setPriceRange: (value: [number, number]) => void;
  maxPrice: number;
  formatPriceLabel: (value: number) => string;
  typesOpen: boolean;
  setTypesOpen: (value: boolean) => void;
  colorsOpen: boolean;
  setColorsOpen: (value: boolean) => void;
  sizesOpen: boolean;
  setSizesOpen: (value: boolean) => void;
  occasionsOpen: boolean;
  setOccasionsOpen: (value: boolean) => void;
  sleevesOpen: boolean;
  setSleevesOpen: (value: boolean) => void;
  discountOpen: boolean;
  setDiscountOpen: (value: boolean) => void;
  priceOpen: boolean;
  setPriceOpen: (value: boolean) => void;
  productCounts: {
    typeCounts: Record<string, number>;
    colorCounts: Record<string, number>;
    sizeCounts: Record<string, number>;
  };
}

const FilterContent = ({
  selectedTypes,
  toggleType,
  selectedColors,
  toggleColor,
  selectedSizes,
  toggleSize,
  selectedOccasions,
  toggleOccasion,
  selectedSleeves,
  toggleSleeve,
  selectedDiscount,
  setSelectedDiscount,
  priceRange,
  setPriceRange,
  maxPrice,
  formatPriceLabel,
  typesOpen,
  setTypesOpen,
  colorsOpen,
  setColorsOpen,
  sizesOpen,
  setSizesOpen,
  occasionsOpen,
  setOccasionsOpen,
  sleevesOpen,
  setSleevesOpen,
  discountOpen,
  setDiscountOpen,
  priceOpen,
  setPriceOpen,
  productCounts,
}: FilterContentProps) => (
  <>
    {/* Product Type */}
    <Collapsible open={typesOpen} onOpenChange={setTypesOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Category</h3>
        <ChevronDown className={cn(
          "h-4 w-4 text-muted-foreground transition-transform",
          typesOpen && "rotate-180"
        )} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4 pb-2">
        <div className="space-y-3">
          {productTypes.map((type) => (
            <label key={type} className="flex items-center justify-between cursor-pointer group">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={selectedTypes.includes(type)}
                  onCheckedChange={() => toggleType(type)}
                />
                <span className="text-sm group-hover:text-primary transition-colors">{type}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                ({productCounts.typeCounts[type] || 0})
              </span>
            </label>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>

    {/* Size Filter */}
    <Collapsible open={sizesOpen} onOpenChange={setSizesOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Size</h3>
        <ChevronDown className={cn(
          "h-4 w-4 text-muted-foreground transition-transform",
          sizesOpen && "rotate-180"
        )} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4 pb-2">
        <div className="flex flex-wrap gap-2">
          {sizeOptions.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={cn(
                "min-w-[40px] h-9 px-3 text-xs font-medium border-2 transition-all",
                selectedSizes.includes(size)
                  ? "border-foreground bg-foreground text-background"
                  : "border-border hover:border-foreground bg-background"
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>

    {/* Discount Filter */}
    <Collapsible open={discountOpen} onOpenChange={setDiscountOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Discount</h3>
        <ChevronDown className={cn(
          "h-4 w-4 text-muted-foreground transition-transform",
          discountOpen && "rotate-180"
        )} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4 pb-2">
        <div className="space-y-3">
          {discountOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={selectedDiscount === option.value}
                onCheckedChange={() => setSelectedDiscount(selectedDiscount === option.value ? null : option.value)}
              />
              <span className="text-sm group-hover:text-primary transition-colors">{option.label}</span>
            </label>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>

    {/* Occasion Filter */}
    <Collapsible open={occasionsOpen} onOpenChange={setOccasionsOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Occasion</h3>
        <ChevronDown className={cn(
          "h-4 w-4 text-muted-foreground transition-transform",
          occasionsOpen && "rotate-180"
        )} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4 pb-2">
        <div className="space-y-3">
          {occasionOptions.map((occasion) => (
            <label key={occasion} className="flex items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={selectedOccasions.includes(occasion)}
                onCheckedChange={() => toggleOccasion(occasion)}
              />
              <span className="text-sm group-hover:text-primary transition-colors">{occasion}</span>
            </label>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>

    {/* Sleeve Filter */}
    <Collapsible open={sleevesOpen} onOpenChange={setSleevesOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Sleeve</h3>
        <ChevronDown className={cn(
          "h-4 w-4 text-muted-foreground transition-transform",
          sleevesOpen && "rotate-180"
        )} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-4 pb-2">
        <div className="space-y-3">
          {sleeveOptions.map((sleeve) => (
            <label key={sleeve} className="flex items-center gap-3 cursor-pointer group">
              <Checkbox
                checked={selectedSleeves.includes(sleeve)}
                onCheckedChange={() => toggleSleeve(sleeve)}
              />
              <span className="text-sm group-hover:text-primary transition-colors">{sleeve}</span>
            </label>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>

    {/* Color Filter */}
    <Collapsible open={colorsOpen} onOpenChange={setColorsOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Color</h3>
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
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Price</h3>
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
