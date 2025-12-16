import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Search, 
  AlertTriangle,
  Package,
  TrendingDown,
  Archive,
  Filter
} from 'lucide-react';
import { fetchProducts, ShopifyProduct } from '@/lib/shopify';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface InventoryItem {
  product: ShopifyProduct;
  totalStock: number;
  variants: {
    id: string;
    title: string;
    available: boolean;
    sku?: string;
  }[];
}

const Inventory = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all');

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const data = await fetchProducts(100);
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Failed to load inventory');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Process products into inventory items
  const inventoryItems: InventoryItem[] = products.map(product => {
    const variants = product.node.variants?.edges?.map(v => ({
      id: v.node.id,
      title: v.node.title,
      available: v.node.availableForSale,
      sku: v.node.selectedOptions?.find(o => o.name.toLowerCase() === 'sku')?.value,
    })) || [];
    
    const availableVariants = variants.filter(v => v.available).length;
    
    return {
      product,
      totalStock: availableVariants,
      variants,
    };
  });

  // Filter products
  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.product.node.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (stockFilter === 'out') {
      return matchesSearch && item.totalStock === 0;
    }
    if (stockFilter === 'low') {
      return matchesSearch && item.totalStock > 0 && item.totalStock <= 2;
    }
    return matchesSearch;
  });

  // Stats
  const totalProducts = products.length;
  const outOfStock = inventoryItems.filter(i => i.totalStock === 0).length;
  const lowStock = inventoryItems.filter(i => i.totalStock > 0 && i.totalStock <= 2).length;

  const getStockBadge = (stock: number, totalVariants: number) => {
    if (stock === 0) {
      return <Badge variant="destructive" className="gap-1"><AlertTriangle className="h-3 w-3" /> Out of Stock</Badge>;
    }
    if (stock <= 2) {
      return <Badge variant="outline" className="text-amber-600 border-amber-300 bg-amber-50 gap-1"><TrendingDown className="h-3 w-3" /> Low Stock ({stock}/{totalVariants})</Badge>;
    }
    return <Badge variant="secondary" className="bg-green-100 text-green-700">{stock}/{totalVariants} In Stock</Badge>;
  };

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-serif font-bold">Inventory</h1>
        <p className="text-muted-foreground">Track stock levels and manage inventory alerts</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <Package className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Products</p>
              <p className="text-2xl font-bold">{totalProducts}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-amber-200 bg-amber-50/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-amber-100">
              <TrendingDown className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Low Stock</p>
              <p className="text-2xl font-bold text-amber-600">{lowStock}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-destructive/10">
              <AlertTriangle className="h-6 w-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Out of Stock</p>
              <p className="text-2xl font-bold text-destructive">{outOfStock}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Toolbar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={stockFilter === 'all' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setStockFilter('all')}
              >
                All
              </Button>
              <Button
                variant={stockFilter === 'low' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setStockFilter('low')}
                className="gap-1"
              >
                <TrendingDown className="h-4 w-4" />
                Low Stock
              </Button>
              <Button
                variant={stockFilter === 'out' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setStockFilter('out')}
                className="gap-1"
              >
                <AlertTriangle className="h-4 w-4" />
                Out of Stock
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      {isLoading ? (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Image</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Variants</TableHead>
                  <TableHead>Stock Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...Array(5)].map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-12 w-12 rounded" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-48" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-24" /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : filteredItems.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <Archive className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground">
              {searchQuery ? 'Try a different search term' : 'No products match the selected filter'}
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Image</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Size Variants</TableHead>
                  <TableHead>Stock Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => (
                  <TableRow key={item.product.node.id}>
                    <TableCell>
                      <div className="h-12 w-12 rounded bg-accent overflow-hidden">
                        {item.product.node.images?.edges?.[0]?.node && (
                          <img 
                            src={item.product.node.images.edges[0].node.url} 
                            alt={item.product.node.title}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{item.product.node.title}</p>
                        <p className="text-sm text-muted-foreground">
                          ₹{parseFloat(item.product.node.priceRange.minVariantPrice.amount).toLocaleString()}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {item.variants.map((variant) => (
                          <Badge 
                            key={variant.id} 
                            variant="outline"
                            className={cn(
                              "text-xs",
                              variant.available 
                                ? "bg-green-50 text-green-700 border-green-200" 
                                : "bg-red-50 text-red-600 border-red-200 line-through"
                            )}
                          >
                            {variant.title}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStockBadge(item.totalStock, item.variants.length)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Alert for low/out of stock */}
      {(lowStock > 0 || outOfStock > 0) && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-800">Stock Alert</h4>
                <p className="text-sm text-amber-700">
                  You have {outOfStock} products out of stock and {lowStock} products with low stock. 
                  Consider restocking to avoid missing sales.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Inventory;