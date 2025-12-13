import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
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
          <Route path="/contact" element={<Contact />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/about" element={<About />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
