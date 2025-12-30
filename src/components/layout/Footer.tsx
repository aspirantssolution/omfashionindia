import { Link } from "react-router-dom";
import { Facebook, Instagram, MapPin, Phone } from "lucide-react";
import omLogo from "@/assets/logo/om-logo.png";

const footerLinks = {
  shop: [
    { name: "New Arrivals", href: "/" },
    { name: "Collections", href: "/collections" },
    { name: "Festive Collection", href: "/festive" },
    { name: "Wedding Collection", href: "/wedding" },
    { name: "Sale", href: "/sale" },
  ],
  help: [
    { name: "Contact Us", href: "/contact" },
    { name: "Shipping & Delivery", href: "/shipping" },
    { name: "Returns & Exchanges", href: "/returns" },
    { name: "Size Guide", href: "/collections" },
    { name: "FAQs", href: "/contact" },
  ],
  about: [
    { name: "Our Story", href: "/about" },
    { name: "Lookbook", href: "/lookbook" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/share/17ka4pUEQS/", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/omfashionlucknow", label: "Instagram" },
];

const contactInfo = {
  phones: [
    { label: "Phone", number: "+91 522 363 0744" },
    { label: "Mobile", number: "0522 471 2256" },
    { label: "Home", number: "+91 94543 68875" },
  ],
  mapLink: "https://maps.app.goo.gl/f4fS26EjrVksYJ149",
  googleLink: "https://share.google/r2ckSXmrYqyk0oBjE",
};

export const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container-wide py-10 md:py-12 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 lg:gap-12">
          {/* Brand - Full width on mobile */}
          <div className="col-span-2 sm:col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="inline-block mb-4 group">
              <img 
                src={omLogo} 
                alt="Om Fashion" 
                className="h-12 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
              Traditional elegance meets modern style. Discover premium ethnic wear 
              crafted with love for every occasion.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center 
                           text-muted-foreground hover:bg-primary hover:text-primary-foreground 
                           transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
              <a
                href={contactInfo.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center 
                         text-muted-foreground hover:bg-primary hover:text-primary-foreground 
                         transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Google Maps Location"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="col-span-1">
            <h3 className="font-display text-base md:text-lg font-medium mb-4 md:mb-5">Shop</h3>
            <ul className="space-y-2.5 md:space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 link-underline inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div className="col-span-1">
            <h3 className="font-display text-base md:text-lg font-medium mb-4 md:mb-5">Help</h3>
            <ul className="space-y-2.5 md:space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 link-underline inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div className="col-span-1">
            <h3 className="font-display text-base md:text-lg font-medium mb-4 md:mb-5">About</h3>
            <ul className="space-y-2.5 md:space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 link-underline inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1 lg:col-span-1">
            <h3 className="font-display text-base md:text-lg font-medium mb-4 md:mb-5">Contact</h3>
            <ul className="space-y-2.5 md:space-y-3">
              {contactInfo.phones.map((phone) => (
                <li key={phone.label} className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                  <div>
                    <span className="text-xs text-muted-foreground block">{phone.label}</span>
                    <a 
                      href={`tel:${phone.number.replace(/\s/g, '')}`}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {phone.number}
                    </a>
                  </div>
                </li>
              ))}
              <li>
                <a
                  href={contactInfo.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300 group"
                >
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="link-underline">Visit Our Store</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Om Fashion. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/privacy" className="hover:text-primary transition-colors duration-300 link-underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary transition-colors duration-300 link-underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
