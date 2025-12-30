import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface PromotionalBanner {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  link: string;
  cta_text: string;
  position: number;
  is_active: boolean;
  bg_gradient: string | null;
  text_position: "left" | "right";
  is_full_bg: boolean;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
  updated_at: string;
}

export function usePromotionalBanners() {
  const [banners, setBanners] = useState<PromotionalBanner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBanners = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("promotional_banners")
        .select("*")
        .order("position", { ascending: true });

      if (error) throw error;
      setBanners((data as PromotionalBanner[]) || []);
    } catch (err) {
      console.error("Error fetching banners:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch banners");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const createBanner = async (banner: Omit<PromotionalBanner, "id" | "created_at" | "updated_at">) => {
    const { data, error } = await supabase
      .from("promotional_banners")
      .insert(banner)
      .select()
      .single();

    if (error) throw error;
    await fetchBanners();
    return data;
  };

  const updateBanner = async (id: string, updates: Partial<PromotionalBanner>) => {
    const { error } = await supabase
      .from("promotional_banners")
      .update(updates)
      .eq("id", id);

    if (error) throw error;
    await fetchBanners();
  };

  const deleteBanner = async (id: string) => {
    const { error } = await supabase
      .from("promotional_banners")
      .delete()
      .eq("id", id);

    if (error) throw error;
    await fetchBanners();
  };

  const reorderBanners = async (orderedIds: string[]) => {
    const updates = orderedIds.map((id, index) => ({
      id,
      position: index,
    }));

    for (const update of updates) {
      await supabase
        .from("promotional_banners")
        .update({ position: update.position })
        .eq("id", update.id);
    }

    await fetchBanners();
  };

  return {
    banners,
    isLoading,
    error,
    createBanner,
    updateBanner,
    deleteBanner,
    reorderBanners,
    refetch: fetchBanners,
  };
}
