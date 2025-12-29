-- Create store_settings table for dynamic admin settings
CREATE TABLE public.store_settings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  key text NOT NULL UNIQUE,
  value text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;

-- Only admins can view settings
CREATE POLICY "Admins can view settings"
ON public.store_settings
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can manage settings
CREATE POLICY "Admins can manage settings"
ON public.store_settings
FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_store_settings_updated_at
BEFORE UPDATE ON public.store_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default settings
INSERT INTO public.store_settings (key, value) VALUES
  ('store_name', 'OM Fashions'),
  ('store_description', 'Discover the finest ethnic wear collection'),
  ('contact_email', 'omfashion@omfashion.com'),
  ('contact_phone', '+91 9876543210'),
  ('email_notifications', 'true'),
  ('order_alerts', 'true'),
  ('low_stock_alerts', 'true');