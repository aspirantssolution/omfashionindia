import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Send } from "lucide-react";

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
    <section className="py-20 md:py-28 bg-accent text-accent-foreground relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div className="container-wide relative">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            {/* Decorative element */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-16 h-px bg-accent-foreground/30" />
              <span className="text-xs font-medium tracking-[0.25em] text-accent-foreground/70 uppercase">Newsletter</span>
              <div className="w-16 h-px bg-accent-foreground/30" />
            </div>
            
            <h2 className="font-display text-3xl md:text-5xl font-light mb-4 tracking-tight">
              Join the Om Fashion Family
            </h2>
            <p className="text-accent-foreground/80 mb-10 max-w-lg mx-auto leading-relaxed">
              Subscribe to receive exclusive offers, early access to new collections, 
              and styling tips delivered to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-accent-foreground/10 border-accent-foreground/20 text-accent-foreground 
                            placeholder:text-accent-foreground/50 rounded-lg pr-4
                            focus:bg-accent-foreground/15 focus:border-accent-foreground/40 transition-all duration-300"
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="h-12 bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8 rounded-lg
                         font-medium tracking-wide transition-all duration-300 hover:shadow-lg hover:scale-[1.02]
                         disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
                    Subscribing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Subscribe
                    <Send className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </form>

            <p className="text-xs text-accent-foreground/50 mt-6">
              By subscribing, you agree to our Privacy Policy and consent to receive updates.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
