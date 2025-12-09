import { useState, useEffect } from "react";
import { storefrontApiRequest } from "@/lib/shopify";

// Import fallback images
import pinkAnarkali from "@/assets/products/pink-anarkali.jpg";
import maroonSilkSuit from "@/assets/products/maroon-silk-suit.jpg";
import greenBandhani from "@/assets/products/green-bandhani.jpg";
import blueKurtaSet from "@/assets/products/blue-kurta-set.jpg";

export interface Category {
  id: number | string;
  name: string;
  image: string;
  link: string;
}

// Default categories with local images - fallback if Shopify doesn't have category collections
const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 1,
    name: "Kurtas & Suits",
    image: blueKurtaSet,
    link: "/collections?category=kurta-sets",
  },
  {
    id: 2,
    name: "Wedding Wear",
    image: maroonSilkSuit,
    link: "/wedding",
  },
  {
    id: 3,
    name: "Festive Collection",
    image: greenBandhani,
    link: "/festive",
  },
  {
    id: 4,
    name: "Anarkalis",
    image: pinkAnarkali,
    link: "/collections?category=anarkalis",
  },
];

const COLLECTIONS_QUERY = `
  query GetCollections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
          id
          title
          handle
          image {
            url
            altText
          }
        }
      }
    }
  }
`;

interface ShopifyCollection {
  node: {
    id: string;
    title: string;
    handle: string;
    image: {
      url: string;
      altText: string | null;
    } | null;
  };
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        // Fetch collections from Shopify
        const data = await storefrontApiRequest(COLLECTIONS_QUERY, { first: 10 });
        
        if (data?.data?.collections?.edges) {
          const shopifyCollections = data.data.collections.edges as ShopifyCollection[];
          
          // Filter collections that have images and exclude hero/system collections
          const validCollections = shopifyCollections.filter((c) => {
            const title = c.node.title.toLowerCase();
            const handle = c.node.handle.toLowerCase();
            return c.node.image?.url && 
                   !title.includes('hero') && 
                   !handle.includes('hero');
          });
          
          if (validCollections.length >= 4) {
            // Use Shopify collections if we have at least 4
            const shopifyCategories = validCollections.slice(0, 4).map((collection) => ({
              id: collection.node.id,
              name: collection.node.title,
              image: collection.node.image!.url,
              link: `/collections?category=${collection.node.handle}`,
            }));
            setCategories(shopifyCategories);
          } else if (validCollections.length > 0) {
            // Merge Shopify collections with fallbacks to reach 4 categories
            const shopifyCategories = validCollections.map((collection) => ({
              id: collection.node.id,
              name: collection.node.title,
              image: collection.node.image!.url,
              link: `/collections?category=${collection.node.handle}`,
            }));
            
            // Add fallbacks to fill remaining spots
            const remaining = 4 - shopifyCategories.length;
            const fallbacks = DEFAULT_CATEGORIES.slice(-remaining);
            setCategories([...shopifyCategories, ...fallbacks]);
          }
          // If no valid collections, keep default categories
        }
      } catch (error) {
        console.log("Using default categories:", error);
        // Keep default categories on error
      } finally {
        setIsLoading(false);
      }
    }

    loadCategories();
  }, []);

  return { categories, isLoading };
}
