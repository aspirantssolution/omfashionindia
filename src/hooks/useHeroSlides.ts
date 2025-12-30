import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import heroClothing from "@/assets/hero/hero-clothing.png";
import heroJewelry from "@/assets/hero/hero-jewelry.png";
import heroRedLehenga from "@/assets/hero/hero-red-lehenga.png";
import heroPinkAnarkali from "@/assets/hero/pink-anarkali-nobg.png";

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

// Default slides - fallback if database and Shopify are empty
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
    image: heroPinkAnarkali,
    link: "/collections",
    bgGradient: "bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50",
    textPosition: "left",
  },
];

// Parse database banner to slide format
function parseBannerToSlide(banner: any, index: number): Slide {
  return {
    id: index + 1,
    title: banner.title,
    subtitle: banner.subtitle || "",
    cta: banner.cta_text || "Shop Now",
    image: banner.image_url,
    link: banner.link || "/",
    bgGradient: banner.bg_gradient || "",
    textPosition: banner.text_position || "left",
    isFullBg: banner.is_full_bg || false,
  };
}

// Parse Shopify product tags to extract slide configuration
function parseSlideFromProduct(product: ShopifyProduct, index: number): Slide {
  const tags = product.node.tags || [];
  
  const isFullBg = tags.includes("full-bg") || tags.includes("ken-burns");
  const textPosition = tags.includes("text-right") ? "right" : "left";
  
  const gradientTag = tags.find(t => t.startsWith("gradient-"));
  let bgGradient = "";
  if (gradientTag) {
    const colors = gradientTag.replace("gradient-", "").split("-");
    if (colors.length >= 2) {
      bgGradient = `bg-gradient-to-br from-${colors[0]}-50 via-${colors[1]}-50 to-${colors[2] || colors[1]}-50`;
    }
  } else if (!isFullBg) {
    const defaultGradients = [
      "bg-gradient-to-br from-emerald-50 via-amber-50 to-rose-50",
      "bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50",
      "bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50",
      "bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50",
    ];
    bgGradient = defaultGradients[index % defaultGradients.length];
  }

  const ctaTag = tags.find(t => t.startsWith("cta-"));
  const cta = ctaTag ? ctaTag.replace("cta-", "").replace(/-/g, " ") : "Shop Now";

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
        // First, try to fetch from database (admin-managed banners)
        const { data: banners, error } = await supabase
          .from("promotional_banners")
          .select("*")
          .eq("is_active", true)
          .order("position", { ascending: true });

        if (!error && banners && banners.length > 0) {
          // Filter by date if start_date/end_date are set
          const now = new Date();
          const validBanners = banners.filter(banner => {
            const startOk = !banner.start_date || new Date(banner.start_date) <= now;
            const endOk = !banner.end_date || new Date(banner.end_date) >= now;
            return startOk && endOk;
          });

          if (validBanners.length > 0) {
            const dbSlides = validBanners.map((banner, index) => 
              parseBannerToSlide(banner, index)
            );
            setSlides(dbSlides);
            setIsLoading(false);
            return;
          }
        }

        // Fallback: try Shopify products with "hero" tag
        const heroProducts = await fetchProducts(10, "tag:hero");
        
        if (heroProducts && heroProducts.length > 0) {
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
