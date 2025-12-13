import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Package, Search, ArrowRight } from "lucide-react";
import { useState } from "react";

const Orders = () => {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Order tracking logic would go here
    console.log("Tracking order:", orderNumber, email);
  };

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary py-12 md:py-16">
          <div className="container-wide text-center">
            <Package className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h1 className="font-display text-4xl md:text-5xl font-light mb-4">Manage Orders</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Track your orders, view order history, and manage returns
            </p>
          </div>
        </div>

        {/* Track Order Form */}
        <section className="container-wide py-16">
          <div className="max-w-lg mx-auto">
            <div className="bg-card border border-border rounded-xl p-8">
              <h2 className="text-2xl font-display font-medium mb-6 text-center">Track Your Order</h2>
              <form onSubmit={handleTrackOrder} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Order Number</label>
                  <Input
                    type="text"
                    placeholder="Enter your order number"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    className="h-12"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Email Address</label>
                  <Input
                    type="email"
                    placeholder="Enter the email used for order"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12"
                  />
                </div>
                <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90">
                  <Search className="h-4 w-4 mr-2" />
                  Track Order
                </Button>
              </form>
            </div>

            {/* Help Links */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href="/returns"
                className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <span className="font-medium">Returns & Exchange</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/shipping"
                className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <span className="font-medium">Shipping Info</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/contact"
                className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <span className="font-medium">Contact Support</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/terms"
                className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <span className="font-medium">Terms & Conditions</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Orders;
