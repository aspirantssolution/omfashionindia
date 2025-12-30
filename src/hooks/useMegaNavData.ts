import { useState, useEffect } from "react";
import { storefrontApiRequest, ShopifyProduct, formatPrice } from "@/lib/shopify";
import { supabase } from "@/integrations/supabase/client";

// Import fallback images
import pinkAnarkali from "@/assets/products/pink-anarkali.jpg";
import maroonSilkSuit from "@/assets/products/maroon-silk-suit.jpg";
import greenBandhani from "@/assets/products/green-bandhani.jpg";
import blueKurtaSet from "@/assets/products/blue-kurta-set.jpg";

// Default fallback collections
const DEFAULT_COLLECTIONS = [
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

// Default fallback featured products
const DEFAULT_FEATURED_PRODUCTS = [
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

// Default fallback wedding categories
const DEFAULT_WEDDING_CATEGORIES = [
  { title: "Bridal Lehengas", href: "/wedding?category=bridal", handle: "bridal" },
  { title: "Reception Wear", href: "/wedding?category=reception", handle: "reception" },
  { title: "Sangeet Collection", href: "/wedding?category=sangeet", handle: "sangeet" },
  { title: "Guest Attire", href: "/wedding?category=guest", handle: "guest" },
];

// Default fallback festive categories
const DEFAULT_FESTIVE_CATEGORIES = [
  { title: "Diwali Special", href: "/festive?category=diwali", handle: "diwali" },
  { title: "Eid Collection", href: "/festive?category=eid", handle: "eid" },
  { title: "Holi Celebration", href: "/festive?category=holi", handle: "holi" },
  { title: "Navratri Looks", href: "/festive?category=navratri", handle: "navratri" },
];

// Default featured images for wedding/festive sections
const DEFAULT_WEDDING_IMAGE = {
  url: "",
  title: "Bridal Edit 2024",
  description: "Explore the complete collection",
};

const DEFAULT_FESTIVE_IMAGE = {
  url: "",
  title: "Festival Season",
  description: "Celebrate in style",
};

export interface CollectionItem {
  title: string;
  href: string;
  description: string;
  image: string;
}

export interface FeaturedProduct {
  title: string;
  href: string;
  price: string;
  tag?: string;
  image: string;
}

export interface CategoryItem {
  title: string;
  href: string;
  handle: string;
  image?: string;
}

export interface FeaturedImage {
  url: string;
  title: string;
  description: string;
}

// Helper function to build collections from products when no Shopify collections exist
function buildCollectionsFromProducts(products: any[]): CollectionItem[] {
  const categoryMap: Record<string, { product: any; count: number }> = {};
  
  products.forEach((edge: any) => {
    const productType = edge.node.title?.toLowerCase() || '';
    const imageUrl = edge.node.images?.edges?.[0]?.node?.url;
    if (!imageUrl) return;
    
    // Categorize based on product title keywords
    let category = 'Others';
    if (productType.includes('kurta') || productType.includes('kurti')) category = 'Kurtas';
    else if (productType.includes('anarkali')) category = 'Anarkalis';
    else if (productType.includes('dress')) category = 'Dresses';
    else if (productType.includes('lehenga')) category = 'Lehengas';
    else if (productType.includes('saree')) category = 'Sarees';
    else if (productType.includes('heel') || productType.includes('flat') || productType.includes('jutti') || productType.includes('footwear')) category = 'Footwear';
    else if (productType.includes('silk') || productType.includes('wedding')) category = 'Wedding';
    
    if (!categoryMap[category]) {
      categoryMap[category] = { product: edge.node, count: 1 };
    } else {
      categoryMap[category].count++;
    }
  });
  
  return Object.entries(categoryMap)
    .filter(([_, data]) => data.product.images?.edges?.[0]?.node?.url)
    .slice(0, 4)
    .map(([category, data]) => ({
      title: category,
      href: `/collections?category=${category.toLowerCase()}`,
      description: `Explore our ${category} collection`,
      image: data.product.images.edges[0].node.url,
    }));
}

// GraphQL query to fetch collections
const COLLECTIONS_QUERY = `
  query GetCollections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
          id
          title
          handle
          description
          image {
            url
            altText
          }
        }
      }
    }
  }
`;

// Fetch products with specific tag for featured products
const FEATURED_PRODUCTS_QUERY = `
  query GetFeaturedProducts($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges {
        node {
          id
          title
          handle
          tags
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 1) {
            edges {
              node {
                url
                altText
              }
            }
          }
        }
      }
    }
  }
`;

export function useMegaNavData() {
  const [collections, setCollections] = useState<CollectionItem[]>(DEFAULT_COLLECTIONS);
  const [featuredProducts, setFeaturedProducts] = useState<FeaturedProduct[]>(DEFAULT_FEATURED_PRODUCTS);
  const [weddingCategories, setWeddingCategories] = useState<CategoryItem[]>(DEFAULT_WEDDING_CATEGORIES);
  const [festiveCategories, setFestiveCategories] = useState<CategoryItem[]>(DEFAULT_FESTIVE_CATEGORIES);
  const [weddingFeaturedImage, setWeddingFeaturedImage] = useState<FeaturedImage>(DEFAULT_WEDDING_IMAGE);
  const [festiveFeaturedImage, setFestiveFeaturedImage] = useState<FeaturedImage>(DEFAULT_FESTIVE_IMAGE);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // First, try to fetch categories from database
        const { data: dbCategories } = await supabase
          .from("navigation_categories")
          .select("*")
          .eq("is_visible", true)
          .order("position", { ascending: true });

        // Use database categories if available
        if (dbCategories && dbCategories.length > 0) {
          // Separate categories by type based on slug/name patterns
          const weddingDbCats = dbCategories
            .filter(cat => {
              const slug = cat.slug.toLowerCase();
              return slug.includes('wedding') || slug.includes('bridal') || 
                     slug.includes('reception') || slug.includes('sangeet') || 
                     slug.includes('guest');
            })
            .slice(0, 4)
            .map(cat => ({
              title: cat.name,
              href: cat.shopify_tag ? `/wedding?category=${cat.shopify_tag}` : `/${cat.slug}`,
              handle: cat.slug,
              image: cat.header_image || undefined,
            }));

          const festiveDbCats = dbCategories
            .filter(cat => {
              const slug = cat.slug.toLowerCase();
              return slug.includes('festive') || slug.includes('diwali') || 
                     slug.includes('eid') || slug.includes('holi') || 
                     slug.includes('navratri');
            })
            .slice(0, 4)
            .map(cat => ({
              title: cat.name,
              href: cat.shopify_tag ? `/festive?category=${cat.shopify_tag}` : `/${cat.slug}`,
              handle: cat.slug,
              image: cat.header_image || undefined,
            }));

          // Main collection categories (not wedding or festive specific)
          const mainDbCats = dbCategories
            .filter(cat => {
              const slug = cat.slug.toLowerCase();
              return !slug.includes('wedding') && !slug.includes('bridal') && 
                     !slug.includes('reception') && !slug.includes('sangeet') && 
                     !slug.includes('guest') && !slug.includes('festive') && 
                     !slug.includes('diwali') && !slug.includes('eid') && 
                     !slug.includes('holi') && !slug.includes('navratri');
            })
            .slice(0, 4)
            .map(cat => ({
              title: cat.name,
              href: cat.shopify_tag ? `/collections?category=${cat.shopify_tag}` : `/${cat.slug}`,
              description: `Explore our ${cat.name} collection`,
              image: cat.header_image || blueKurtaSet,
            }));

          if (weddingDbCats.length > 0) {
            setWeddingCategories(weddingDbCats);
            // Set wedding featured image from first wedding category with image
            const weddingWithImage = weddingDbCats.find(c => c.image);
            if (weddingWithImage) {
              setWeddingFeaturedImage({
                url: weddingWithImage.image!,
                title: "Wedding Collection",
                description: "Explore the complete collection",
              });
            }
          }

          if (festiveDbCats.length > 0) {
            setFestiveCategories(festiveDbCats);
            // Set festive featured image from first festive category with image
            const festiveWithImage = festiveDbCats.find(c => c.image);
            if (festiveWithImage) {
              setFestiveFeaturedImage({
                url: festiveWithImage.image!,
                title: "Festive Collection",
                description: "Celebrate in style",
              });
            }
          }

          if (mainDbCats.length > 0) {
            setCollections(mainDbCats);
          }
        }

        // Fetch Shopify data as fallback or to supplement
        const collectionsData = await storefrontApiRequest(COLLECTIONS_QUERY, { first: 30 });
        const productsData = await storefrontApiRequest(FEATURED_PRODUCTS_QUERY, { first: 20 });
        const availableProducts = productsData?.data?.products?.edges || [];
        
        // Only use Shopify collections if no database categories were found for main collections
        if ((!dbCategories || dbCategories.length === 0) && collectionsData?.data?.collections?.edges) {
          const allCollections = collectionsData.data.collections.edges;
          
          const mainCollections = allCollections
            .filter((edge: any) => {
              const title = edge.node.title.toLowerCase();
              const handle = edge.node.handle.toLowerCase();
              return !title.includes('hero') && 
                     !handle.includes('bridal') && 
                     !handle.includes('reception') && 
                     !handle.includes('sangeet') && 
                     !handle.includes('guest') &&
                     !handle.includes('diwali') && 
                     !handle.includes('eid') && 
                     !handle.includes('holi') && 
                     !handle.includes('navratri') &&
                     !handle.includes('wedding') &&
                     !handle.includes('festive') &&
                     edge.node.image?.url;
            })
            .slice(0, 4)
            .map((edge: any) => ({
              title: edge.node.title,
              href: `/collections?category=${edge.node.handle}`,
              description: edge.node.description || `Explore our ${edge.node.title} collection`,
              image: edge.node.image.url,
            }));

          if (mainCollections.length > 0) {
            setCollections(mainCollections);
          } else if (availableProducts.length > 0) {
            const productCollections = buildCollectionsFromProducts(availableProducts);
            if (productCollections.length > 0) {
              setCollections(productCollections);
            }
          }

          // Wedding categories from Shopify
          const weddingCats = allCollections
            .filter((edge: any) => {
              const handle = edge.node.handle.toLowerCase();
              return handle.includes('bridal') || 
                     handle.includes('reception') || 
                     handle.includes('sangeet') || 
                     handle.includes('guest-attire') ||
                     (handle.includes('wedding') && !handle.includes('festive'));
            })
            .slice(0, 4)
            .map((edge: any) => ({
              title: edge.node.title,
              href: `/wedding?category=${edge.node.handle}`,
              handle: edge.node.handle,
              image: edge.node.image?.url,
            }));

          if (weddingCats.length > 0) {
            setWeddingCategories(weddingCats);
          }

          const weddingCollection = allCollections.find((edge: any) => {
            const handle = edge.node.handle.toLowerCase();
            return (handle.includes('wedding') || handle.includes('bridal')) && edge.node.image?.url;
          });
          
          if (weddingCollection) {
            setWeddingFeaturedImage({
              url: weddingCollection.node.image.url,
              title: weddingCollection.node.title,
              description: weddingCollection.node.description || "Explore the complete collection",
            });
          }

          // Festive categories from Shopify
          const festiveCats = allCollections
            .filter((edge: any) => {
              const handle = edge.node.handle.toLowerCase();
              return handle.includes('diwali') || 
                     handle.includes('eid') || 
                     handle.includes('holi') || 
                     handle.includes('navratri') ||
                     (handle.includes('festive') && !handle.includes('wedding'));
            })
            .slice(0, 4)
            .map((edge: any) => ({
              title: edge.node.title,
              href: `/festive?category=${edge.node.handle}`,
              handle: edge.node.handle,
              image: edge.node.image?.url,
            }));

          if (festiveCats.length > 0) {
            setFestiveCategories(festiveCats);
          }

          const festiveCollection = allCollections.find((edge: any) => {
            const handle = edge.node.handle.toLowerCase();
            return (handle.includes('festive') || handle.includes('diwali') || handle.includes('navratri')) && edge.node.image?.url;
          });
          
          if (festiveCollection) {
            setFestiveFeaturedImage({
              url: festiveCollection.node.image.url,
              title: festiveCollection.node.title,
              description: festiveCollection.node.description || "Celebrate in style",
            });
          }
        }

        // Fetch featured products (always from Shopify)
        let featuredData = await storefrontApiRequest(FEATURED_PRODUCTS_QUERY, { 
          first: 4, 
          query: "tag:featured" 
        });

        if (!featuredData?.data?.products?.edges?.length || 
            featuredData.data.products.edges.filter((edge: any) => edge.node.images?.edges?.[0]?.node?.url).length === 0) {
          featuredData = await storefrontApiRequest(FEATURED_PRODUCTS_QUERY, { 
            first: 4 
          });
        }

        if (featuredData?.data?.products?.edges) {
          const shopifyFeatured = featuredData.data.products.edges
            .filter((edge: any) => edge.node.images?.edges?.[0]?.node?.url)
            .slice(0, 2)
            .map((edge: any) => {
              const price = edge.node.priceRange?.minVariantPrice;
              const tags = edge.node.tags || [];
              
              let displayTag = "";
              if (tags.includes('bestseller')) displayTag = "Bestseller";
              else if (tags.includes('new')) displayTag = "New";
              else if (tags.includes('sale')) displayTag = "Sale";

              return {
                title: edge.node.title,
                href: `/product/${edge.node.handle}`,
                price: price ? formatPrice(price.amount, price.currencyCode) : "",
                tag: displayTag || undefined,
                image: edge.node.images.edges[0].node.url,
              };
            });

          if (shopifyFeatured.length > 0) {
            setFeaturedProducts(shopifyFeatured);
          }
        }
      } catch (error) {
        console.error("Error fetching mega nav data:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  return { 
    collections, 
    featuredProducts, 
    weddingCategories, 
    festiveCategories, 
    weddingFeaturedImage, 
    festiveFeaturedImage, 
    isLoading 
  };
}
