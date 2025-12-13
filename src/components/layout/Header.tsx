import { Link } from "react-router-dom";
import { User, Menu, Package } from "lucide-react";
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
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Skeleton } from "@/components/ui/skeleton";
import omLogo from "@/assets/logo/om-logo.jpg";

// Category data with search queries
const topwearItems = [
  { name: "Kurtas", href: "/collections?category=topwear&type=kurtas", query: "kurta" },
  { name: "Kurta Sets", href: "/collections?category=topwear&type=kurta-sets", query: "kurta set" },
  { name: "Kurtis", href: "/collections?category=topwear&type=kurtis", query: "kurti" },
  { name: "Tops", href: "/collections?category=topwear&type=tops", query: "top" },
  { name: "Jackets & Capes", href: "/collections?category=topwear&type=jackets", query: "jacket" },
];

const bottomwearItems = [
  { name: "Palazzo & Culottes", href: "/collections?category=bottomwear&type=palazzo", query: "palazzo" },
  { name: "Trousers & Pants", href: "/collections?category=bottomwear&type=trousers", query: "trouser pant" },
  { name: "Churidars & Salwars", href: "/collections?category=bottomwear&type=churidars", query: "churidar salwar" },
  { name: "Skirts", href: "/collections?category=bottomwear&type=skirts", query: "skirt" },
  { name: "Sharara", href: "/collections?category=bottomwear&type=sharara", query: "sharara" },
];

const drapewearItems = [
  { name: "Dupatta", href: "/collections?category=drapewear&type=dupatta", query: "dupatta" },
  { name: "Shawl & Stole", href: "/collections?category=drapewear&type=shawl", query: "shawl stole" },
  { name: "Sarees", href: "/collections?category=drapewear&type=sarees", query: "saree" },
];

const footwearItems = [
  { name: "Heels", href: "/collections?category=footwear&type=heels", query: "heels" },
  { name: "Flats", href: "/collections?category=footwear&type=flats", query: "flats" },
  { name: "Wedges", href: "/collections?category=footwear&type=wedges", query: "wedges" },
  { name: "Juttis", href: "/collections?category=footwear&type=juttis", query: "jutti" },
];

const mobileNavLinks = [
  { name: "Fresh Arrivals", href: "/" },
  { name: "Online Exclusive", href: "/collections?filter=exclusive" },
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
        const fetchedProducts = await fetchProducts(20);
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching mega menu products:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const getProductImage = (searchTerms: string): string | null => {
    const terms = searchTerms.toLowerCase().split(' ');
    const matchedProduct = products.find(p => {
      const title = p.node.title.toLowerCase();
      const description = p.node.description?.toLowerCase() || "";
      const tags = p.node.tags?.join(' ').toLowerCase() || "";
      return terms.some(term => 
        title.includes(term) || 
        description.includes(term) || 
        tags.includes(term)
      );
    });
    return matchedProduct?.node.images?.edges?.[0]?.node?.url || null;
  };

  return { products, loading, getProductImage };
};

// Mega Menu Component with real images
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
}) => (
  <NavigationMenuItem>
    <NavigationMenuTrigger className="h-auto px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary bg-transparent hover:bg-transparent data-[state=open]:bg-transparent">
      {label}
    </NavigationMenuTrigger>
    <NavigationMenuContent>
      <div className="w-[520px] p-6 bg-background border border-border shadow-lg">
        <div className="mb-4">
          <Link 
            to={href} 
            className="text-sm font-semibold text-primary hover:underline uppercase tracking-wide"
          >
            View All {label} →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {items.map((item) => {
            const imageUrl = getProductImage(item.query);
            return (
              <Link
                key={item.name}
                to={item.href}
                className="group flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0 bg-secondary/30">
                  {loading ? (
                    <Skeleton className="w-full h-full" />
                  ) : imageUrl ? (
                    <img 
                      src={imageUrl} 
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary">
                      <span className="text-xl font-display text-primary/60">{item.name.charAt(0)}</span>
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-medium group-hover:text-primary transition-colors">
                    {item.name}
                  </h4>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </NavigationMenuContent>
  </NavigationMenuItem>
);

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { loading, getProductImage } = useMegaMenuProducts();

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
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

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src={omLogo} 
              alt="Om Fashion" 
              className="h-10 md:h-12 w-auto object-contain"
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
                  to="/collections?filter=exclusive"
                  className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
                >
                  Online Exclusive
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
                  Manage Order
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <SearchDialog />
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <User className="h-5 w-5" />
            </Button>
            <CartDrawer />
          </div>
        </div>
      </div>
    </header>
  );
};
