import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface NavigationCategory {
  id: string;
  name: string;
  slug: string;
  shopify_tag: string | null;
  icon: string | null;
  header_image: string | null;
  position: number;
  is_visible: boolean;
  parent_id: string | null;
  created_at: string;
  updated_at: string;
}

export function useNavigationCategories() {
  const [categories, setCategories] = useState<NavigationCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("navigation_categories")
        .select("*")
        .order("position", { ascending: true });

      if (error) throw error;
      setCategories((data as NavigationCategory[]) || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch categories");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const createCategory = async (category: Omit<NavigationCategory, "id" | "created_at" | "updated_at">) => {
    const { data, error } = await supabase
      .from("navigation_categories")
      .insert(category)
      .select()
      .single();

    if (error) throw error;
    await fetchCategories();
    return data;
  };

  const updateCategory = async (id: string, updates: Partial<NavigationCategory>) => {
    const { error } = await supabase
      .from("navigation_categories")
      .update(updates)
      .eq("id", id);

    if (error) throw error;
    await fetchCategories();
  };

  const deleteCategory = async (id: string) => {
    const { error } = await supabase
      .from("navigation_categories")
      .delete()
      .eq("id", id);

    if (error) throw error;
    await fetchCategories();
  };

  const reorderCategories = async (orderedIds: string[]) => {
    const updates = orderedIds.map((id, index) => ({
      id,
      position: index,
    }));

    for (const update of updates) {
      await supabase
        .from("navigation_categories")
        .update({ position: update.position })
        .eq("id", update.id);
    }

    await fetchCategories();
  };

  return {
    categories,
    isLoading,
    error,
    createCategory,
    updateCategory,
    deleteCategory,
    reorderCategories,
    refetch: fetchCategories,
  };
}
