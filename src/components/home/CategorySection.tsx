import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const categories = [
  {
    id: 1,
    name: "Kurtas & Suits",
    image: "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=600&h=800&fit=crop&q=80",
    link: "/collections",
  },
  {
    id: 2,
    name: "Wedding Wear",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=800&fit=crop&q=80",
    link: "/wedding",
  },
  {
    id: 3,
    name: "Festive Collection",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=800&fit=crop&q=80",
    link: "/festive",
  },
  {
    id: 4,
    name: "Sale",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&h=800&fit=crop&q=80",
    link: "/sale",
  },
];

export const CategorySection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container-wide">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our curated collections designed for every occasion
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <ScrollReveal key={category.id} delay={index * 0.1}>
              <Link
                to={category.link}
                className="group relative aspect-[3/4] overflow-hidden rounded-lg block"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h3 className="font-display text-xl md:text-2xl text-primary-foreground font-medium">
                    {category.name}
                  </h3>
                  <span className="inline-block mt-2 text-sm text-primary-foreground/80 
                                 border-b border-primary-foreground/40 pb-0.5
                                 group-hover:border-primary-foreground transition-colors duration-300">
                    Shop Now
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};