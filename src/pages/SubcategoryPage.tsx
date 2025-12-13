import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilters } from '@/components/products/ProductFilters';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { SlidersHorizontal } from 'lucide-react';
import { fetchProducts, ShopifyProduct } from '@/lib/shopify';

// Subcategory config with display names and search queries
const subcategoryConfig: Record<string, Record<string, { name: string; query: string }>> = {
  topwear: {
    kurtas: { name: 'Kurtas', query: 'kurta' },
    'kurta-sets': { name: 'Kurta Sets', query: 'kurta set' },
    kurtis: { name: 'Kurtis', query: 'kurti' },
    tops: { name: 'Tops', query: 'top' },
    jackets: { name: 'Jackets', query: 'jacket' },
  },
  bottomwear: {
    palazzo: { name: 'Palazzo', query: 'palazzo' },
    trousers: { name: 'Trousers', query: 'trouser' },
    churidars: { name: 'Churidars & Salwars', query: 'churidar OR salwar' },
    skirts: { name: 'Skirts', query: 'skirt' },
    sharara: { name: 'Sharara', query: 'sharara' },
  },
  drapewear: {
    dupatta: { name: 'Dupatta', query: 'dupatta' },
    shawl: { name: 'Shawls', query: 'shawl' },
    sarees: { name: 'Sarees', query: 'saree' },
  },
  footwear: {
    heels: { name: 'Heels', query: 'heel' },
    flats: { name: 'Flats', query: 'flat' },
    wedges: { name: 'Wedges', query: 'wedge' },
    juttis: { name: 'Juttis', query: 'jutti' },
  },
};

const SubcategoryPage = () => {
  const { category, subcategory } = useParams<{ category: string; subcategory: string }>();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ShopifyProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  const [filterState, setFilterState] = useState<Record<string, string[]>>({});

  const config = category && subcategory ? subcategoryConfig[category]?.[subcategory] : null;
  const displayName = config?.name || subcategory || '';
  const categoryDisplayName = category ? category.charAt(0).toUpperCase() + category.slice(1) : '';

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

  const toggleFilter = (category: string, value: string) => {
    setFilterState(prev => {
      const current = prev[category] || [];
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const clearFilters = () => setFilterState({});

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
                    <ProductFilters
                      filterState={filterState}
                      toggleFilter={toggleFilter}
                      clearFilters={clearFilters}
                    />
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
              <ProductFilters
                filterState={filterState}
                toggleFilter={toggleFilter}
                clearFilters={clearFilters}
              />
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
                  <Button onClick={clearFilters} variant="outline">
                    Clear Filters
                  </Button>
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
