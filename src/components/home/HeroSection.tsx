import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useHeroSlides } from "@/hooks/useHeroSlides";

export const HeroSection = () => {
  const { slides } = useHeroSlides();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 100);
    return () => clearTimeout(timer);
  }, [currentSlide]);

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
          {slide.isFullBg ? (
            // Full background image slide
            <>
              <div
                className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${
                  index === currentSlide ? "animate-ken-burns" : ""
                }`}
                style={{ backgroundImage: `url(${slide.image})` }}
              />
            <div className="container-wide relative h-full flex items-end pb-12 md:pb-24">
              <div className="max-w-xl z-10 px-2 md:px-0">
                <p
                  className={`text-xs md:text-base font-medium tracking-[0.15em] md:tracking-[0.2em] uppercase mb-2 md:mb-4 text-amber-200 drop-shadow-lg ${
                    index === currentSlide ? "animate-fade-up" : ""
                  }`}
                  style={{ animationDelay: "0.2s", opacity: 0 }}
                >
                  {slide.subtitle}
                </p>
                <h2
                  className={`font-display text-2xl md:text-6xl lg:text-7xl font-light leading-tight mb-4 md:mb-6 text-amber-100 drop-shadow-lg ${
                    index === currentSlide ? "animate-fade-up" : ""
                  }`}
                  style={{ animationDelay: "0.4s", opacity: 0 }}
                >
                  {slide.title}
                </h2>
                <Link to={slide.link}>
                  <Button
                    className={`btn-gold text-sm md:text-base h-10 md:h-11 min-w-[120px] ${
                      index === currentSlide ? "animate-fade-up" : ""
                    }`}
                    style={{ animationDelay: "0.6s", opacity: 0 }}
                  >
                    {slide.cta}
                  </Button>
                </Link>
              </div>
            </div>
            </>
          ) : (
            // Model image with gradient background
            <>
              <div className={`absolute inset-0 ${slide.bgGradient}`} />
              <div className="container-wide relative h-full flex items-center">
                {/* Text Content */}
                <div 
                  className={`max-w-xl z-10 ${
                    slide.textPosition === "right" ? "ml-auto text-right" : ""
                  }`}
                >
                  <p
                    className={`text-sm md:text-base font-medium tracking-[0.2em] uppercase mb-4 text-foreground/70 ${
                      index === currentSlide ? "animate-fade-up" : ""
                    }`}
                    style={{ animationDelay: "0.2s", opacity: 0 }}
                  >
                    {slide.subtitle}
                  </p>
                  <h2
                    className={`font-display text-4xl md:text-6xl lg:text-7xl font-light leading-tight mb-6 text-foreground ${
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

                {/* Model Image with slide animation */}
                <div 
                  className={`absolute bottom-0 h-full flex items-end transition-all duration-1000 ease-out ${
                    slide.textPosition === "right" ? "left-0" : "right-0 justify-end"
                  } ${
                    index === currentSlide && !isAnimating
                      ? "opacity-100 translate-x-0"
                      : slide.textPosition === "right" 
                        ? "opacity-0 -translate-x-20"
                        : "opacity-0 translate-x-20"
                  }`}
                  style={{ transitionDelay: "0.2s" }}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-[90%] md:h-[95%] w-auto object-contain object-bottom"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      ))}

      {/* Navigation Arrows - Larger touch targets on mobile */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center 
                   bg-foreground/20 md:bg-foreground/10 backdrop-blur-sm text-foreground rounded-full 
                   hover:bg-foreground/20 active:scale-95 transition-all duration-300 z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center 
                   bg-foreground/20 md:bg-foreground/10 backdrop-blur-sm text-foreground rounded-full 
                   hover:bg-foreground/20 active:scale-95 transition-all duration-300 z-20"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* Dots - Larger touch targets */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 md:gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 md:w-2.5 md:h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-foreground scale-125"
                : "bg-foreground/40 hover:bg-foreground/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
