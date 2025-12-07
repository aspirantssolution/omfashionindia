import { useEffect, useState, useCallback } from 'react';
import { ShopifyProduct } from '@/lib/shopify';

const STORAGE_KEY = 'recently-viewed-products';
const MAX_ITEMS = 8;

export const useRecentlyViewed = () => {
  const [recentlyViewed, setRecentlyViewed] = useState<ShopifyProduct[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setRecentlyViewed(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading recently viewed:', e);
    }
  }, []);

  const addProduct = useCallback((product: ShopifyProduct) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.node.id !== product.node.id);
      const updated = [product, ...filtered].slice(0, MAX_ITEMS);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Error saving recently viewed:', e);
      }
      return updated;
    });
  }, []);

  const clearAll = useCallback(() => {
    setRecentlyViewed([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return { recentlyViewed, addProduct, clearAll };
};