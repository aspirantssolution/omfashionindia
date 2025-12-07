import { Truck, RotateCcw, Shield, Headphones } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On all orders above ₹999",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "15-day hassle-free returns",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    description: "100% secure transactions",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated customer service",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-12 md:py-16 bg-background border-y border-border">
      <div className="container-wide">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 0.1}>
              <div className="flex flex-col items-center text-center p-4 group">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4
                              group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-display text-lg font-medium mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};