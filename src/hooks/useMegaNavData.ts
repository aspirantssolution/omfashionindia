import { useState, useEffect } from "react";
import { storefrontApiRequest, ShopifyProduct, formatPrice } from "@/lib/shopify";

// Import fallback images
import pinkAnarkali from "@/assets/products/pink-anarkali.jpg";
import maroonSilkSuit from "@/assets/products/maroon-silk-suit.jpg";
import greenBandhani from "@/assets/products/green-bandhani.jpg";
import blueKurtaSet from "@/assets/products/blue-kurta-set.jpg";

// Default fallback collections
const DEFAULT_COLLECTIONS = [
  {
    title: "Kurta Sets",
    href: "/topwear",
    description: "Elegant everyday ensembles",
    image: blueKurtaSet,
  },
  {
    title: "Anarkalis",
    href: "/collections?type=anarkali",
    description: "Flowing grace for special moments",
    image: pinkAnarkali,
  },
  {
    title: "Silk Suits",
    href: "/collections?type=silk",
    description: "Premium silk craftsmanship",
    image: maroonSilkSuit,
  },
  {
    title: "Bandhani",
    href: "/drapewear",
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
  { title: "Bridal Lehengas", href: "/collections?type=lehenga&occasion=bridal", handle: "bridal" },
  { title: "Reception Wear", href: "/collections?type=gown&occasion=reception", handle: "reception" },
  { title: "Sangeet Collection", href: "/collections?type=sharara&occasion=sangeet", handle: "sangeet" },
  { title: "Guest Attire", href: "/collections?occasion=wedding", handle: "guest" },
];

// Default fallback festive categories
const DEFAULT_FESTIVE_CATEGORIES = [
  { title: "Diwali Special", href: "/collections?occasion=festive&tag=diwali", handle: "diwali" },
  { title: "Eid Collection", href: "/collections?occasion=festive&tag=eid", handle: "eid" },
  { title: "Holi Celebration", href: "/collections?occasion=festive&tag=holi", handle: "holi" },
  { title: "Navratri Looks", href: "/collections?occasion=festive&tag=navratri", handle: "navratri" },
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
        // Fetch all collections from Shopify
        const collectionsData = await storefrontApiRequest(COLLECTIONS_QUERY, { first: 30 });
        
        if (collectionsData?.data?.collections?.edges) {
          const allCollections = collectionsData.data.collections.edges;
          
          // Filter for main collections (exclude hero, wedding, festive specific ones)
          const mainCollections = allCollections
            .filter((edge: any) => {
              const title = edge.node.title.toLowerCase();
              const handle = edge.node.handle.toLowerCase();
              // Exclude hero, wedding-specific, and festive-specific collections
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
            .map((edge: any) => {
              const handle = edge.node.handle.toLowerCase();
              // Map to proper category pages
              let href = `/collections?type=${edge.node.handle}`;
              if (handle.includes('kurta')) href = '/topwear';
              else if (handle.includes('bottom') || handle.includes('pant') || handle.includes('palazzo')) href = '/bottomwear';
              else if (handle.includes('saree') || handle.includes('dupatta') || handle.includes('drape')) href = '/drapewear';
              else if (handle.includes('shoe') || handle.includes('foot') || handle.includes('jutti')) href = '/footwear';
              
              return {
                title: edge.node.title,
                href,
                description: edge.node.description || `Explore our ${edge.node.title} collection`,
                image: edge.node.image.url,
              };
            });

          if (mainCollections.length > 0) {
            setCollections(mainCollections);
          }

          // Filter for wedding categories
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
              href: `/collections?type=${edge.node.handle}&occasion=wedding`,
              handle: edge.node.handle,
              image: edge.node.image?.url,
            }));

          if (weddingCats.length > 0) {
            setWeddingCategories(weddingCats);
          }

          // Get wedding featured image from a wedding collection with image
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

          // Filter for festive categories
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
              href: `/collections?occasion=festive&tag=${edge.node.handle}`,
              handle: edge.node.handle,
              image: edge.node.image?.url,
            }));

          if (festiveCats.length > 0) {
            setFestiveCategories(festiveCats);
          }

          // Get festive featured image from a festive collection with image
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

        // Fetch featured products (tagged with 'featured')
        const featuredData = await storefrontApiRequest(FEATURED_PRODUCTS_QUERY, { 
          first: 4, 
          query: "tag:featured" 
        });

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
