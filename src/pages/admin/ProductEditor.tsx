import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, 
  Upload, 
  X, 
  GripVertical,
  Loader2,
  Save,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { toast } from 'sonner';
import { fetchProductByHandle } from '@/lib/shopify';
import { supabase } from '@/integrations/supabase/client';

const SHOPIFY_ADMIN_URL = 'https://admin.shopify.com/store/lovable-project-i62y1';

const categories = [
  { value: 'topwear', label: 'Topwear' },
  { value: 'bottomwear', label: 'Bottomwear' },
  { value: 'drapewear', label: 'Drapewear' },
  { value: 'footwear', label: 'Footwear' },
  { value: 'wedding', label: 'Wedding' },
  { value: 'festive', label: 'Festive' },
  { value: 'elleven', label: 'Elleven' },
  { value: 'sale', label: 'Sale' },
  { value: 'anarkali-gown', label: 'Anarkali Gown' },
  { value: 'gown', label: 'Gown' },
  { value: 'pakistani-suit', label: 'Pakistani Suit' },
  { value: 'sharara', label: 'Sharara' },
  { value: 'suit', label: 'Suit' },
  { value: 'lehenga', label: 'Lehenga' },
  { value: 'bridal-lehenga', label: 'Bridal Lehenga' },
  { value: 'coord-set', label: 'Co-ord Set' },
  { value: 'draped-saree-jacket', label: 'Draped Saree with Jacket' },
  { value: 'indo-western-saree', label: 'Indo-Western Saree' },
];

interface UploadedImage {
  url: string;
  file?: File;
  isNew?: boolean;
}

const ProductEditor = () => {
  const { handle } = useParams();
  const navigate = useNavigate();
  const isEditing = !!handle;
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [productId, setProductId] = useState<string | null>(null);
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [compareAtPrice, setCompareAtPrice] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [sku, setSku] = useState('');
  const [quantity, setQuantity] = useState('');
  const [vendor, setVendor] = useState('OM Fashions');
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
  
  // Variants state
  const [sizes, setSizes] = useState<string[]>(['XS', 'S', 'M', 'L', 'XL']);
  const [colors, setColors] = useState<string[]>([]);

  useEffect(() => {
    if (isEditing && handle) {
      loadProduct();
    }
  }, [handle, isEditing]);

  const loadProduct = async () => {
    if (!handle) return;
    
    setIsLoading(true);
    try {
      const product = await fetchProductByHandle(handle);
      if (product) {
        setProductId(product.id);
        setTitle(product.title);
        setDescription(product.description);
        setPrice(product.priceRange.minVariantPrice.amount);
        
        // Load compare at price if exists
        if (product.compareAtPriceRange?.minVariantPrice?.amount) {
          setCompareAtPrice(product.compareAtPriceRange.minVariantPrice.amount);
        }
        
        // Extract images
        const productImages = product.images?.edges?.map(e => ({
          url: e.node.url,
          isNew: false
        })) || [];
        setImages(productImages);
        
        // Extract options
        const sizeOption = product.options?.find(o => o.name.toLowerCase() === 'size');
        if (sizeOption) setSizes(sizeOption.values);
        
        const colorOption = product.options?.find(o => o.name.toLowerCase() === 'color');
        if (colorOption) setColors(colorOption.values);
      }
    } catch (error) {
      console.error('Error loading product:', error);
      toast.error('Failed to load product');
    } finally {
      setIsLoading(false);
    }
  };

  const uploadImageToStorage = async (file: File): Promise<string | null> => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `products/${fileName}`;
      
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(filePath, file);
      
      if (uploadError) {
        console.error('Upload error:', uploadError);
        return null;
      }
      
      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);
      
      return publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      return null;
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    
    if (images.length + files.length > 4) {
      toast.error('Maximum 4 images allowed');
      return;
    }
    
    const fileArray = Array.from(files);
    setNewImageFiles(prev => [...prev, ...fileArray]);
    
    // Create preview URLs
    const newImages = fileArray.map(file => ({
      url: URL.createObjectURL(file),
      file,
      isNew: true
    }));
    
    setImages(prev => [...prev, ...newImages].slice(0, 4));
    toast.success('Images added for upload');
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = (index: number) => {
    const removedImage = images[index];
    setImages(prev => prev.filter((_, i) => i !== index));
    
    if (removedImage.file) {
      setNewImageFiles(prev => prev.filter(f => f !== removedImage.file));
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error('Product title is required');
      return;
    }
    if (!price) {
      toast.error('Price is required');
      return;
    }
    
    setIsSaving(true);
    
    try {
      // Upload new images to storage first
      const uploadedImageUrls: string[] = [];
      
      for (const img of images) {
        if (img.isNew && img.file) {
          const uploadedUrl = await uploadImageToStorage(img.file);
          if (uploadedUrl) {
            uploadedImageUrls.push(uploadedUrl);
          }
        } else {
          uploadedImageUrls.push(img.url);
        }
      }
      
      // Build product data for Shopify Admin API
      const shopifyProductData: Record<string, unknown> = {
        title,
        body_html: description,
        vendor,
        product_type: category,
        tags: tags,
        variants: sizes.length > 0 
          ? sizes.map((size) => ({
              option1: size,
              price,
              compare_at_price: compareAtPrice || null,
              sku: sku ? `${sku}-${size}` : undefined,
              inventory_management: 'shopify',
              inventory_quantity: parseInt(quantity) || 0,
            }))
          : [{
              price,
              compare_at_price: compareAtPrice || null,
              sku: sku || undefined,
              inventory_management: 'shopify',
              inventory_quantity: parseInt(quantity) || 0,
            }],
      };

      // Add options if sizes exist
      if (sizes.length > 0) {
        shopifyProductData.options = [{ name: 'Size', values: sizes }];
      }

      // Add images if any
      if (uploadedImageUrls.length > 0) {
        shopifyProductData.images = uploadedImageUrls.map(url => ({ src: url }));
      }

      // Call edge function to sync with Shopify
      const { data, error } = await supabase.functions.invoke('shopify-admin', {
        body: {
          action: isEditing ? 'update' : 'create',
          productId: productId,
          productData: shopifyProductData,
        },
      });

      if (error) {
        console.error('Shopify sync error:', error);
        throw new Error(error.message || 'Failed to sync with Shopify');
      }

      if (data?.error) {
        console.error('Shopify API error:', data.error);
        throw new Error(typeof data.error === 'string' ? data.error : JSON.stringify(data.error));
      }

      toast.success(
        isEditing ? 'Product updated & synced to Shopify!' : 'Product created & synced to Shopify!',
        {
          description: 'Changes are now live in both admin panels.',
          action: {
            label: 'View in Shopify',
            onClick: () => window.open(SHOPIFY_ADMIN_URL + '/products', '_blank')
          }
        }
      );
      
      navigate('/admin/products');
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error('Failed to save product', {
        description: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 lg:p-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/admin/products')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl lg:text-3xl font-serif font-bold">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h1>
          <p className="text-muted-foreground">
            {isEditing ? 'Update product details' : 'Create a new product in your store'}
          </p>
        </div>
        <div className="flex gap-2">
          {isEditing && (
            <Button
              variant="outline"
              onClick={() => window.open(`${SHOPIFY_ADMIN_URL}/products`, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Shopify
            </Button>
          )}
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Product
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Product title, description, and key details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Product Title *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Embroidered Silk Kurta"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your product..."
                  rows={5}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="vendor">Vendor</Label>
                <Input
                  id="vendor"
                  value={vendor}
                  onChange={(e) => setVendor(e.target.value)}
                  placeholder="OM Fashions"
                />
              </div>
            </CardContent>
          </Card>

          {/* Images */}
          <Card>
            <CardHeader>
              <CardTitle>Product Images</CardTitle>
              <CardDescription>Upload up to 4 images. First image will be the main image.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <div 
                    key={index} 
                    className="relative aspect-square rounded-lg border-2 border-dashed border-border overflow-hidden group"
                  >
                    <img 
                      src={image.url} 
                      alt={`Product ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button 
                        size="icon" 
                        variant="secondary"
                        className="h-8 w-8"
                      >
                        <GripVertical className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="destructive"
                        className="h-8 w-8"
                        onClick={() => removeImage(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    {index === 0 && (
                      <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                        Main
                      </div>
                    )}
                    {image.isNew && (
                      <div className="absolute top-2 right-2 bg-accent text-accent-foreground text-xs px-2 py-1 rounded">
                        New
                      </div>
                    )}
                  </div>
                ))}
                
                {images.length < 4 && (
                  <label className="aspect-square rounded-lg border-2 border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-foreground">
                    <Upload className="h-8 w-8" />
                    <span className="text-xs text-center">
                      Upload<br />Image
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle>Pricing & Discount</CardTitle>
              <CardDescription>Set your product pricing and discount</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="compareAtPrice">Original Price (MRP) *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                    <Input
                      id="compareAtPrice"
                      type="number"
                      value={compareAtPrice}
                      onChange={(e) => {
                        const mrp = e.target.value;
                        setCompareAtPrice(mrp);
                        // Auto-calculate 25% discount for sale price
                        if (mrp && parseFloat(mrp) > 0) {
                          const discountedPrice = Math.round(parseFloat(mrp) * 0.75);
                          setPrice(discountedPrice.toString());
                        }
                      }}
                      placeholder="0.00"
                      className="pl-8"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">This will show as crossed-out price</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Sale Price *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                    <Input
                      id="price"
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="0.00"
                      className="pl-8"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Final selling price after discount</p>
                </div>
              </div>
              
              {/* Quick Discount Buttons */}
              {compareAtPrice && parseFloat(compareAtPrice) > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-muted-foreground">Apply:</span>
                  {[10, 15, 20, 25, 30, 40, 50].map((discount) => (
                    <Button
                      key={discount}
                      type="button"
                      size="sm"
                      variant={
                        price && compareAtPrice && 
                        Math.round(((parseFloat(compareAtPrice) - parseFloat(price)) / parseFloat(compareAtPrice)) * 100) === discount
                          ? "default"
                          : "outline"
                      }
                      onClick={() => {
                        const discountedPrice = Math.round(parseFloat(compareAtPrice) * (1 - discount / 100));
                        setPrice(discountedPrice.toString());
                      }}
                    >
                      {discount}%
                    </Button>
                  ))}
                </div>
              )}
              
              {/* Discount Preview */}
              {compareAtPrice && price && parseFloat(compareAtPrice) > parseFloat(price) && (
                <div className="p-4 bg-secondary/50 rounded-lg border">
                  <p className="text-sm font-medium mb-2">Price Preview:</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-muted-foreground line-through text-lg">₹{parseFloat(compareAtPrice).toLocaleString('en-IN')}</span>
                    <span className="font-bold text-xl">₹{parseFloat(price).toLocaleString('en-IN')}</span>
                    <span className="text-destructive font-semibold">
                      -{Math.round(((parseFloat(compareAtPrice) - parseFloat(price)) / parseFloat(compareAtPrice)) * 100)}%
                    </span>
                  </div>
                  <p className="text-sm text-destructive font-medium mt-2">
                    (Save - ₹{(parseFloat(compareAtPrice) - parseFloat(price)).toLocaleString('en-IN')})
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Variants */}
          <Card>
            <CardHeader>
              <CardTitle>Variants</CardTitle>
              <CardDescription>Sizes, colors, and other options</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Sizes</Label>
                <div className="flex flex-wrap gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'].map((size) => (
                    <Button
                      key={size}
                      type="button"
                      variant={sizes.includes(size) ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        if (sizes.includes(size)) {
                          setSizes(sizes.filter(s => s !== size));
                        } else {
                          setSizes([...sizes, size]);
                        }
                      }}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <Label htmlFor="newColor">Add Colors</Label>
                <div className="flex gap-2">
                  <Input
                    id="newColor"
                    placeholder="e.g. Maroon, Navy Blue"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const value = (e.target as HTMLInputElement).value.trim();
                        if (value && !colors.includes(value)) {
                          setColors([...colors, value]);
                          (e.target as HTMLInputElement).value = '';
                        }
                      }
                    }}
                  />
                </div>
                {colors.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {colors.map((color) => (
                      <div 
                        key={color}
                        className="flex items-center gap-1 bg-accent px-3 py-1 rounded-full text-sm"
                      >
                        {color}
                        <button onClick={() => setColors(colors.filter(c => c !== color))}>
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Category */}
          <Card>
            <CardHeader>
              <CardTitle>Organization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input
                  id="tags"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="wedding, festive, silk"
                />
                <p className="text-xs text-muted-foreground">Separate with commas</p>
              </div>
            </CardContent>
          </Card>

          {/* Inventory */}
          <Card>
            <CardHeader>
              <CardTitle>Inventory</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="sku">SKU</Label>
                <Input
                  id="sku"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="SKU-001"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="0"
                />
              </div>
            </CardContent>
          </Card>
          
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => window.open(SHOPIFY_ADMIN_URL + '/products', '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Open Shopify Admin
              </Button>
              {isEditing && (
                <Button 
                  variant="destructive" 
                  className="w-full justify-start"
                  onClick={() => {
                    toast.error('Delete functionality requires confirmation', {
                      description: 'Please delete products directly from Shopify Admin for safety.',
                      action: {
                        label: 'Open Shopify',
                        onClick: () => window.open(SHOPIFY_ADMIN_URL + '/products', '_blank')
                      }
                    });
                  }}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Product
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductEditor;