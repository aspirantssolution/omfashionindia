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
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch collections from Shopify
        const collectionsData = await storefrontApiRequest(COLLECTIONS_QUERY, { first: 10 });
        
        if (collectionsData?.data?.collections?.edges) {
          const shopifyCollections = collectionsData.data.collections.edges
            .filter((edge: any) => {
              const title = edge.node.title.toLowerCase();
              // Exclude hero collections and any without images
              return !title.includes('hero') && edge.node.image?.url;
            })
            .slice(0, 4) // Take first 4 collections
            .map((edge: any) => ({
              title: edge.node.title,
              href: `/collections?category=${edge.node.handle}`,
              description: edge.node.description || `Explore our ${edge.node.title} collection`,
              image: edge.node.image.url,
            }));

          // Only replace if Shopify has collections
          if (shopifyCollections.length > 0) {
            setCollections(shopifyCollections);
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
            .slice(0, 2) // Take first 2 featured products
            .map((edge: any) => {
              const price = edge.node.priceRange?.minVariantPrice;
              const tags = edge.node.tags || [];
              
              // Determine tag to display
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

          // Only replace if Shopify has featured products
          if (shopifyFeatured.length > 0) {
            setFeaturedProducts(shopifyFeatured);
          }
        }
      } catch (error) {
        console.error("Error fetching mega nav data:", error);
        // Keep fallback data on error
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  return { collections, featuredProducts, isLoading };
}
