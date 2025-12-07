import { useState, useEffect } from "react";
import { storefrontApiRequest } from "@/lib/shopify";

export interface Category {
  id: number | string;
  name: string;
  image: string;
  link: string;
}

// Default categories - fallback if Shopify doesn't have category collections
const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 1,
    name: "Kurtas & Suits",
    image: "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=600&h=800&fit=crop&q=80",
    link: "/collections",
  },
  {
    id: 2,
    name: "Wedding Wear",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=800&fit=crop&q=80",
    link: "/wedding",
  },
  {
    id: 3,
    name: "Festive Collection",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=800&fit=crop&q=80",
    link: "/festive",
  },
  {
    id: 4,
    name: "Sale",
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&h=800&fit=crop&q=80",
    link: "/sale",
  },
];

const COLLECTIONS_QUERY = `
  query GetCollections($first: Int!) {
    collections(first: $first, query: "NOT title:hero") {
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
        const data = await storefrontApiRequest(COLLECTIONS_QUERY, { first: 8 });
        
        if (data?.data?.collections?.edges) {
          const shopifyCollections = data.data.collections.edges as ShopifyCollection[];
          
          // Filter collections that have images
          const validCollections = shopifyCollections.filter(
            (c) => c.node.image?.url
          );
          
          if (validCollections.length > 0) {
            const shopifyCategories = validCollections.map((collection, index) => ({
              id: collection.node.id,
              name: collection.node.title,
              image: collection.node.image!.url,
              link: `/collections/${collection.node.handle}`,
            }));
            setCategories(shopifyCategories);
          }
        }
        // If no collections with images found, keep default categories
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
