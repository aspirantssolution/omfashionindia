import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SHOPIFY_STORE_DOMAIN = 'lovable-project-i62y1.myshopify.com';
const SHOPIFY_API_VERSION = '2025-01';

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const SHOPIFY_ACCESS_TOKEN = Deno.env.get('SHOPIFY_ACCESS_TOKEN');
    if (!SHOPIFY_ACCESS_TOKEN) {
      console.error('SHOPIFY_ACCESS_TOKEN not configured');
      return new Response(
        JSON.stringify({ error: 'Shopify Admin API token not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { action, productId, productData } = await req.json();
    console.log('Shopify Admin action:', action, 'productId:', productId);

    const adminUrl = `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}`;

    if (action === 'create') {
      // Create new product
      const response = await fetch(`${adminUrl}/products.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': SHOPIFY_ACCESS_TOKEN,
        },
        body: JSON.stringify({ product: productData }),
      });

      const data = await response.json();
      console.log('Create product response:', response.status, JSON.stringify(data));

      if (!response.ok) {
        return new Response(
          JSON.stringify({ error: data.errors || 'Failed to create product' }),
          { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ success: true, product: data.product }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'update') {
      if (!productId) {
        return new Response(
          JSON.stringify({ error: 'Product ID required for update' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      // Extract numeric ID from GraphQL ID if needed
      const numericId = productId.includes('/') 
        ? productId.split('/').pop() 
        : productId;

      const response = await fetch(`${adminUrl}/products/${numericId}.json`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': SHOPIFY_ACCESS_TOKEN,
        },
        body: JSON.stringify({ product: { id: numericId, ...productData } }),
      });

      const data = await response.json();
      console.log('Update product response:', response.status, JSON.stringify(data));

      if (!response.ok) {
        return new Response(
          JSON.stringify({ error: data.errors || 'Failed to update product' }),
          { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ success: true, product: data.product }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'delete') {
      if (!productId) {
        return new Response(
          JSON.stringify({ error: 'Product ID required for delete' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const numericId = productId.includes('/') 
        ? productId.split('/').pop() 
        : productId;

      const response = await fetch(`${adminUrl}/products/${numericId}.json`, {
        method: 'DELETE',
        headers: {
          'X-Shopify-Access-Token': SHOPIFY_ACCESS_TOKEN,
        },
      });

      if (!response.ok) {
        const data = await response.json();
        return new Response(
          JSON.stringify({ error: data.errors || 'Failed to delete product' }),
          { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ success: true }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ error: 'Invalid action' }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Shopify admin error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
