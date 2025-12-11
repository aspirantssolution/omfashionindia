import { Link } from "react-router-dom";
import { User, Menu } from "lucide-react";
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
  { name: "Lookbook", href: "/lookbook" },
  { name: "Sale", href: "/sale" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-wide">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px]">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="mb-6 block">
                <img 
                  src={omLogo} 
                  alt="Om Fashion" 
                  className="h-14 w-auto object-contain"
                />
              </Link>
              <nav className="flex flex-col gap-4">
                {mobileNavLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors py-2"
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
              className="h-12 md:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Mega Navigation */}
          <MegaNav />

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden md:block">
              <SearchDialog />
            </div>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <User className="h-5 w-5" />
            </Button>
            <CartDrawer />
          </div>
        </div>
      </div>
    </header>
  );
};