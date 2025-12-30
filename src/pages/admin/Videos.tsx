import { useState, useEffect } from "react";
import { useProductVideos, ProductVideo } from "@/hooks/useProductVideos";
import { fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, GripVertical, Video, Eye, EyeOff, Link as LinkIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type VideoFormData = {
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string;
  shopify_product_id: string;
  is_active: boolean;
};

const defaultFormData: VideoFormData = {
  title: "",
  description: "",
  video_url: "",
  thumbnail_url: "",
  shopify_product_id: "",
  is_active: true,
};

const Videos = () => {
  const { videos, isLoading, createVideo, updateVideo, deleteVideo } = useProductVideos();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<ProductVideo | null>(null);
  const [formData, setFormData] = useState<VideoFormData>(defaultFormData);
  const [isUploading, setIsUploading] = useState(false);
  const [products, setProducts] = useState<ShopifyProduct[]>([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts(50);
        setProducts(data || []);
      } catch (error) {
        console.error("Error loading products:", error);
      }
    };
    loadProducts();
  }, []);

  const handleOpenDialog = (video?: ProductVideo) => {
    if (video) {
      setEditingVideo(video);
      setFormData({
        title: video.title,
        description: video.description || "",
        video_url: video.video_url || "",
        thumbnail_url: video.thumbnail_url || "",
        shopify_product_id: video.shopify_product_id || "",
        is_active: video.is_active,
      });
    } else {
      setEditingVideo(null);
      setFormData(defaultFormData);
    }
    setIsDialogOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "video" | "thumbnail") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${type}-${Date.now()}.${fileExt}`;
      const filePath = `videos/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("product-images")
        .getPublicUrl(filePath);

      if (type === "video") {
        setFormData({ ...formData, video_url: publicUrl });
      } else {
        setFormData({ ...formData, thumbnail_url: publicUrl });
      }
      toast.success(`${type === "video" ? "Video" : "Thumbnail"} uploaded successfully`);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(`Failed to upload ${type}`);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const videoData = {
        title: formData.title,
        description: formData.description || null,
        video_url: formData.video_url || null,
        thumbnail_url: formData.thumbnail_url || null,
        shopify_product_id: formData.shopify_product_id || null,
        is_active: formData.is_active,
        position: editingVideo?.position ?? videos.length,
      };

      if (editingVideo) {
        await updateVideo(editingVideo.id, videoData);
        toast.success("Video updated successfully");
      } else {
        await createVideo(videoData);
        toast.success("Video created successfully");
      }
      
      setIsDialogOpen(false);
      setFormData(defaultFormData);
      setEditingVideo(null);
    } catch (error) {
      console.error("Error saving video:", error);
      toast.error("Failed to save video");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this video?")) return;
    
    try {
      await deleteVideo(id);
      toast.success("Video deleted successfully");
    } catch (error) {
      console.error("Error deleting video:", error);
      toast.error("Failed to delete video");
    }
  };

  const handleToggleActive = async (video: ProductVideo) => {
    try {
      await updateVideo(video.id, { is_active: !video.is_active });
      toast.success(video.is_active ? "Video hidden" : "Video visible");
    } catch (error) {
      console.error("Error toggling video:", error);
      toast.error("Failed to update video");
    }
  };

  const getLinkedProductName = (productId: string | null) => {
    if (!productId) return null;
    const product = products.find(p => p.node.id === productId);
    return product?.node.title || productId;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Video Content</h1>
          <p className="text-muted-foreground">Manage videos for the "Watch to Buy" section</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="h-4 w-4 mr-2" />
              Add Video
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingVideo ? "Edit Video" : "Add New Video"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Product Showcase Video"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the video content..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Video File or URL</Label>
                <div className="space-y-2">
                  <Input
                    type="file"
                    accept="video/*"
                    onChange={(e) => handleFileUpload(e, "video")}
                    disabled={isUploading}
                  />
                  <p className="text-xs text-muted-foreground">
                    Or paste a video URL (YouTube, Vimeo, etc.):
                  </p>
                  <Input
                    value={formData.video_url}
                    onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                    placeholder="https://youtube.com/watch?v=..."
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Thumbnail Image</Label>
                <div className="flex gap-4 items-start">
                  {formData.thumbnail_url && (
                    <img 
                      src={formData.thumbnail_url} 
                      alt="Preview" 
                      className="w-32 h-20 object-cover rounded border"
                    />
                  )}
                  <div className="flex-1 space-y-2">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, "thumbnail")}
                      disabled={isUploading}
                    />
                    <Input
                      value={formData.thumbnail_url}
                      onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Link to Product (Optional)</Label>
                <Select
                  value={formData.shopify_product_id}
                  onValueChange={(value) => setFormData({ ...formData, shopify_product_id: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a product to link" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">No linked product</SelectItem>
                    {products.map((product) => (
                      <SelectItem key={product.node.id} value={product.node.id}>
                        {product.node.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                />
                <Label htmlFor="is_active">Active</Label>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={!formData.title}>
                  {editingVideo ? "Update Video" : "Add Video"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Video Library</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading videos...</div>
          ) : videos.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Video className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No videos yet. Add your first video to get started.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>Preview</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Linked Product</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {videos.map((video) => (
                  <TableRow key={video.id}>
                    <TableCell>
                      <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                    </TableCell>
                    <TableCell>
                      {video.thumbnail_url ? (
                        <img 
                          src={video.thumbnail_url} 
                          alt={video.title}
                          className="w-24 h-14 object-cover rounded"
                        />
                      ) : (
                        <div className="w-24 h-14 bg-muted rounded flex items-center justify-center">
                          <Video className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{video.title}</p>
                        {video.description && (
                          <p className="text-sm text-muted-foreground line-clamp-1">{video.description}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {video.shopify_product_id ? (
                        <div className="flex items-center gap-1">
                          <LinkIcon className="h-3 w-3" />
                          <span className="text-sm">{getLinkedProductName(video.shopify_product_id)}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">None</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={video.is_active ? "default" : "secondary"}>
                        {video.is_active ? "Active" : "Hidden"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleActive(video)}
                        >
                          {video.is_active ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenDialog(video)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(video.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Videos;
