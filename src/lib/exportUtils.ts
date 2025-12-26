// Utility functions for database export

export const downloadAsFile = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const convertToCSV = <T extends Record<string, unknown>>(data: T[]): string => {
  if (data.length === 0) return '';
  
  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        if (value === null || value === undefined) return '';
        if (typeof value === 'object') return `"${JSON.stringify(value).replace(/"/g, '""')}"`;
        if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return String(value);
      }).join(',')
    )
  ];
  
  return csvRows.join('\n');
};

export const generateDatabaseSchema = (): string => {
  return `-- ===============================================
-- OM Fashions Database Schema
-- Generated: ${new Date().toISOString()}
-- ===============================================

-- 1. Create app_role enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- ===============================================
-- 2. Create profiles table
-- ===============================================
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  email TEXT,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- ===============================================
-- 3. Create user_roles table
-- ===============================================
CREATE TABLE public.user_roles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  role app_role NOT NULL DEFAULT 'user'::app_role,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- ===============================================
-- 4. Create orders table
-- ===============================================
CREATE TABLE public.orders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  order_number TEXT NOT NULL,
  email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'::text,
  total_amount NUMERIC,
  currency TEXT DEFAULT 'INR'::text,
  shipping_address JSONB,
  line_items JSONB,
  tracking_number TEXT,
  tracking_url TEXT,
  notes TEXT,
  shopify_order_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on orders
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- ===============================================
-- 5. Create security definer function for role checking
-- ===============================================
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- ===============================================
-- 6. Create function to handle new user signup
-- ===============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data ->> 'full_name');
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  RETURN NEW;
END;
$$;

-- ===============================================
-- 7. Create trigger for new user signup
-- ===============================================
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ===============================================
-- 8. Create function to update timestamps
-- ===============================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ===============================================
-- 9. RLS Policies for profiles table
-- ===============================================
CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = user_id);

-- ===============================================
-- 10. RLS Policies for user_roles table
-- ===============================================
CREATE POLICY "Admins can manage all roles"
  ON public.user_roles FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

-- ===============================================
-- 11. RLS Policies for orders table
-- ===============================================
CREATE POLICY "Admins can view all orders"
  ON public.orders FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage all orders"
  ON public.orders FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Users can view their own orders"
  ON public.orders FOR SELECT
  USING ((auth.uid() = user_id) OR (email = (SELECT users.email FROM auth.users WHERE users.id = auth.uid())::text));

CREATE POLICY "Anyone can insert orders"
  ON public.orders FOR INSERT
  WITH CHECK (true);

-- ===============================================
-- 12. Create storage bucket for product images
-- ===============================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for product images
CREATE POLICY "Product images are publicly accessible"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images');

CREATE POLICY "Admins can upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'product-images' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update product images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'product-images' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete product images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'product-images' AND has_role(auth.uid(), 'admin'::app_role));

-- ===============================================
-- END OF SCHEMA
-- ===============================================
`;
};

export const generateSetupGuide = (): string => {
  return `# OM Fashions - Database Setup Guide

## Overview
This guide will help you set up the OM Fashions database on your own Supabase project or any PostgreSQL-compatible database.

---

## Prerequisites
- A Supabase account (free tier works)
- Node.js 18+ installed
- npm or bun package manager

---

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in project details:
   - **Name**: OM Fashions (or your preferred name)
   - **Database Password**: Choose a strong password
   - **Region**: Select closest to your users
4. Click "Create new project" and wait for setup

---

## Step 2: Import Database Schema

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** in the sidebar
3. Click "New Query"
4. Paste the contents of \`database-schema.sql\`
5. Click "Run" to execute

---

## Step 3: Import Data (Optional)

### Import via Supabase Dashboard:
1. Go to **Table Editor** in sidebar
2. Select each table (profiles, orders, user_roles)
3. Click the "Insert" dropdown → "Import data from CSV"
4. Upload the corresponding CSV file

### Import via SQL:
\`\`\`sql
-- Example: Insert data manually
INSERT INTO public.profiles (user_id, email, full_name)
VALUES ('your-user-uuid', 'email@example.com', 'John Doe');
\`\`\`

---

## Step 4: Configure Authentication

1. Go to **Authentication** → **Providers**
2. Enable Email provider
3. Go to **Authentication** → **Settings**
4. Enable "Auto-confirm email signups" for development
5. Configure email templates if needed

---

## Step 5: Create Admin User

1. Sign up a new user through your app or Supabase Auth dashboard
2. Run this SQL to make them admin:

\`\`\`sql
INSERT INTO public.user_roles (user_id, role)
VALUES ('the-user-uuid-here', 'admin');
\`\`\`

---

## Step 6: Configure Environment Variables

Create a \`.env\` file in your project root:

\`\`\`env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key-here
VITE_SUPABASE_PROJECT_ID=your-project-id

# Shopify Configuration (required for product sync)
SHOPIFY_ACCESS_TOKEN=your-shopify-admin-token
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-storefront-token
\`\`\`

### Finding Supabase Credentials:
1. Go to **Settings** → **API** in Supabase dashboard
2. Copy "Project URL" for VITE_SUPABASE_URL
3. Copy "anon public" key for VITE_SUPABASE_PUBLISHABLE_KEY

---

## Step 7: Deploy Edge Functions

If using Supabase Edge Functions:

1. Install Supabase CLI:
\`\`\`bash
npm install -g supabase
\`\`\`

2. Login and link project:
\`\`\`bash
supabase login
supabase link --project-ref your-project-id
\`\`\`

3. Deploy functions:
\`\`\`bash
supabase functions deploy shopify-admin
\`\`\`

4. Set secrets:
\`\`\`bash
supabase secrets set SHOPIFY_ACCESS_TOKEN=your-token
supabase secrets set SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-token
\`\`\`

---

## Step 8: Deploy Frontend

### Option A: Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Option B: Netlify
1. Push code to GitHub
2. Import project in Netlify
3. Add environment variables
4. Deploy

### Option C: Self-hosted
\`\`\`bash
npm install
npm run build
# Serve the 'dist' folder with any static file server
\`\`\`

---

## Database Schema Overview

### Tables

| Table | Purpose |
|-------|---------|
| profiles | User profile information |
| user_roles | User roles (admin, moderator, user) |
| orders | Customer orders from Shopify |

### Security
- Row Level Security (RLS) is enabled on all tables
- Admin users can view/manage all data
- Regular users can only see their own data

---

## Troubleshooting

### Common Issues:

1. **"new row violates row-level security policy"**
   - Ensure user is logged in before inserting data
   - Check that user_id column is set correctly

2. **"permission denied for table"**
   - Run the RLS policies from the schema file
   - Verify the has_role function exists

3. **Edge function errors**
   - Check function logs in Supabase dashboard
   - Verify all secrets are set correctly

---

## Support

For questions or issues, contact the development team.

---

*Generated by OM Fashions Export Tool*
`;
};
