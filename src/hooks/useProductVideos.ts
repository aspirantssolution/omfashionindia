import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface ProductVideo {
  id: string;
  title: string;
  description: string | null;
  video_url: string | null;
  thumbnail_url: string | null;
  shopify_product_id: string | null;
  position: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export function useProductVideos() {
  const [videos, setVideos] = useState<ProductVideo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVideos = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("product_videos")
        .select("*")
        .order("position", { ascending: true });

      if (error) throw error;
      setVideos((data as ProductVideo[]) || []);
    } catch (err) {
      console.error("Error fetching videos:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch videos");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const createVideo = async (video: Omit<ProductVideo, "id" | "created_at" | "updated_at">) => {
    const { data, error } = await supabase
      .from("product_videos")
      .insert(video)
      .select()
      .single();

    if (error) throw error;
    await fetchVideos();
    return data;
  };

  const updateVideo = async (id: string, updates: Partial<ProductVideo>) => {
    const { error } = await supabase
      .from("product_videos")
      .update(updates)
      .eq("id", id);

    if (error) throw error;
    await fetchVideos();
  };

  const deleteVideo = async (id: string) => {
    const { error } = await supabase
      .from("product_videos")
      .delete()
      .eq("id", id);

    if (error) throw error;
    await fetchVideos();
  };

  const reorderVideos = async (orderedIds: string[]) => {
    const updates = orderedIds.map((id, index) => ({
      id,
      position: index,
    }));

    for (const update of updates) {
      await supabase
        .from("product_videos")
        .update({ position: update.position })
        .eq("id", update.id);
    }

    await fetchVideos();
  };

  return {
    videos,
    isLoading,
    error,
    createVideo,
    updateVideo,
    deleteVideo,
    reorderVideos,
    refetch: fetchVideos,
  };
}
