import { useState, useEffect } from "react";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import heroClothing from "@/assets/hero/hero-clothing.png";
import heroJewelry from "@/assets/hero/hero-jewelry.png";
import heroRedLehenga from "@/assets/hero/hero-red-lehenga.png";

export interface Slide {
  id: number;
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  link: string;
  bgGradient: string;
  textPosition: "left" | "right";
  isFullBg?: boolean;
}

// Default slides - these are the fallback if Shopify doesn't have hero products
const DEFAULT_SLIDES: Slide[] = [
  {
    id: 1,
    title: "Festive Collection",
    subtitle: "Up to 50% Off",
    cta: "Shop Now",
    image: heroClothing,
    link: "/sale",
    bgGradient: "bg-gradient-to-br from-emerald-50 via-amber-50 to-rose-50",
    textPosition: "right",
  },
  {
    id: 2,
    title: "Wedding Collection",
    subtitle: "Premium Silk & Chanderi",
    cta: "Explore Wedding Wear",
    image: heroJewelry,
    link: "/wedding",
    bgGradient: "bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50",
    textPosition: "right",
  },
  {
    id: 3,
    title: "Ethnic Luxe",
    subtitle: "Bridal Lehengas",
    cta: "Shop Collection",
    image: heroRedLehenga,
    link: "/collections",
    bgGradient: "",
    textPosition: "left",
    isFullBg: true,
  },
  {
    id: 4,
    title: "Pink Anarkali",
    subtitle: "Embroidered Elegance",
    cta: "Shop Now",
    image: "https://images.unsplash.com/photo-1609748340878-f98ffb224290?w=800&h=1200&fit=crop&q=80",
    link: "/collections",
    bgGradient: "bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50",
    textPosition: "left",
  },
];

// Parse Shopify product tags to extract slide configuration
function parseSlideFromProduct(product: ShopifyProduct, index: number): Slide {
  const tags = product.node.tags || [];
  
  // Check for configuration tags
  const isFullBg = tags.includes("full-bg") || tags.includes("ken-burns");
  const textPosition = tags.includes("text-right") ? "right" : "left";
  
  // Find gradient tag (format: gradient-emerald-amber-rose)
  const gradientTag = tags.find(t => t.startsWith("gradient-"));
  let bgGradient = "";
  if (gradientTag) {
    const colors = gradientTag.replace("gradient-", "").split("-");
    if (colors.length >= 2) {
      bgGradient = `bg-gradient-to-br from-${colors[0]}-50 via-${colors[1]}-50 to-${colors[2] || colors[1]}-50`;
    }
  } else if (!isFullBg) {
    // Default gradients based on index
    const defaultGradients = [
      "bg-gradient-to-br from-emerald-50 via-amber-50 to-rose-50",
      "bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50",
      "bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50",
      "bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50",
    ];
    bgGradient = defaultGradients[index % defaultGradients.length];
  }

  // Find CTA tag (format: cta-Shop Now)
  const ctaTag = tags.find(t => t.startsWith("cta-"));
  const cta = ctaTag ? ctaTag.replace("cta-", "").replace(/-/g, " ") : "Shop Now";

  // Find link tag (format: link-/collections)
  const linkTag = tags.find(t => t.startsWith("link-"));
  const link = linkTag ? linkTag.replace("link-", "") : `/product/${product.node.handle}`;

  return {
    id: index + 1,
    title: product.node.title,
    subtitle: product.node.description?.split(".")[0] || "Exclusive Collection",
    cta,
    image: product.node.images.edges[0]?.node.url || "",
    link,
    bgGradient,
    textPosition,
    isFullBg,
  };
}

export function useHeroSlides() {
  const [slides, setSlides] = useState<Slide[]>(DEFAULT_SLIDES);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadHeroSlides() {
      try {
        // Fetch products tagged with "hero" from Shopify
        const heroProducts = await fetchProducts(10, "tag:hero");
        
        if (heroProducts && heroProducts.length > 0) {
          // Use Shopify products for slides
          const shopifySlides = heroProducts.map((product, index) => 
            parseSlideFromProduct(product, index)
          );
          setSlides(shopifySlides);
        }
        // If no hero products found, keep default slides
      } catch (error) {
        console.log("Using default hero slides:", error);
        // Keep default slides on error
      } finally {
        setIsLoading(false);
      }
    }

    loadHeroSlides();
  }, []);

  return { slides, isLoading };
}
