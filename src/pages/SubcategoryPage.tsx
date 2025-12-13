import { useParams, Link } from 'react-router-dom';
import { useEffect, useState, useMemo } from 'react';
import { ChevronRight, SlidersHorizontal } from 'lucide-react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilters, FilterState, CollapsibleState, productTypes, colorOptions, sizeOptions } from '@/components/products/ProductFilters';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { fetchProducts, ShopifyProduct } from '@/lib/shopify';

// Subcategory config with display names and search queries using product_type
const subcategoryConfig: Record<string, Record<string, { name: string; query: string }>> = {
  topwear: {
    kurtas: { name: 'Kurtas', query: "product_type:'Kurta'" },
    'kurta-sets': { name: 'Kurta Sets', query: "product_type:'Kurta Set'" },
    kurtis: { name: 'Kurtis', query: "product_type:'Kurti Set'" },
    tops: { name: 'Tops', query: "product_type:'Top'" },
    jackets: { name: 'Jackets', query: "product_type:'Jacket'" },
  },
  bottomwear: {
    palazzo: { name: 'Palazzo', query: "product_type:'Palazzo'" },
    trousers: { name: 'Trousers', query: "product_type:'Trouser'" },
    churidars: { name: 'Churidars & Salwars', query: "product_type:'Salwar' OR product_type:'Churidar'" },
    skirts: { name: 'Skirts', query: "product_type:'Skirt'" },
    sharara: { name: 'Sharara', query: "product_type:'Sharara Set'" },
  },
  drapewear: {
    dupatta: { name: 'Dupatta', query: "product_type:'Dupatta'" },
    shawl: { name: 'Shawls', query: "product_type:'Shawl' OR product_type:'Stole'" },
    sarees: { name: 'Sarees', query: "product_type:'Saree'" },
  },
  footwear: {
    heels: { name: 'Heels', query: "product_type:'Heels'" },
    flats: { name: 'Flats', query: "product_type:'Flats'" },
    wedges: { name: 'Wedges', query: "product_type:'Wedges'" },
    juttis: { name: 'Juttis', query: "product_type:'Juttis'" },
  },
  wedding: {
    lehengas: { name: 'Lehengas', query: "product_type:'Lehenga'" },
    anarkalis: { name: 'Anarkalis', query: "product_type:'Anarkali Suit'" },
    gowns: { name: 'Gowns', query: "product_type:'Gown'" },
    sarees: { name: 'Sarees', query: "product_type:'Saree'" },
    sharara: { name: 'Sharara Sets', query: "product_type:'Sharara Set'" },
  },
  festive: {
    diwali: { name: 'Diwali', query: "tag:diwali" },
    eid: { name: 'Eid', query: "tag:eid" },
    holi: { name: 'Holi', query: "tag:holi" },
    navratri: { name: 'Navratri', query: "tag:navratri" },
  },
};

const SubcategoryPage = () => {
  const { category, subcategory } = useParams<{ category: string; subcategory: string }>();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ShopifyProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  
  // Filter state
  const [filterState, setFilterState] = useState<FilterState>({
    selectedTypes: [],
    selectedColors: [],
    selectedSizes: [],
    selectedOccasions: [],
    selectedSleeves: [],
    selectedDiscount: null,
    priceRange: [0, 50000],
  });

  const [collapsibleState, setCollapsibleState] = useState<CollapsibleState>({
    typesOpen: true,
    colorsOpen: true,
    sizesOpen: true,
    occasionsOpen: false,
    sleevesOpen: false,
    discountOpen: false,
    priceOpen: true,
  });

  const config = category && subcategory ? subcategoryConfig[category]?.[subcategory] : null;
  const displayName = config?.name || subcategory || '';
  const categoryDisplayName = category ? category.charAt(0).toUpperCase() + category.slice(1) : '';

  const maxPrice = useMemo(() => {
    if (products.length === 0) return 50000;
    return Math.max(...products.map(p => parseFloat(p.node.priceRange.minVariantPrice.amount)));
  }, [products]);

  const productCounts = useMemo(() => {
    const typeCounts: Record<string, number> = {};
    const colorCounts: Record<string, number> = {};
    const sizeCounts: Record<string, number> = {};

    products.forEach(product => {
      // Count by actual Shopify productType
      const shopifyType = product.node.productType || "";
      if (shopifyType) {
        typeCounts[shopifyType] = (typeCounts[shopifyType] || 0) + 1;
      }
      
      // Also match types in title as fallback
      const title = product.node.title.toLowerCase();
      productTypes.forEach(type => {
        if (title.includes(type.toLowerCase()) && !typeCounts[type]) {
          typeCounts[type] = (typeCounts[type] || 0) + 1;
        }
      });

      colorOptions.forEach(color => {
        if (title.includes(color.name.toLowerCase())) {
          colorCounts[color.value] = (colorCounts[color.value] || 0) + 1;
        }
      });

      sizeOptions.forEach(size => {
        const variants = product.node.variants?.edges || [];
        if (variants.some(v => v.node.title.toUpperCase().includes(size))) {
          sizeCounts[size] = (sizeCounts[size] || 0) + 1;
        }
      });
    });

    return { typeCounts, colorCounts, sizeCounts };
  }, [products]);

  useEffect(() => {
    const loadProducts = async () => {
      if (!config) return;
      
      setIsLoading(true);
      try {
        const allProducts = await fetchProducts(50, config.query);
        setProducts(allProducts);
        setFilteredProducts(allProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [config]);

  useEffect(() => {
    let result = [...products];
    
    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => 
          parseFloat(a.node.priceRange.minVariantPrice.amount) - 
          parseFloat(b.node.priceRange.minVariantPrice.amount)
        );
        break;
      case 'price-high':
        result.sort((a, b) => 
          parseFloat(b.node.priceRange.minVariantPrice.amount) - 
          parseFloat(a.node.priceRange.minVariantPrice.amount)
        );
        break;
      case 'name':
        result.sort((a, b) => a.node.title.localeCompare(b.node.title));
        break;
    }

    setFilteredProducts(result);
  }, [products, sortBy, filterState]);

  // Filter handlers
  const handleToggleType = (type: string) => {
    setFilterState(prev => ({
      ...prev,
      selectedTypes: prev.selectedTypes.includes(type)
        ? prev.selectedTypes.filter(t => t !== type)
        : [...prev.selectedTypes, type]
    }));
  };

  const handleToggleColor = (color: string) => {
    setFilterState(prev => ({
      ...prev,
      selectedColors: prev.selectedColors.includes(color)
        ? prev.selectedColors.filter(c => c !== color)
        : [...prev.selectedColors, color]
    }));
  };

  const handleToggleSize = (size: string) => {
    setFilterState(prev => ({
      ...prev,
      selectedSizes: prev.selectedSizes.includes(size)
        ? prev.selectedSizes.filter(s => s !== size)
        : [...prev.selectedSizes, size]
    }));
  };

  const handleToggleOccasion = (occasion: string) => {
    setFilterState(prev => ({
      ...prev,
      selectedOccasions: prev.selectedOccasions.includes(occasion)
        ? prev.selectedOccasions.filter(o => o !== occasion)
        : [...prev.selectedOccasions, occasion]
    }));
  };

  const handleToggleSleeve = (sleeve: string) => {
    setFilterState(prev => ({
      ...prev,
      selectedSleeves: prev.selectedSleeves.includes(sleeve)
        ? prev.selectedSleeves.filter(s => s !== sleeve)
        : [...prev.selectedSleeves, sleeve]
    }));
  };

  const handleSetDiscount = (value: number | null) => {
    setFilterState(prev => ({ ...prev, selectedDiscount: value }));
  };

  const handleSetPriceRange = (value: [number, number]) => {
    setFilterState(prev => ({ ...prev, priceRange: value }));
  };

  const handleSetCollapsibleState = (key: keyof CollapsibleState, value: boolean) => {
    setCollapsibleState(prev => ({ ...prev, [key]: value }));
  };

  if (!config) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <AnnouncementBar />
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif mb-4">Category Not Found</h1>
            <Link to="/" className="text-primary hover:underline">Return to Home</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const filterProps = {
    filterState,
    onToggleType: handleToggleType,
    onToggleColor: handleToggleColor,
    onToggleSize: handleToggleSize,
    onToggleOccasion: handleToggleOccasion,
    onToggleSleeve: handleToggleSleeve,
    onSetDiscount: handleSetDiscount,
    onSetPriceRange: handleSetPriceRange,
    maxPrice,
    collapsibleState,
    onSetCollapsibleState: handleSetCollapsibleState,
    productCounts,
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AnnouncementBar />
      <Header />
      
      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to={`/${category}`} className="hover:text-foreground transition-colors">
              {categoryDisplayName}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{displayName}</span>
          </nav>
        </div>

        {/* Hero Banner */}
        <section className="relative h-48 md:h-64 overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4">
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
                {displayName}
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Discover our curated collection of {displayName.toLowerCase()}
              </p>
            </div>
          </div>
        </section>

        {/* Toolbar */}
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <ProductFilters {...filterProps} />
                  </div>
                </SheetContent>
              </Sheet>
              
              <span className="text-sm text-muted-foreground">
                {filteredProducts.length} products
              </span>
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="name">Name</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-8">
            {/* Desktop Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <ProductFilters {...filterProps} />
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="space-y-4">
                      <Skeleton className="aspect-[3/4] rounded-lg" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="text-center py-16">
                  <h3 className="text-xl font-serif mb-2">No products found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your filters or check back later.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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

export default SubcategoryPage;
