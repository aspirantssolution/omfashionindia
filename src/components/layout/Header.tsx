import { Link } from "react-router-dom";
import { User, Menu, Package } from "lucide-react";
import { useState } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchDialog } from "@/components/search/SearchDialog";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import omLogo from "@/assets/logo/om-logo.jpg";

// Aurelia-style navigation categories
const navLinks = [
  { name: "Fresh Arrivals", href: "/", highlight: false },
  { name: "Online Exclusive", href: "/collections?filter=exclusive", highlight: true },
  { name: "Wedding", href: "/wedding", highlight: false },
  { name: "Topwear", href: "/collections?category=topwear", highlight: false },
  { name: "Bottomwear", href: "/collections?category=bottomwear", highlight: false },
  { name: "Drapewear", href: "/collections?category=drapewear", highlight: false },
  { name: "Footwear", href: "/collections?category=footwear", highlight: false },
  { name: "Elleven", href: "/collections?category=elleven", highlight: false },
  { name: "Sale", href: "/sale", highlight: true, badge: "HOT" },
];

const mobileNavLinks = [
  { name: "Fresh Arrivals", href: "/" },
  { name: "Online Exclusive", href: "/collections?filter=exclusive" },
  { name: "Wedding", href: "/wedding" },
  { name: "Topwear", href: "/collections?category=topwear" },
  { name: "Bottomwear", href: "/collections?category=bottomwear" },
  { name: "Drapewear", href: "/collections?category=drapewear" },
  { name: "Footwear", href: "/collections?category=footwear" },
  { name: "Elleven", href: "/collections?category=elleven" },
  { name: "Sale", href: "/sale" },
  { name: "Manage Order", href: "/orders" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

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

          {/* Desktop Navigation - Aurelia Style */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`
                  inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium uppercase tracking-wider
                  transition-colors hover:text-primary
                  ${link.highlight ? 'text-primary font-semibold' : 'text-foreground/80'}
                `}
              >
                {link.name}
                {link.badge && (
                  <span className="rounded bg-destructive px-1.5 py-0.5 text-[9px] font-bold text-destructive-foreground animate-pulse">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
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