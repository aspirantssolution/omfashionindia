import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Package, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  Plus,
  ArrowUpRight,
  Clock,
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Tag,
  Image
} from 'lucide-react';
import { fetchProducts, ShopifyProduct } from '@/lib/shopify';
import { supabase } from '@/integrations/supabase/client';

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
}

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'warning' | 'complete';
  icon: React.ElementType;
  link?: string;
}

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0,
  });
  const [recentProducts, setRecentProducts] = useState<ShopifyProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch products from Shopify
        const products = await fetchProducts(50);
        setRecentProducts(products.slice(0, 5));
        
        // Analyze products for checklist
        const productsWithTags = products.filter(p => p.node.tags && p.node.tags.length > 0);
        const productsWithImages = products.filter(p => p.node.images?.edges?.length > 0);
        
        // Build production checklist
        const productionChecklist: ChecklistItem[] = [
          {
            id: 'payments',
            title: 'Shopify Payments Setup',
            description: 'Configure payment methods in Shopify admin to accept orders',
            status: 'warning', // Can't verify programmatically
            icon: CreditCard,
            link: 'https://admin.shopify.com',
          },
          {
            id: 'tags',
            title: 'Product Tags',
            description: `${productsWithTags.length}/${products.length} products have tags for filtering`,
            status: productsWithTags.length === products.length ? 'complete' : 
                   productsWithTags.length > products.length / 2 ? 'warning' : 'pending',
            icon: Tag,
          },
          {
            id: 'images',
            title: 'Product Images',
            description: `${productsWithImages.length}/${products.length} products have images`,
            status: productsWithImages.length === products.length ? 'complete' : 'warning',
            icon: Image,
          },
        ];
        
        setChecklist(productionChecklist);
        
        // Fetch orders from database
        const { data: orders, error } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (!error && orders) {
          const totalRevenue = orders.reduce((sum, order) => sum + (Number(order.total_amount) || 0), 0);
          const pendingOrders = orders.filter(o => o.status === 'pending').length;
          
          setStats({
            totalProducts: products.length,
            totalOrders: orders.length,
            pendingOrders,
            totalRevenue,
          });
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      change: '+12%',
      color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: ShoppingCart,
      change: '+8%',
      color: 'text-green-600 bg-green-100 dark:bg-green-900/30',
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders,
      icon: Clock,
      change: '-2%',
      color: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30',
    },
    {
      title: 'Total Revenue',
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      change: '+15%',
      color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30',
    },
  ];

  const getStatusIcon = (status: ChecklistItem['status']) => {
    switch (status) {
      case 'complete':
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      case 'pending':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
    }
  };

  const getStatusBadge = (status: ChecklistItem['status']) => {
    switch (status) {
      case 'complete':
        return <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30">Complete</Badge>;
      case 'warning':
        return <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30">Review</Badge>;
      case 'pending':
        return <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30">Action Required</Badge>;
    }
  };

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-medium">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening.</p>
        </div>
        <div className="flex gap-3">
          <Button asChild>
            <Link to="/admin/products/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {statCards.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  {isLoading ? (
                    <Skeleton className="h-8 w-20" />
                  ) : (
                    <p className="text-2xl font-bold">{stat.value}</p>
                  )}
                </div>
                <div className={`p-3 rounded-xl ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-green-600 font-medium">{stat.change}</span>
                <span className="text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Production Checklist + Quick Actions */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Production Checklist */}
        <Card className="border-orange-200 dark:border-orange-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              <CardTitle className="font-display">Production Checklist</CardTitle>
            </div>
            <CardDescription>Complete these items before going live</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-lg" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-3/4 mb-2" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              checklist.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-start gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className={`p-2 rounded-lg ${
                    item.status === 'complete' ? 'bg-green-100 dark:bg-green-900/30' :
                    item.status === 'warning' ? 'bg-orange-100 dark:bg-orange-900/30' :
                    'bg-red-100 dark:bg-red-900/30'
                  }`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium truncate">{item.title}</p>
                      {getStatusBadge(item.status)}
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  {getStatusIcon(item.status)}
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display">Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/admin/products/new">
                <Plus className="h-4 w-4 mr-3" />
                Add New Product
                <ArrowUpRight className="h-4 w-4 ml-auto" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/admin/orders">
                <ShoppingCart className="h-4 w-4 mr-3" />
                View All Orders
                <ArrowUpRight className="h-4 w-4 ml-auto" />
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/admin/products">
                <Package className="h-4 w-4 mr-3" />
                Manage Products
                <ArrowUpRight className="h-4 w-4 ml-auto" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Products */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-display">Recent Products</CardTitle>
            <CardDescription>Latest items in your store</CardDescription>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/admin/products">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : recentProducts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No products yet</p>
              <Button size="sm" className="mt-4" asChild>
                <Link to="/admin/products/new">Add your first product</Link>
              </Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {recentProducts.map((product) => (
                <div key={product.node.id} className="flex flex-col gap-2 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="aspect-square rounded-lg bg-accent overflow-hidden">
                    {product.node.images?.edges?.[0]?.node && (
                      <img 
                        src={product.node.images.edges[0].node.url} 
                        alt={product.node.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate">{product.node.title}</p>
                    <p className="text-sm text-muted-foreground">
                      ₹{parseFloat(product.node.priceRange.minVariantPrice.amount).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
