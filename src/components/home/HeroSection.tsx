import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useBackgroundParallax } from "@/hooks/useParallax";

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  link: string;
  position: string; // Background position to show model faces properly
}

const slides: Slide[] = [
  {
    id: 1,
    title: "Festive Sale",
    subtitle: "Up to 50% Off",
    cta: "Shop Now",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1920&h=1080&fit=crop&q=80",
    link: "/sale",
    position: "center top", // Show face at top
  },
  {
    id: 2,
    title: "Wedding Collection",
    subtitle: "Premium Silk & Chanderi",
    cta: "Explore Wedding Wear",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1920&h=1080&fit=crop&q=80",
    link: "/wedding",
    position: "60% top", // Position model to right, face at top
  },
  {
    id: 3,
    title: "Ethnic Elegance",
    subtitle: "Kurtas • Suits • Lehengas",
    cta: "Shop All Collections",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1920&h=1080&fit=crop&q=80",
    link: "/collections",
    position: "center top", // Show face at top
  },
];

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const parallaxOffset = useBackgroundParallax(0.15); // Reduced parallax to prevent face cutoff

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] lg:h-[90vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Background Image with Parallax */}
          <div
            className="absolute inset-0 bg-cover bg-no-repeat will-change-transform"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              backgroundPosition: slide.position,
              transform: `translateY(${parallaxOffset}px) scale(1.15)`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
          </div>

          {/* Content */}
          <div className="container-wide relative h-full flex items-center">
            <div className="max-w-xl text-primary-foreground">
              <p
                className={`text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-4 ${
                  index === currentSlide ? "animate-fade-up" : ""
                }`}
                style={{ animationDelay: "0.2s", opacity: 0 }}
              >
                {slide.subtitle}
              </p>
              <h2
                className={`font-display text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-6 ${
                  index === currentSlide ? "animate-fade-up" : ""
                }`}
                style={{ animationDelay: "0.4s", opacity: 0 }}
              >
                {slide.title}
              </h2>
              <Link to={slide.link}>
                <Button
                  className={`btn-gold text-base ${
                    index === currentSlide ? "animate-fade-up" : ""
                  }`}
                  style={{ animationDelay: "0.6s", opacity: 0 }}
                >
                  {slide.cta}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center 
                   bg-background/20 backdrop-blur-sm text-primary-foreground rounded-full 
                   hover:bg-background/40 transition-all duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center 
                   bg-background/20 backdrop-blur-sm text-primary-foreground rounded-full 
                   hover:bg-background/40 transition-all duration-300"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-primary-foreground scale-125"
                : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
