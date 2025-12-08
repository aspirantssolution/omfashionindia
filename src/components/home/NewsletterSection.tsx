import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setEmail("");
    toast.success("Thank you for subscribing!", {
      description: "You'll receive our latest updates soon.",
    });
  };

  return (
    <section className="py-16 md:py-24 bg-accent text-accent-foreground">
      <div className="container-wide">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-light mb-4">
              Join the Om Fashion Family
            </h2>
            <p className="text-accent-foreground/80 mb-8">
              Subscribe to receive exclusive offers, early access to new collections, 
              and styling tips delivered to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-accent-foreground/10 border-accent-foreground/20 text-accent-foreground 
                          placeholder:text-accent-foreground/50 flex-1"
                required
              />
              <Button
                type="submit"
                disabled={loading}
                className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8"
              >
                {loading ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>

            <p className="text-xs text-accent-foreground/60 mt-4">
              By subscribing, you agree to our Privacy Policy and consent to receive updates.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};