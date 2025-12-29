import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { Save, Store, Bell, Palette, Globe, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface StoreSettings {
  store_name: string;
  store_description: string;
  contact_email: string;
  contact_phone: string;
  email_notifications: boolean;
  order_alerts: boolean;
  low_stock_alerts: boolean;
}

const Settings = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  
  // Store settings
  const [settings, setSettings] = useState<StoreSettings>({
    store_name: '',
    store_description: '',
    contact_email: '',
    contact_phone: '',
    email_notifications: true,
    order_alerts: true,
    low_stock_alerts: true,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('store_settings')
        .select('key, value');
      
      if (error) {
        console.error('Error loading settings:', error);
        toast.error('Failed to load settings');
        return;
      }
      
      if (data) {
        const settingsMap: Record<string, string> = {};
        data.forEach(row => {
          settingsMap[row.key] = row.value || '';
        });
        
        setSettings({
          store_name: settingsMap.store_name || '',
          store_description: settingsMap.store_description || '',
          contact_email: settingsMap.contact_email || '',
          contact_phone: settingsMap.contact_phone || '',
          email_notifications: settingsMap.email_notifications === 'true',
          order_alerts: settingsMap.order_alerts === 'true',
          low_stock_alerts: settingsMap.low_stock_alerts === 'true',
        });
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updates = [
        { key: 'store_name', value: settings.store_name },
        { key: 'store_description', value: settings.store_description },
        { key: 'contact_email', value: settings.contact_email },
        { key: 'contact_phone', value: settings.contact_phone },
        { key: 'email_notifications', value: settings.email_notifications.toString() },
        { key: 'order_alerts', value: settings.order_alerts.toString() },
        { key: 'low_stock_alerts', value: settings.low_stock_alerts.toString() },
      ];
      
      for (const update of updates) {
        const { error } = await supabase
          .from('store_settings')
          .update({ value: update.value })
          .eq('key', update.key);
        
        if (error) {
          console.error(`Error updating ${update.key}:`, error);
          throw error;
        }
      }
      
      toast.success('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const updateSetting = (key: keyof StoreSettings, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  if (isLoading) {
    return (
      <div className="p-6 lg:p-8 space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-32 mb-2" />
            <Skeleton className="h-4 w-48" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-serif font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your store settings</p>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>

      {/* Store Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Store className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Store Information</CardTitle>
              <CardDescription>Basic details about your store</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="storeName">Store Name</Label>
              <Input
                id="storeName"
                value={settings.store_name}
                onChange={(e) => updateSetting('store_name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={settings.contact_email}
                onChange={(e) => updateSetting('contact_email', e.target.value)}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="storeDescription">Store Description</Label>
            <Textarea
              id="storeDescription"
              value={settings.store_description}
              onChange={(e) => updateSetting('store_description', e.target.value)}
              rows={3}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="contactPhone">Contact Phone</Label>
            <Input
              id="contactPhone"
              value={settings.contact_phone}
              onChange={(e) => updateSetting('contact_phone', e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Bell className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Configure how you receive updates</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive updates via email</p>
            </div>
            <Switch 
              checked={settings.email_notifications} 
              onCheckedChange={(checked) => updateSetting('email_notifications', checked)} 
            />
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Order Alerts</p>
              <p className="text-sm text-muted-foreground">Get notified when new orders come in</p>
            </div>
            <Switch 
              checked={settings.order_alerts} 
              onCheckedChange={(checked) => updateSetting('order_alerts', checked)} 
            />
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Low Stock Alerts</p>
              <p className="text-sm text-muted-foreground">Get alerts when products are running low</p>
            </div>
            <Switch 
              checked={settings.low_stock_alerts} 
              onCheckedChange={(checked) => updateSetting('low_stock_alerts', checked)} 
            />
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Palette className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize your store's look</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Theme customization options coming soon. Your store currently uses the default elegant theme.
          </p>
        </CardContent>
      </Card>

      {/* Domain */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Domain</CardTitle>
              <CardDescription>Manage your store's domain settings</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Domain settings are managed through your hosting provider. Contact support for custom domain setup.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;