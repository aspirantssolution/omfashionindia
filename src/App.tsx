import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import Index from "./pages/Index";
import ProductDetail from "./pages/ProductDetail";
import Collections from "./pages/Collections";
import Sale from "./pages/Sale";
import Wedding from "./pages/Wedding";
import Festive from "./pages/Festive";
import Topwear from "./pages/Topwear";
import Bottomwear from "./pages/Bottomwear";
import Drapewear from "./pages/Drapewear";
import Footwear from "./pages/Footwear";
import Elleven from "./pages/Elleven";
import Orders from "./pages/Orders";
import Contact from "./pages/Contact";
import Lookbook from "./pages/Lookbook";
import About from "./pages/About";
import Shipping from "./pages/Shipping";
import Returns from "./pages/Returns";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import SubcategoryPage from "./pages/SubcategoryPage";
import Wishlist from "./pages/Wishlist";

// Admin pages
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Products from "./pages/admin/Products";
import ProductEditor from "./pages/admin/ProductEditor";
import Inventory from "./pages/admin/Inventory";
import AdminOrders from "./pages/admin/AdminOrders";
import Customers from "./pages/admin/Customers";
import Analytics from "./pages/admin/Analytics";
import Settings from "./pages/admin/Settings";
import ExportData from "./pages/admin/ExportData";
import Banners from "./pages/admin/Banners";
import Videos from "./pages/admin/Videos";
import Categories from "./pages/admin/Categories";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/product/:handle" element={<ProductDetail />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/sale" element={<Sale />} />
            <Route path="/wedding" element={<Wedding />} />
            <Route path="/festive" element={<Festive />} />
            <Route path="/topwear" element={<Topwear />} />
            <Route path="/bottomwear" element={<Bottomwear />} />
            <Route path="/drapewear" element={<Drapewear />} />
            <Route path="/footwear" element={<Footwear />} />
            <Route path="/elleven" element={<Elleven />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/lookbook" element={<Lookbook />} />
            <Route path="/about" element={<About />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/returns" element={<Returns />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            
            {/* Subcategory routes */}
            <Route path="/:category/:subcategory" element={<SubcategoryPage />} />

            {/* Admin routes - protected and require admin role */}
            <Route path="/admin" element={
              <ProtectedRoute requireAdmin>
                <AdminLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Dashboard />} />
              <Route path="products" element={<Products />} />
              <Route path="products/new" element={<ProductEditor />} />
              <Route path="products/edit/:handle" element={<ProductEditor />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="customers" element={<Customers />} />
              <Route path="banners" element={<Banners />} />
              <Route path="videos" element={<Videos />} />
              <Route path="categories" element={<Categories />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="export" element={<ExportData />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
