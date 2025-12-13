import { Link } from "react-router-dom";
import { User, Menu, Package, ChevronDown } from "lucide-react";
import { useState } from "react";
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
import omLogo from "@/assets/logo/om-logo.jpg";

// Category data with images
const topwearItems = [
  { name: "Kurtas", href: "/collections?category=topwear&type=kurtas" },
  { name: "Kurta Sets", href: "/collections?category=topwear&type=kurta-sets" },
  { name: "Kurtis", href: "/collections?category=topwear&type=kurtis" },
  { name: "Tops", href: "/collections?category=topwear&type=tops" },
  { name: "Jackets & Capes", href: "/collections?category=topwear&type=jackets" },
];

const bottomwearItems = [
  { name: "Palazzo & Culottes", href: "/collections?category=bottomwear&type=palazzo" },
  { name: "Trousers & Pants", href: "/collections?category=bottomwear&type=trousers" },
  { name: "Churidars & Salwars", href: "/collections?category=bottomwear&type=churidars" },
  { name: "Skirts", href: "/collections?category=bottomwear&type=skirts" },
  { name: "Sharara", href: "/collections?category=bottomwear&type=sharara" },
];

const drapewearItems = [
  { name: "Dupatta", href: "/collections?category=drapewear&type=dupatta" },
  { name: "Shawl & Stole", href: "/collections?category=drapewear&type=shawl" },
  { name: "Sarees", href: "/collections?category=drapewear&type=sarees" },
];

const footwearItems = [
  { name: "Heels", href: "/collections?category=footwear&type=heels" },
  { name: "Flats", href: "/collections?category=footwear&type=flats" },
  { name: "Wedges", href: "/collections?category=footwear&type=wedges" },
  { name: "Juttis", href: "/collections?category=footwear&type=juttis" },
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

// Mega Menu Component
const MegaMenuDropdown = ({ 
  label, 
  items, 
  href 
}: { 
  label: string; 
  items: { name: string; href: string }[]; 
  href: string;
}) => (
  <NavigationMenuItem>
    <NavigationMenuTrigger className="h-auto px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary bg-transparent hover:bg-transparent data-[state=open]:bg-transparent">
      {label}
    </NavigationMenuTrigger>
    <NavigationMenuContent>
      <div className="w-[500px] p-6 bg-background border border-border shadow-lg">
        <div className="mb-4">
          <Link 
            to={href} 
            className="text-sm font-semibold text-primary hover:underline uppercase tracking-wide"
          >
            View All {label} →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {items.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="group flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
            >
              <div className="w-16 h-16 rounded-md bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center flex-shrink-0 overflow-hidden">
                <span className="text-xl font-display text-primary/60">{item.name.charAt(0)}</span>
              </div>
              <div>
                <h4 className="text-sm font-medium group-hover:text-primary transition-colors">
                  {item.name}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </NavigationMenuContent>
  </NavigationMenuItem>
);

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
              
              <MegaMenuDropdown label="Topwear" items={topwearItems} href="/topwear" />
              <MegaMenuDropdown label="Bottomwear" items={bottomwearItems} href="/bottomwear" />
              <MegaMenuDropdown label="Drapewear" items={drapewearItems} href="/drapewear" />
              <MegaMenuDropdown label="Footwear" items={footwearItems} href="/footwear" />
              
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
