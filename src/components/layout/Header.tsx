import { Link } from "react-router-dom";
import { User, Menu, Package } from "lucide-react";
import { useState } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchDialog } from "@/components/search/SearchDialog";
import { MegaNav } from "@/components/layout/MegaNav";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import omLogo from "@/assets/logo/om-logo.jpg";

const mobileNavLinks = [
  { name: "Fresh Arrivals", href: "/" },
  { name: "Collections", href: "/collections" },
  { name: "Wedding", href: "/wedding" },
  { name: "Festive", href: "/festive" },
  { name: "Topwear", href: "/topwear" },
  { name: "Bottomwear", href: "/bottomwear" },
  { name: "Drapewear", href: "/drapewear" },
  { name: "Footwear", href: "/footwear" },
  { name: "Elleven", href: "/elleven" },
  { name: "Lookbook", href: "/lookbook" },
  { name: "Sale", href: "/sale" },
  { name: "Manage Order", href: "/orders" },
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

          {/* Desktop Navigation - Using MegaNav */}
          <MegaNav />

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
