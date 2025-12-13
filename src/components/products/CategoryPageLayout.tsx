import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductFilters, FilterState, CollapsibleState, colorOptions, productTypes, formatPriceLabelUtil } from "@/components/products/ProductFilters";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Loader2, SlidersHorizontal, X, ImageOff } from "lucide-react";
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
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface Subcategory {
  name: string;
  slug: string;
  description: string;
  image?: string;
}

interface SubcategoryWithImage extends Subcategory {
  dynamicImage?: string;
}

interface CategoryPageLayoutProps {
  title: string;
  description: string;
  subcategories: Subcategory[];
  searchQuery: string;
  categoryParam?: string;
  hideCategories?: boolean;
  headerImage?: string;
}

const getProductDiscount = (product: ShopifyProduct): number => {
  const price = parseFloat(product.node.priceRange?.minVariantPrice?.amount || '0');
  const compareAtPrice = parseFloat(product.node.compareAtPriceRange?.minVariantPrice?.amount || '0');
  if (compareAtPrice > price) {
    return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
  }
  return 0;
};

export const CategoryPageLayout = ({
  title,
  description,
  subcategories,
  searchQuery,
  categoryParam = "",
  hideCategories = false,
  headerImage,
}: CategoryPageLayoutProps) => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [subcategoryImages, setSubcategoryImages] = useState<Record<string, string>>({});

  const [filterState, setFilterState] = useState<FilterState>({
    selectedTypes: [],
    selectedColors: [],
    selectedSizes: [],
    selectedOccasions: [],
    selectedSleeves: [],
    selectedDiscount: null,
    priceRange: [0, 15000],
  });

  const [collapsibleState, setCollapsibleState] = useState<CollapsibleState>({
    typesOpen: true,
    colorsOpen: false,
    sizesOpen: true,
    occasionsOpen: false,
    sleevesOpen: false,
    discountOpen: true,
    priceOpen: true,
  });

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts(50, searchQuery);
        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);
        
        if (fetchedProducts.length > 0) {
          const prices = fetchedProducts.map(p => 
            parseFloat(p.node.priceRange.minVariantPrice.amount)
          );
          const calculatedMax = Math.ceil(Math.max(...prices) / 1000) * 1000;
          setMaxPrice(calculatedMax);
          setFilterState(prev => ({ ...prev, priceRange: [0, calculatedMax] }));
          
          // Build subcategory images from products
          const imageMap: Record<string, string> = {};
          subcategories.forEach(cat => {
            if (!cat.image) {
              // Find first product matching this subcategory
              const matchingProduct = fetchedProducts.find(p => {
                const title = p.node.title.toLowerCase();
                const description = p.node.description?.toLowerCase() || "";
                const tags = p.node.tags?.map(t => t.toLowerCase()) || [];
                const slug = cat.slug.toLowerCase();
                const name = cat.name.toLowerCase();
                return title.includes(slug) || 
                       title.includes(name.split(' ')[0]) || 
                       description.includes(slug) ||
                       tags.some(t => t.includes(slug));
              });
              
              if (matchingProduct?.node.images?.edges?.[0]?.node?.url) {
                imageMap[cat.slug] = matchingProduct.node.images.edges[0].node.url;
              }
            }
          });
          setSubcategoryImages(imageMap);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [searchQuery, subcategories]);

  const productCounts = useMemo(() => {
    const typeCounts: Record<string, number> = {};
    const colorCounts: Record<string, number> = {};
    const sizeCounts: Record<string, number> = {};

    products.forEach((p) => {
      // Count by actual Shopify productType
      const shopifyType = p.node.productType || "";
      if (shopifyType) {
        typeCounts[shopifyType] = (typeCounts[shopifyType] || 0) + 1;
      }
      
      // Also count types that match in title for fallback
      productTypes.forEach((type) => {
        const productTitle = p.node.title.toLowerCase();
        if (productTitle.includes(type.toLowerCase()) && !typeCounts[type]) {
          typeCounts[type] = (typeCounts[type] || 0) + 1;
        }
      });

      colorOptions.forEach((color) => {
        const titleStr = p.node.title.toLowerCase();
        const descStr = p.node.description?.toLowerCase() || "";
        if (titleStr.includes(color.value.toLowerCase()) || descStr.includes(color.value.toLowerCase())) {
          colorCounts[color.value] = (colorCounts[color.value] || 0) + 1;
        }
      });

      p.node.variants?.edges?.forEach((v) => {
        const sizeOption = v.node.selectedOptions?.find(opt => opt.name.toLowerCase() === 'size');
        if (sizeOption) {
          sizeCounts[sizeOption.value] = (sizeCounts[sizeOption.value] || 0) + 1;
        }
      });
    });

    return { typeCounts, colorCounts, sizeCounts };
  }, [products]);

  useEffect(() => {
    let result = [...products];
    const { selectedTypes, selectedColors, selectedSizes, selectedOccasions, selectedSleeves, selectedDiscount, priceRange } = filterState;

    if (selectedTypes.length > 0) {
      result = result.filter((p) => {
        const shopifyType = p.node.productType?.toLowerCase() || "";
        const productTitle = p.node.title.toLowerCase();
        return selectedTypes.some(type => 
          shopifyType === type.toLowerCase() || 
          productTitle.includes(type.toLowerCase())
        );
      });
    }

    if (selectedColors.length > 0) {
      result = result.filter((p) => {
        const titleStr = p.node.title.toLowerCase();
        const descStr = p.node.description?.toLowerCase() || "";
        return selectedColors.some(color => 
          titleStr.includes(color.toLowerCase()) || 
          descStr.includes(color.toLowerCase())
        );
      });
    }

    if (selectedSizes.length > 0) {
      result = result.filter((p) => {
        return p.node.variants?.edges?.some((v) => {
          const sizeOption = v.node.selectedOptions?.find(opt => opt.name.toLowerCase() === 'size');
          return sizeOption && selectedSizes.includes(sizeOption.value);
        });
      });
    }

    if (selectedOccasions.length > 0) {
      result = result.filter((p) => {
        const titleStr = p.node.title.toLowerCase();
        const descStr = p.node.description?.toLowerCase() || "";
        const tags = p.node.tags?.map(t => t.toLowerCase()) || [];
        return selectedOccasions.some(occasion => 
          titleStr.includes(occasion.toLowerCase()) || 
          descStr.includes(occasion.toLowerCase()) ||
          tags.some(tag => tag.includes(occasion.toLowerCase()))
        );
      });
    }

    if (selectedSleeves.length > 0) {
      result = result.filter((p) => {
        const titleStr = p.node.title.toLowerCase();
        const descStr = p.node.description?.toLowerCase() || "";
        return selectedSleeves.some(sleeve => 
          titleStr.includes(sleeve.toLowerCase()) || 
          descStr.includes(sleeve.toLowerCase())
        );
      });
    }

    if (selectedDiscount !== null) {
      result = result.filter((p) => getProductDiscount(p) >= selectedDiscount);
    }

    result = result.filter((p) => {
      const price = parseFloat(p.node.priceRange.minVariantPrice.amount);
      return price >= priceRange[0] && price <= priceRange[1];
    });

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) =>
          parseFloat(a.node.priceRange.minVariantPrice.amount) -
          parseFloat(b.node.priceRange.minVariantPrice.amount)
        );
        break;
      case "price-high":
        result.sort((a, b) =>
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
    }

    setFilteredProducts(result);
  }, [products, sortBy, filterState]);

  const toggleFilter = (key: keyof FilterState, value: string) => {
    setFilterState(prev => {
      const arr = prev[key] as string[];
      return {
        ...prev,
        [key]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value],
      };
    });
  };

  const clearFilters = () => {
    setFilterState({
      selectedTypes: [],
      selectedColors: [],
      selectedSizes: [],
      selectedOccasions: [],
      selectedSleeves: [],
      selectedDiscount: null,
      priceRange: [0, maxPrice],
    });
    setSortBy("featured");
  };

  const activeFilterCount = 
    filterState.selectedTypes.length + 
    filterState.selectedColors.length + 
    filterState.selectedSizes.length + 
    filterState.selectedOccasions.length + 
    filterState.selectedSleeves.length +
    (filterState.selectedDiscount !== null ? 1 : 0) +
    (filterState.priceRange[0] > 0 || filterState.priceRange[1] < maxPrice ? 1 : 0);
  const hasActiveFilters = activeFilterCount > 0;

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero Banner */}
        {headerImage ? (
          <div className="relative w-full overflow-hidden">
            <img 
              src={headerImage} 
              alt={title}
              className="w-full h-auto object-cover"
            />
          </div>
        ) : (
          <div className="bg-gradient-to-r from-primary/10 to-secondary py-12 md:py-16">
            <div className="container-wide text-center">
              <ScrollReveal>
                <h1 className="font-display text-4xl md:text-5xl font-light mb-4">{title}</h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">{description}</p>
              </ScrollReveal>
            </div>
          </div>
        )}

        {/* Subcategories Grid with Images */}
        {subcategories.length > 0 && (
          <section className="container-wide py-8 md:py-12">
            <h2 className="text-xl font-display font-medium mb-6 text-center">Shop by Category</h2>
            <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide md:grid md:grid-cols-4 lg:grid-cols-5 md:overflow-visible">
              {subcategories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/collections?category=${categoryParam}&type=${cat.slug}`}
                  className="flex-shrink-0 w-36 md:w-auto group"
                >
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-secondary/50 mb-2">
                    {(() => {
                      const imageUrl = cat.image || subcategoryImages[cat.slug];
                      if (imageUrl) {
                        return (
                          <img 
                            src={imageUrl} 
                            alt={cat.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        );
                      }
                      // Beautiful fallback with gradient and icon
                      return (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-secondary/30 to-primary/20 group-hover:from-primary/20 group-hover:to-primary/30 transition-all duration-300">
                          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                            <ImageOff className="w-6 h-6 text-primary/40" />
                          </div>
                          <span className="text-xs text-muted-foreground/60">Coming Soon</span>
                        </div>
                      );
                    })()}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                      <h3 className="font-medium text-sm group-hover:text-primary-foreground transition-colors">
                        {cat.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="container-wide py-6 md:py-8">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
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
                    <SheetTitle className="text-left font-display text-lg">Filters</SheetTitle>
                  </SheetHeader>
                  <div className="flex-1 overflow-y-auto p-4 space-y-1">
                    <ProductFilters
                      filterState={filterState}
                      onToggleType={(t) => toggleFilter('selectedTypes', t)}
                      onToggleColor={(c) => toggleFilter('selectedColors', c)}
                      onToggleSize={(s) => toggleFilter('selectedSizes', s)}
                      onToggleOccasion={(o) => toggleFilter('selectedOccasions', o)}
                      onToggleSleeve={(s) => toggleFilter('selectedSleeves', s)}
                      onSetDiscount={(d) => setFilterState(prev => ({ ...prev, selectedDiscount: d }))}
                      onSetPriceRange={(r) => setFilterState(prev => ({ ...prev, priceRange: r }))}
                      maxPrice={maxPrice}
                      collapsibleState={collapsibleState}
                      onSetCollapsibleState={(k, v) => setCollapsibleState(prev => ({ ...prev, [k]: v }))}
                      productCounts={productCounts}
                      hideCategories={hideCategories}
                    />
                  </div>
                  <SheetFooter className="p-4 border-t border-border bg-background flex-row gap-3">
                    <Button variant="outline" className="flex-1" onClick={clearFilters}>Clear</Button>
                    <Button className="flex-1 btn-gold" onClick={() => setMobileFilterOpen(false)}>
                      Apply ({filteredProducts.length})
                    </Button>
                  </SheetFooter>
                </SheetContent>
              </Sheet>

              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{filteredProducts.length}</span> products
              </p>

              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground hover:text-foreground">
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
              {filterState.selectedTypes.map((type) => (
                <Button key={type} variant="secondary" size="sm" onClick={() => toggleFilter('selectedTypes', type)} className="h-7 text-xs">
                  {type}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {filterState.selectedColors.map((color) => {
                const colorOption = colorOptions.find(c => c.value === color);
                return (
                  <Button key={color} variant="secondary" size="sm" onClick={() => toggleFilter('selectedColors', color)} className="h-7 text-xs">
                    <span className="w-3 h-3 rounded-full mr-1.5 border border-border" style={{ backgroundColor: colorOption?.hex }} />
                    {colorOption?.name}
                    <X className="h-3 w-3 ml-1" />
                  </Button>
                );
              })}
              {filterState.selectedSizes.map((size) => (
                <Button key={size} variant="secondary" size="sm" onClick={() => toggleFilter('selectedSizes', size)} className="h-7 text-xs">
                  Size: {size}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {filterState.selectedOccasions.map((occasion) => (
                <Button key={occasion} variant="secondary" size="sm" onClick={() => toggleFilter('selectedOccasions', occasion)} className="h-7 text-xs">
                  {occasion}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {filterState.selectedSleeves.map((sleeve) => (
                <Button key={sleeve} variant="secondary" size="sm" onClick={() => toggleFilter('selectedSleeves', sleeve)} className="h-7 text-xs">
                  {sleeve}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              ))}
              {filterState.selectedDiscount !== null && (
                <Button variant="secondary" size="sm" onClick={() => setFilterState(prev => ({ ...prev, selectedDiscount: null }))} className="h-7 text-xs">
                  {filterState.selectedDiscount}%+ off
                  <X className="h-3 w-3 ml-1" />
                </Button>
              )}
              {(filterState.priceRange[0] > 0 || filterState.priceRange[1] < maxPrice) && (
                <Button variant="secondary" size="sm" onClick={() => setFilterState(prev => ({ ...prev, priceRange: [0, maxPrice] }))} className="h-7 text-xs">
                  {formatPriceLabelUtil(filterState.priceRange[0])} - {formatPriceLabelUtil(filterState.priceRange[1])}
                  <X className="h-3 w-3 ml-1" />
                </Button>
              )}
            </div>
          )}

          <div className="flex gap-8">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-1">
                <ProductFilters
                  filterState={filterState}
                  onToggleType={(t) => toggleFilter('selectedTypes', t)}
                  onToggleColor={(c) => toggleFilter('selectedColors', c)}
                  onToggleSize={(s) => toggleFilter('selectedSizes', s)}
                  onToggleOccasion={(o) => toggleFilter('selectedOccasions', o)}
                  onToggleSleeve={(s) => toggleFilter('selectedSleeves', s)}
                  onSetDiscount={(d) => setFilterState(prev => ({ ...prev, selectedDiscount: d }))}
                  onSetPriceRange={(r) => setFilterState(prev => ({ ...prev, priceRange: r }))}
                  maxPrice={maxPrice}
                  collapsibleState={collapsibleState}
                  onSetCollapsibleState={(k, v) => setCollapsibleState(prev => ({ ...prev, [k]: v }))}
                  productCounts={productCounts}
                  hideCategories={hideCategories}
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
                  <Button variant="outline" onClick={clearFilters}>Clear all filters</Button>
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
