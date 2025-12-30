
-- Create promotional_banners table for hero slider management
CREATE TABLE public.promotional_banners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT,
  image_url TEXT NOT NULL,
  link TEXT DEFAULT '/',
  cta_text TEXT DEFAULT 'Shop Now',
  position INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  bg_gradient TEXT,
  text_position TEXT DEFAULT 'left' CHECK (text_position IN ('left', 'right')),
  is_full_bg BOOLEAN DEFAULT false,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create product_videos table for Watch to Buy section
CREATE TABLE public.product_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT,
  thumbnail_url TEXT,
  shopify_product_id TEXT,
  position INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create navigation_categories table for category management
CREATE TABLE public.navigation_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  shopify_tag TEXT,
  icon TEXT,
  header_image TEXT,
  position INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  parent_id UUID REFERENCES public.navigation_categories(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.promotional_banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.navigation_categories ENABLE ROW LEVEL SECURITY;

-- Promotional banners policies
CREATE POLICY "Admins can manage banners"
  ON public.promotional_banners FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can view active banners"
  ON public.promotional_banners FOR SELECT
  USING (is_active = true AND (start_date IS NULL OR start_date <= now()) AND (end_date IS NULL OR end_date >= now()));

-- Product videos policies
CREATE POLICY "Admins can manage videos"
  ON public.product_videos FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can view active videos"
  ON public.product_videos FOR SELECT
  USING (is_active = true);

-- Navigation categories policies
CREATE POLICY "Admins can manage categories"
  ON public.navigation_categories FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can view visible categories"
  ON public.navigation_categories FOR SELECT
  USING (is_visible = true);

-- Create triggers for updated_at
CREATE TRIGGER update_promotional_banners_updated_at
  BEFORE UPDATE ON public.promotional_banners
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_product_videos_updated_at
  BEFORE UPDATE ON public.product_videos
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_navigation_categories_updated_at
  BEFORE UPDATE ON public.navigation_categories
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
