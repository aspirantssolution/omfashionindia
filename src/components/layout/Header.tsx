import { Link, useNavigate } from "react-router-dom";
import { User, Menu, Package, LogOut, Shield, ChevronRight, Shirt } from "lucide-react";
import { useState, useEffect } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchDialog } from "@/components/search/SearchDialog";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";
import omLogo from "@/assets/logo/om-logo.png";

// Category data with proper subcategory routes
const topwearItems = [
  { name: "Kurtas", href: "/topwear/kurtas", query: "kurta" },
  { name: "Kurta Sets", href: "/topwear/kurta-sets", query: "kurta set" },
  { name: "Kurtis", href: "/topwear/kurtis", query: "kurti" },
  { name: "Tops", href: "/topwear/tops", query: "top" },
  { name: "Jackets & Capes", href: "/topwear/jackets", query: "jacket" },
];

const bottomwearItems = [
  { name: "Palazzo & Culottes", href: "/bottomwear/palazzo", query: "palazzo" },
  { name: "Trousers & Pants", href: "/bottomwear/trousers", query: "trouser pant" },
  { name: "Churidars & Salwars", href: "/bottomwear/churidars", query: "churidar salwar" },
  { name: "Skirts", href: "/bottomwear/skirts", query: "skirt" },
  { name: "Sharara", href: "/bottomwear/sharara", query: "sharara" },
];

const drapewearItems = [
  { name: "Sarees", href: "/drapewear/sarees", query: "saree" },
  { name: "Draped Saree with Jacket", href: "/drapewear/draped-saree-jacket", query: "draped saree jacket" },
  { name: "Indo-Western Saree", href: "/drapewear/indo-western-saree", query: "indo western saree" },
  { name: "Dupatta", href: "/drapewear/dupatta", query: "dupatta" },
  { name: "Shawl & Stole", href: "/drapewear/shawl", query: "shawl stole" },
];

const ethnicWearItems = [
  { name: "Anarkali Gown", href: "/ethnic/anarkali-gown", query: "anarkali gown" },
  { name: "Gown", href: "/ethnic/gown", query: "gown" },
  { name: "Pakistani Suit", href: "/ethnic/pakistani-suit", query: "pakistani suit" },
  { name: "Sharara", href: "/ethnic/sharara", query: "sharara" },
  { name: "Suit", href: "/ethnic/suit", query: "suit" },
  { name: "Lehenga", href: "/ethnic/lehenga", query: "lehenga" },
  { name: "Bridal Lehenga", href: "/ethnic/bridal-lehenga", query: "bridal lehenga" },
  { name: "Co-ord Set", href: "/ethnic/coord-set", query: "co-ord set" },
];

const footwearItems = [
  { name: "Heels", href: "/footwear/heels", query: "heels" },
  { name: "Flats", href: "/footwear/flats", query: "flats" },
  { name: "Wedges", href: "/footwear/wedges", query: "wedges" },
  { name: "Juttis", href: "/footwear/juttis", query: "jutti" },
];

const mobileNavLinks = [
  { name: "Fresh Arrivals", href: "/" },
  { name: "Collections", href: "/collections" },
  { name: "Wedding", href: "/wedding" },
  { name: "Topwear", href: "/topwear" },
  { name: "Bottomwear", href: "/bottomwear" },
  { name: "Drapewear", href: "/drapewear" },
  { name: "Footwear", href: "/footwear" },
  { name: "Elleven", href: "/elleven" },
  { name: "Sale", href: "/sale" },
  { name: "Manage Order", href: "/orders" },
];

// Hook to fetch mega menu products
const useMegaMenuProducts = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts(50);
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching mega menu products:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const getProductImage = (searchTerms: string, categoryType?: string): string | null => {
    if (products.length === 0) return null;
    
    const terms = searchTerms.toLowerCase().split(' ');
    
    // First try exact match in title
    let matchedProduct = products.find(p => {
      const title = p.node.title.toLowerCase();
      return terms.some(term => title.includes(term));
    });
    
    // If no match, try description and tags
    if (!matchedProduct) {
      matchedProduct = products.find(p => {
        const description = p.node.description?.toLowerCase() || "";
        const tags = p.node.tags?.map(t => t.toLowerCase()) || [];
        return terms.some(term => 
          description.includes(term) || 
          tags.some(tag => tag.includes(term))
        );
      });
    }
    
    // DO NOT fall back to random products - only show matching images
    // This prevents showing kurtas in footwear menu
    return matchedProduct?.node.images?.edges?.[0]?.node?.url || null;
  };

  return { products, loading, getProductImage };
};

// Enhanced Mega Menu Component - Aurelia Style
const MegaMenuDropdown = ({ 
  label, 
  items, 
  href,
  getProductImage,
  loading,
}: { 
  label: string; 
  items: { name: string; href: string; query: string }[]; 
  href: string;
  getProductImage: (query: string) => string | null;
  loading: boolean;
}) => {
  // Dynamic grid columns based on item count for consistent sizing
  const getGridCols = (count: number) => {
    if (count <= 3) return "grid-cols-3";
    if (count <= 4) return "grid-cols-4";
    return "grid-cols-5";
  };

  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="h-auto px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary bg-transparent hover:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-primary">
        {label}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="w-full bg-background border-t border-border">
          <div className="container-wide py-8 mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-serif font-semibold text-foreground">{label}</h3>
              <Link 
                to={href} 
                className="group inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                View All 
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            
            {/* Category Cards Grid - Dynamic columns based on item count */}
            <div className={`grid ${getGridCols(items.length)} gap-6 max-w-5xl mx-auto`}>
              {items.map((item) => {
                const imageUrl = getProductImage(item.query);
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="group relative"
                  >
                    {/* Tall Card with Image */}
                    <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary/30 min-h-[280px]">
                      {loading ? (
                        <Skeleton className="w-full h-full" />
                      ) : imageUrl ? (
                        <img 
                          src={imageUrl} 
                          alt={item.name}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 via-secondary/30 to-accent/10">
                          <Shirt className="w-12 h-12 text-primary/20 mb-2" />
                          <span className="text-xs text-muted-foreground/50">Coming Soon</span>
                        </div>
                      )}
                      
                      {/* Category Label Overlay */}
                      <div className="absolute bottom-3 right-3">
                        <span className="inline-block px-3 py-1.5 text-xs font-semibold uppercase tracking-wide bg-white/95 text-foreground rounded shadow-sm backdrop-blur-sm">
                          {item.name}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
};

// User Menu Component
const UserMenu = () => {
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (!user) {
    return (
      <Button 
        variant="ghost" 
        size="icon" 
        className="h-9 w-9"
        onClick={() => navigate('/auth')}
      >
        <User className="h-5 w-5" />
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9 relative">
          <User className="h-5 w-5" />
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-background" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-3 py-2">
          <p className="text-sm font-medium truncate">{user.email}</p>
          <p className="text-xs text-muted-foreground">
            {isAdmin ? 'Administrator' : 'Customer'}
          </p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/orders" className="cursor-pointer">
            <Package className="h-4 w-4 mr-2" />
            My Orders
          </Link>
        </DropdownMenuItem>
        {isAdmin && (
          <DropdownMenuItem asChild>
            <Link to="/admin" className="cursor-pointer">
              <Shield className="h-4 w-4 mr-2" />
              Admin Panel
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          onClick={handleSignOut}
          className="cursor-pointer text-destructive focus:text-destructive"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { loading, getProductImage } = useMegaMenuProducts();
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="container-wide">
        <div className="flex items-center justify-between h-14 lg:h-16">
          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] p-0">
              <div className="p-4 border-b border-border">
                <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                  <img 
                    src={omLogo} 
                    alt="Om Fashion" 
                    className="h-12 w-auto object-contain"
                  />
                </Link>
              </div>
              
              {/* Mobile Auth Section */}
              <div className="p-4 border-b border-border bg-accent/30">
                {user ? (
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium truncate">{user.email}</p>
                      <p className="text-xs text-muted-foreground">
                        {isAdmin ? 'Administrator' : 'Customer'}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {isAdmin && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="flex-1"
                          onClick={() => {
                            navigate('/admin');
                            setMobileMenuOpen(false);
                          }}
                        >
                          <Shield className="h-4 w-4 mr-1" />
                          Admin
                        </Button>
                      )}
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={async () => {
                          await signOut();
                          setMobileMenuOpen(false);
                        }}
                      >
                        <LogOut className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button 
                    className="w-full"
                    onClick={() => {
                      navigate('/auth');
                      setMobileMenuOpen(false);
                    }}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Sign In
                  </Button>
                )}
              </div>
              
              <nav className="flex flex-col p-4">
                {mobileNavLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-sm font-medium text-foreground hover:text-primary hover:bg-secondary/50 transition-colors py-3 px-3 rounded-md"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo - Centered on Desktop */}
          <Link to="/" className="flex items-center lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <img 
              src={omLogo} 
              alt="Om Fashion" 
              className="h-12 md:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation with Mega Menu */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="gap-0.5">
              <NavigationMenuItem>
                <Link
                  to="/"
                  className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
                >
                  Fresh Arrivals
                </Link>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <Link
                  to="/collections"
                  className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
                >
                  Collections
                </Link>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <Link
                  to="/wedding"
                  className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
                >
                  Wedding
                </Link>
              </NavigationMenuItem>
              
              <MegaMenuDropdown 
                label="Topwear" 
                items={topwearItems} 
                href="/topwear" 
                getProductImage={getProductImage}
                loading={loading}
              />
              <MegaMenuDropdown 
                label="Bottomwear" 
                items={bottomwearItems} 
                href="/bottomwear" 
                getProductImage={getProductImage}
                loading={loading}
              />
              <MegaMenuDropdown 
                label="Drapewear" 
                items={drapewearItems} 
                href="/drapewear" 
                getProductImage={getProductImage}
                loading={loading}
              />
              <MegaMenuDropdown 
                label="Footwear" 
                items={footwearItems} 
                href="/footwear" 
                getProductImage={getProductImage}
                loading={loading}
              />
              <MegaMenuDropdown 
                label="Ethnic Wear" 
                items={ethnicWearItems} 
                href="/collections" 
                getProductImage={getProductImage}
                loading={loading}
              />
              
              <NavigationMenuItem>
                <Link
                  to="/elleven"
                  className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
                >
                  Elleven
                </Link>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <Link
                  to="/sale"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
                >
                  Sale
                  <span className="rounded bg-destructive px-1.5 py-0.5 text-[9px] font-bold text-destructive-foreground animate-pulse">
                    HOT
                  </span>
                </Link>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <Link
                  to="/orders"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
                >
                  <Package className="h-3.5 w-3.5" />
                  Orders
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <SearchDialog />
            <UserMenu />
            <CartDrawer />
          </div>
        </div>
      </div>
    </header>
  );
};
