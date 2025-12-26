import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Download, 
  Database, 
  FileText, 
  Users, 
  ShoppingCart, 
  Shield,
  CheckCircle,
  Loader2,
  FileCode,
  BookOpen
} from 'lucide-react';
import { toast } from 'sonner';
import { 
  downloadAsFile, 
  convertToCSV, 
  generateDatabaseSchema, 
  generateSetupGuide 
} from '@/lib/exportUtils';

const ExportData = () => {
  const [loading, setLoading] = useState<string | null>(null);

  const handleDownloadSchema = () => {
    setLoading('schema');
    try {
      const schema = generateDatabaseSchema();
      downloadAsFile(schema, 'database-schema.sql', 'text/sql');
      toast.success('Database schema downloaded successfully');
    } catch (error) {
      toast.error('Failed to download schema');
      console.error(error);
    } finally {
      setLoading(null);
    }
  };

  const handleDownloadSetupGuide = () => {
    setLoading('guide');
    try {
      const guide = generateSetupGuide();
      downloadAsFile(guide, 'setup-guide.md', 'text/markdown');
      toast.success('Setup guide downloaded successfully');
    } catch (error) {
      toast.error('Failed to download guide');
      console.error(error);
    } finally {
      setLoading(null);
    }
  };

  const handleExportProfiles = async () => {
    setLoading('profiles');
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      if (!data || data.length === 0) {
        toast.info('No profiles to export');
        return;
      }
      
      const csv = convertToCSV(data);
      downloadAsFile(csv, 'profiles.csv', 'text/csv');
      toast.success(`Exported ${data.length} profiles`);
    } catch (error) {
      toast.error('Failed to export profiles');
      console.error(error);
    } finally {
      setLoading(null);
    }
  };

  const handleExportOrders = async () => {
    setLoading('orders');
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      if (!data || data.length === 0) {
        toast.info('No orders to export');
        return;
      }
      
      const csv = convertToCSV(data);
      downloadAsFile(csv, 'orders.csv', 'text/csv');
      toast.success(`Exported ${data.length} orders`);
    } catch (error) {
      toast.error('Failed to export orders');
      console.error(error);
    } finally {
      setLoading(null);
    }
  };

  const handleExportUserRoles = async () => {
    setLoading('roles');
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      if (!data || data.length === 0) {
        toast.info('No user roles to export');
        return;
      }
      
      const csv = convertToCSV(data);
      downloadAsFile(csv, 'user_roles.csv', 'text/csv');
      toast.success(`Exported ${data.length} user roles`);
    } catch (error) {
      toast.error('Failed to export user roles');
      console.error(error);
    } finally {
      setLoading(null);
    }
  };

  const handleDownloadAll = async () => {
    setLoading('all');
    try {
      // Download schema
      const schema = generateDatabaseSchema();
      downloadAsFile(schema, 'database-schema.sql', 'text/sql');
      
      // Download setup guide
      const guide = generateSetupGuide();
      downloadAsFile(guide, 'setup-guide.md', 'text/markdown');
      
      // Export all tables
      const [profilesRes, ordersRes, rolesRes] = await Promise.all([
        supabase.from('profiles').select('*'),
        supabase.from('orders').select('*'),
        supabase.from('user_roles').select('*')
      ]);
      
      if (profilesRes.data && profilesRes.data.length > 0) {
        downloadAsFile(convertToCSV(profilesRes.data), 'profiles.csv', 'text/csv');
      }
      
      if (ordersRes.data && ordersRes.data.length > 0) {
        downloadAsFile(convertToCSV(ordersRes.data), 'orders.csv', 'text/csv');
      }
      
      if (rolesRes.data && rolesRes.data.length > 0) {
        downloadAsFile(convertToCSV(rolesRes.data), 'user_roles.csv', 'text/csv');
      }
      
      toast.success('All files downloaded successfully');
    } catch (error) {
      toast.error('Failed to download all files');
      console.error(error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-serif font-bold">Export Database</h1>
        <p className="text-muted-foreground mt-2">
          Download your database schema, data, and setup instructions for hosting elsewhere.
        </p>
      </div>

      {/* Quick Download All */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Complete Export Package
              </CardTitle>
              <CardDescription className="mt-2">
                Download all files at once: schema, data, and setup guide
              </CardDescription>
            </div>
            <Button 
              size="lg" 
              onClick={handleDownloadAll}
              disabled={loading !== null}
            >
              {loading === 'all' ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Download className="h-4 w-4 mr-2" />
              )}
              Download All
            </Button>
          </div>
        </CardHeader>
      </Card>

      <Separator />

      {/* Schema & Documentation */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCode className="h-5 w-5 text-blue-500" />
              Database Schema
            </CardTitle>
            <CardDescription>
              Complete SQL schema with tables, RLS policies, functions, and triggers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Tables</Badge>
              <Badge variant="secondary">RLS Policies</Badge>
              <Badge variant="secondary">Functions</Badge>
              <Badge variant="secondary">Triggers</Badge>
              <Badge variant="secondary">Storage</Badge>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                profiles table
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                user_roles table
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                orders table
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Security functions
              </div>
            </div>
            <Button 
              className="w-full" 
              variant="outline"
              onClick={handleDownloadSchema}
              disabled={loading !== null}
            >
              {loading === 'schema' ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Database className="h-4 w-4 mr-2" />
              )}
              Download Schema (.sql)
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-purple-500" />
              Setup Guide
            </CardTitle>
            <CardDescription>
              Step-by-step instructions for hosting on your own infrastructure
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Supabase Setup</Badge>
              <Badge variant="secondary">Environment Vars</Badge>
              <Badge variant="secondary">Deployment</Badge>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Project creation steps
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Auth configuration
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Edge function deployment
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Vercel/Netlify deployment
              </div>
            </div>
            <Button 
              className="w-full" 
              variant="outline"
              onClick={handleDownloadSetupGuide}
              disabled={loading !== null}
            >
              {loading === 'guide' ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <FileText className="h-4 w-4 mr-2" />
              )}
              Download Guide (.md)
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Data Export */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Export Data (CSV)</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="h-4 w-4 text-green-500" />
                Profiles
              </CardTitle>
              <CardDescription>Customer profile information</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full" 
                variant="outline" 
                size="sm"
                onClick={handleExportProfiles}
                disabled={loading !== null}
              >
                {loading === 'profiles' ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Export CSV
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <ShoppingCart className="h-4 w-4 text-orange-500" />
                Orders
              </CardTitle>
              <CardDescription>Order history and details</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full" 
                variant="outline" 
                size="sm"
                onClick={handleExportOrders}
                disabled={loading !== null}
              >
                {loading === 'orders' ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Export CSV
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Shield className="h-4 w-4 text-red-500" />
                User Roles
              </CardTitle>
              <CardDescription>Admin and user permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full" 
                variant="outline" 
                size="sm"
                onClick={handleExportUserRoles}
                disabled={loading !== null}
              >
                {loading === 'roles' ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 mr-2" />
                )}
                Export CSV
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Instructions */}
      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="text-lg">How to Use These Files</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <div className="flex gap-3">
            <span className="font-mono text-primary">1.</span>
            <span>Create a new Supabase project at supabase.com</span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-primary">2.</span>
            <span>Go to SQL Editor and run the <code className="bg-background px-1 rounded">database-schema.sql</code> file</span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-primary">3.</span>
            <span>Import CSV files via Table Editor → Insert → Import from CSV</span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-primary">4.</span>
            <span>Follow the setup guide for environment variables and deployment</span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-primary">5.</span>
            <span>Download the frontend code from Lovable Settings → Export</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExportData;
