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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import omLogo from "@/assets/logo/om-logo.jpg";

// Dropdown data for categories
const topwearItems = [
  { name: "Kurtas", href: "/topwear" },
  { name: "Kurta Sets", href: "/topwear" },
  { name: "Kurtis", href: "/topwear" },
  { name: "Tops", href: "/topwear" },
  { name: "Jackets & Capes", href: "/topwear" },
];

const bottomwearItems = [
  { name: "Palazzo & Culottes", href: "/bottomwear" },
  { name: "Trousers & Pants", href: "/bottomwear" },
  { name: "Churidars & Salwars", href: "/bottomwear" },
  { name: "Skirts", href: "/bottomwear" },
  { name: "Sharara", href: "/bottomwear" },
];

const drapewearItems = [
  { name: "Dupatta", href: "/drapewear" },
  { name: "Shawl & Stole", href: "/drapewear" },
  { name: "Sarees", href: "/drapewear" },
];

const footwearItems = [
  { name: "Heels", href: "/footwear" },
  { name: "Flats", href: "/footwear" },
  { name: "Wedges", href: "/footwear" },
  { name: "Juttis", href: "/footwear" },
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

// Reusable Nav Dropdown Component
const NavDropdown = ({ 
  label, 
  items, 
  href 
}: { 
  label: string; 
  items: { name: string; href: string }[]; 
  href: string;
}) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <button className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors">
        {label}
        <ChevronDown className="h-3 w-3" />
      </button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" className="w-48 bg-background border border-border shadow-lg z-50">
      <DropdownMenuItem asChild>
        <Link to={href} className="font-medium text-primary">
          View All {label}
        </Link>
      </DropdownMenuItem>
      {items.map((item) => (
        <DropdownMenuItem key={item.name} asChild>
          <Link to={item.href}>{item.name}</Link>
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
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

          {/* Desktop Navigation with Dropdowns */}
          <nav className="hidden lg:flex items-center gap-0.5">
            <Link
              to="/"
              className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
            >
              Fresh Arrivals
            </Link>
            <Link
              to="/collections?filter=exclusive"
              className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
            >
              Online Exclusive
            </Link>
            <Link
              to="/wedding"
              className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
            >
              Wedding
            </Link>
            
            <NavDropdown label="Topwear" items={topwearItems} href="/topwear" />
            <NavDropdown label="Bottomwear" items={bottomwearItems} href="/bottomwear" />
            <NavDropdown label="Drapewear" items={drapewearItems} href="/drapewear" />
            <NavDropdown label="Footwear" items={footwearItems} href="/footwear" />
            
            <Link
              to="/elleven"
              className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
            >
              Elleven
            </Link>
            <Link
              to="/sale"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors"
            >
              Sale
              <span className="rounded bg-destructive px-1.5 py-0.5 text-[9px] font-bold text-destructive-foreground animate-pulse">
                HOT
              </span>
            </Link>
            <Link
              to="/orders"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium uppercase tracking-wider text-foreground/80 hover:text-primary transition-colors"
            >
              <Package className="h-3.5 w-3.5" />
              Manage Order
            </Link>
          </nav>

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