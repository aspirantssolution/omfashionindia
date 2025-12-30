import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { supabase } from '@/integrations/supabase/client';

interface WishlistItem {
  productId: string;
  variantId?: string;
  addedAt: string;
}

interface WishlistStore {
  items: WishlistItem[];
  isLoading: boolean;
  userId: string | null;
  
  // Actions
  setUserId: (userId: string | null) => void;
  addItem: (productId: string, variantId?: string) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  syncWithDatabase: () => Promise<void>;
  clearWishlist: () => void;
  getTotalItems: () => number;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,
      userId: null,

      setUserId: (userId) => {
        set({ userId });
        if (userId) {
          // Sync with database when user logs in
          get().syncWithDatabase();
        }
      },

      addItem: async (productId, variantId) => {
        const { userId, items } = get();
        
        // Check if already in wishlist
        if (items.some(item => item.productId === productId)) {
          return;
        }

        const newItem: WishlistItem = {
          productId,
          variantId,
          addedAt: new Date().toISOString(),
        };

        // Optimistically update local state
        set({ items: [...items, newItem] });

        // If user is logged in, sync to database
        if (userId) {
          try {
            const { error } = await supabase
              .from('wishlists')
              .insert({
                user_id: userId,
                product_id: productId,
                variant_id: variantId,
              });

            if (error) {
              console.error('Failed to add to wishlist:', error);
              // Rollback on error
              set({ items: items });
            }
          } catch (error) {
            console.error('Failed to add to wishlist:', error);
            set({ items: items });
          }
        }
      },

      removeItem: async (productId) => {
        const { userId, items } = get();
        const previousItems = [...items];

        // Optimistically update local state
        set({ items: items.filter(item => item.productId !== productId) });

        // If user is logged in, sync to database
        if (userId) {
          try {
            const { error } = await supabase
              .from('wishlists')
              .delete()
              .eq('user_id', userId)
              .eq('product_id', productId);

            if (error) {
              console.error('Failed to remove from wishlist:', error);
              // Rollback on error
              set({ items: previousItems });
            }
          } catch (error) {
            console.error('Failed to remove from wishlist:', error);
            set({ items: previousItems });
          }
        }
      },

      isInWishlist: (productId) => {
        return get().items.some(item => item.productId === productId);
      },

      syncWithDatabase: async () => {
        const { userId, items: localItems } = get();
        if (!userId) return;

        set({ isLoading: true });

        try {
          // Fetch wishlist from database
          const { data, error } = await supabase
            .from('wishlists')
            .select('product_id, variant_id, created_at')
            .eq('user_id', userId);

          if (error) {
            console.error('Failed to sync wishlist:', error);
            set({ isLoading: false });
            return;
          }

          // Merge local items with database items
          const dbItems: WishlistItem[] = (data || []).map(item => ({
            productId: item.product_id,
            variantId: item.variant_id || undefined,
            addedAt: item.created_at,
          }));

          // Find local items not in database and add them
          const localOnlyItems = localItems.filter(
            localItem => !dbItems.some(dbItem => dbItem.productId === localItem.productId)
          );

          // Add local-only items to database
          for (const item of localOnlyItems) {
            await supabase
              .from('wishlists')
              .insert({
                user_id: userId,
                product_id: item.productId,
                variant_id: item.variantId,
              })
              .select();
          }

          // Merge both lists (database takes precedence for duplicates)
          const mergedItems = [...dbItems];
          for (const localItem of localOnlyItems) {
            if (!mergedItems.some(item => item.productId === localItem.productId)) {
              mergedItems.push(localItem);
            }
          }

          set({ items: mergedItems, isLoading: false });
        } catch (error) {
          console.error('Failed to sync wishlist:', error);
          set({ isLoading: false });
        }
      },

      clearWishlist: () => {
        set({ items: [], userId: null });
      },

      getTotalItems: () => {
        return get().items.length;
      },
    }),
    {
      name: 'om-fashion-wishlist',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);