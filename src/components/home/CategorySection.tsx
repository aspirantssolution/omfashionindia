import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useRef, useState, useEffect } from "react";
import { useCategories, Category } from "@/hooks/useCategories";
import { Skeleton } from "@/components/ui/skeleton";

interface ParallaxCategoryCardProps {
  category: Category;
  index: number;
}

const ParallaxCategoryCard = ({ category, index }: ParallaxCategoryCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Only apply parallax when element is in viewport
      if (rect.top < windowHeight && rect.bottom > 0) {
        const elementCenter = rect.top + rect.height / 2;
        const viewportCenter = windowHeight / 2;
        const distanceFromCenter = (elementCenter - viewportCenter) / windowHeight;
        
        // Different speeds for each card to create depth effect
        const speed = 20 + (index * 5);
        setParallaxY(distanceFromCenter * speed);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [index]);

  return (
    <ScrollReveal delay={index * 0.1}>
      <Link
        to={category.link}
        className="group relative aspect-[3/4] overflow-hidden rounded-lg block"
      >
        <div ref={cardRef} className="absolute inset-0 overflow-hidden">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-[120%] object-cover object-top transition-transform duration-700 will-change-transform group-hover:scale-110"
            style={{ 
              transform: `translateY(${parallaxY}px) scale(1.05)`,
            }}
          />
        </div>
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
  );
};

const CategorySkeleton = () => (
  <div className="aspect-[3/4] rounded-lg overflow-hidden">
    <Skeleton className="w-full h-full" />
  </div>
);

export const CategorySection = () => {
  const { categories, isLoading } = useCategories();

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
          {isLoading ? (
            <>
              <CategorySkeleton />
              <CategorySkeleton />
              <CategorySkeleton />
              <CategorySkeleton />
            </>
          ) : (
            categories.map((category, index) => (
              <ParallaxCategoryCard 
                key={category.id} 
                category={category} 
                index={index} 
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
};
