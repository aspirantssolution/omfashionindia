import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Sparkles, Crown, PartyPopper, ShoppingBag, Heart, Star } from "lucide-react";

// Import product images
import pinkAnarkali from "@/assets/products/pink-anarkali.jpg";
import maroonSilkSuit from "@/assets/products/maroon-silk-suit.jpg";
import greenBandhani from "@/assets/products/green-bandhani.jpg";
import blueKurtaSet from "@/assets/products/blue-kurta-set.jpg";

const collections = [
  {
    title: "Kurta Sets",
    href: "/collections?category=kurta-sets",
    description: "Elegant everyday ensembles",
    image: blueKurtaSet,
  },
  {
    title: "Anarkalis",
    href: "/collections?category=anarkalis",
    description: "Flowing grace for special moments",
    image: pinkAnarkali,
  },
  {
    title: "Silk Suits",
    href: "/collections?category=silk-suits",
    description: "Premium silk craftsmanship",
    image: maroonSilkSuit,
  },
  {
    title: "Bandhani",
    href: "/collections?category=bandhani",
    description: "Traditional tie-dye artistry",
    image: greenBandhani,
  },
];

const featuredProducts = [
  {
    title: "Pink Anarkali Gown",
    href: "/product/pink-anarkali",
    price: "₹8,999",
    tag: "Bestseller",
    image: pinkAnarkali,
  },
  {
    title: "Maroon Silk Suit",
    href: "/product/maroon-silk-suit",
    price: "₹12,499",
    tag: "New",
    image: maroonSilkSuit,
  },
];

const weddingCategories = [
  { title: "Bridal Lehengas", href: "/wedding?category=bridal", icon: Crown },
  { title: "Reception Wear", href: "/wedding?category=reception", icon: Sparkles },
  { title: "Sangeet Collection", href: "/wedding?category=sangeet", icon: PartyPopper },
  { title: "Guest Attire", href: "/wedding?category=guest", icon: Heart },
];

const festiveCategories = [
  { title: "Diwali Special", href: "/festive?category=diwali", icon: Sparkles },
  { title: "Eid Collection", href: "/festive?category=eid", icon: Star },
  { title: "Holi Celebration", href: "/festive?category=holi", icon: PartyPopper },
  { title: "Navratri Looks", href: "/festive?category=navratri", icon: Crown },
];

const ListItem = ({
  className,
  title,
  children,
  href,
  ...props
}: {
  className?: string;
  title: string;
  children: React.ReactNode;
  href: string;
}) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          to={href}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
};

export const MegaNav = () => {
  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList className="gap-1">
        {/* Fresh Arrivals - Simple Link */}
        <NavigationMenuItem>
          <Link
            to="/"
            className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none"
          >
            Fresh Arrivals
          </Link>
        </NavigationMenuItem>

        {/* Collections - Mega Menu */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent text-sm font-medium uppercase tracking-wider hover:bg-accent/10 data-[state=open]:bg-accent/10">
            Collections
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[800px] grid-cols-5 gap-4 p-6 bg-background">
              {/* Collections Grid */}
              <div className="col-span-3">
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Shop by Category
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {collections.map((collection) => (
                    <Link
                      key={collection.title}
                      to={collection.href}
                      className="group relative overflow-hidden rounded-lg aspect-[4/3]"
                    >
                      <img
                        src={collection.image}
                        alt={collection.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <h4 className="font-display text-lg font-medium text-white">
                          {collection.title}
                        </h4>
                        <p className="text-xs text-white/80">{collection.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  to="/collections"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  View All Collections
                </Link>
              </div>

              {/* Featured Products */}
              <div className="col-span-2 border-l border-border pl-4">
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Featured Products
                </h3>
                <div className="space-y-3">
                  {featuredProducts.map((product) => (
                    <Link
                      key={product.title}
                      to={product.href}
                      className="group flex gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/50"
                    >
                      <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-md">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {product.tag && (
                          <span className="absolute top-1 left-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">
                            {product.tag}
                          </span>
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium group-hover:text-primary transition-colors">
                          {product.title}
                        </h4>
                        <p className="text-sm font-semibold text-primary">{product.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Wedding - Mega Menu */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent text-sm font-medium uppercase tracking-wider hover:bg-accent/10 data-[state=open]:bg-accent/10">
            Wedding
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[600px] grid-cols-2 gap-6 p-6 bg-background">
              {/* Categories */}
              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Wedding Categories
                </h3>
                <ul className="space-y-1">
                  {weddingCategories.map((category) => (
                    <li key={category.title}>
                      <Link
                        to={category.href}
                        className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-accent/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          <category.icon className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-sm font-medium">{category.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Featured Image */}
              <Link
                to="/wedding"
                className="group relative overflow-hidden rounded-xl"
              >
                <img
                  src={maroonSilkSuit}
                  alt="Wedding Collection"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="font-display text-xl font-medium text-white">
                    Bridal Edit 2024
                  </h4>
                  <p className="text-sm text-white/80">Explore the complete collection</p>
                </div>
              </Link>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Festive - Mega Menu */}
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent text-sm font-medium uppercase tracking-wider hover:bg-accent/10 data-[state=open]:bg-accent/10">
            Festive
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[600px] grid-cols-2 gap-6 p-6 bg-background">
              {/* Categories */}
              <div>
                <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Festive Categories
                </h3>
                <ul className="space-y-1">
                  {festiveCategories.map((category) => (
                    <li key={category.title}>
                      <Link
                        to={category.href}
                        className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-accent/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-rose/20">
                          <category.icon className="h-5 w-5 text-[hsl(var(--brand-rose))]" />
                        </div>
                        <span className="text-sm font-medium">{category.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Featured Image */}
              <Link
                to="/festive"
                className="group relative overflow-hidden rounded-xl"
              >
                <img
                  src={greenBandhani}
                  alt="Festive Collection"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="font-display text-xl font-medium text-white">
                    Festival Season
                  </h4>
                  <p className="text-sm text-white/80">Celebrate in style</p>
                </div>
              </Link>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Lookbook - Simple Link */}
        <NavigationMenuItem>
          <Link
            to="/lookbook"
            className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none"
          >
            Lookbook
          </Link>
        </NavigationMenuItem>

        {/* Sale - Simple Link with Badge */}
        <NavigationMenuItem>
          <Link
            to="/sale"
            className="group inline-flex h-10 w-max items-center justify-center gap-2 rounded-md bg-background px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground focus:outline-none"
          >
            Sale
            <span className="rounded bg-destructive px-1.5 py-0.5 text-[10px] font-semibold text-destructive-foreground animate-pulse">
              HOT
            </span>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};
