import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Truck, Clock, MapPin, Package } from "lucide-react";

const Shipping = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      
      <main>
        {/* Header */}
        <section className="bg-secondary py-12 md:py-16">
          <div className="container-wide">
            <h1 className="section-title text-center">Shipping Policy</h1>
            <p className="text-muted-foreground text-center mt-4 max-w-2xl mx-auto">
              Everything you need to know about our shipping process and delivery times
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container-wide max-w-4xl">
            {/* Quick Info Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              {[
                { icon: Truck, title: "Free Shipping", desc: "Orders above ₹999" },
                { icon: Clock, title: "3-7 Days", desc: "Standard Delivery" },
                { icon: MapPin, title: "Pan India", desc: "Delivery Available" },
                { icon: Package, title: "Secure", desc: "Packaging" },
              ].map((item) => (
                <div key={item.title} className="bg-secondary/50 p-6 rounded-lg text-center">
                  <item.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <h2 className="font-display text-2xl font-medium mt-8 mb-4">Shipping Rates</h2>
              <div className="bg-card rounded-lg p-6 border border-border mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3">Order Value</th>
                      <th className="text-left py-3">Shipping Cost</th>
                      <th className="text-left py-3">Delivery Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border/50">
                      <td className="py-3">Above ₹999</td>
                      <td className="py-3 text-primary font-medium">FREE</td>
                      <td className="py-3">3-7 business days</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3">Below ₹999</td>
                      <td className="py-3">₹99</td>
                      <td className="py-3">3-7 business days</td>
                    </tr>
                    <tr>
                      <td className="py-3">Express Delivery</td>
                      <td className="py-3">₹199</td>
                      <td className="py-3">1-3 business days</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4">Delivery Areas</h2>
              <p className="text-muted-foreground">
                We deliver to all major cities and towns across India. Delivery times may vary 
                based on your location:
              </p>
              <ul className="text-muted-foreground space-y-2 mt-4">
                <li><strong>Metro Cities:</strong> Delhi, Mumbai, Bangalore, Chennai, Kolkata, Hyderabad - 3-5 days</li>
                <li><strong>Tier 2 Cities:</strong> Jaipur, Lucknow, Pune, Ahmedabad, etc. - 4-6 days</li>
                <li><strong>Other Locations:</strong> 5-7 business days</li>
                <li><strong>Remote Areas:</strong> May take 7-10 business days</li>
              </ul>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4">Order Processing</h2>
              <p className="text-muted-foreground">
                Orders are processed within 24-48 hours of placement. You will receive a confirmation 
                email with tracking details once your order ships. Please note that orders placed on 
                weekends or holidays will be processed on the next business day.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4">Tracking Your Order</h2>
              <p className="text-muted-foreground">
                Once your order is shipped, you will receive an email with your tracking number. 
                You can track your package through our courier partner's website or by contacting 
                our customer support team.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4">International Shipping</h2>
              <p className="text-muted-foreground">
                Currently, we ship only within India. We are working on expanding our shipping 
                to international destinations. Please contact us for more information about 
                international orders.
              </p>

              <h2 className="font-display text-2xl font-medium mt-8 mb-4">Contact Us</h2>
              <p className="text-muted-foreground">
                For any shipping-related queries, please reach out to us:
              </p>
              <ul className="text-muted-foreground space-y-1 mt-2">
                <li>Email: shipping@example.com</li>
                <li>Phone: +91 98765 43210</li>
                <li>Hours: Mon-Sat, 10 AM - 6 PM IST</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Shipping;