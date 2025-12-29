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
              {/* Enhanced gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              
              <div className="container-wide relative h-full flex items-end pb-12 md:pb-24">
                <div className="max-w-xl z-10 px-2 md:px-0">
                  {/* Decorative line */}
                  <div 
                    className={`w-12 h-0.5 bg-amber-300 mb-4 ${
                      index === currentSlide ? "animate-fade-up" : ""
                    }`}
                    style={{ animationDelay: "0.1s", opacity: 0 }}
                  />
                  <p
                    className={`text-xs md:text-sm font-body font-medium tracking-[0.2em] md:tracking-[0.25em] uppercase mb-3 md:mb-4 text-amber-200 text-shadow-soft ${
                      index === currentSlide ? "animate-fade-up" : ""
                    }`}
                    style={{ animationDelay: "0.2s", opacity: 0 }}
                  >
                    {slide.subtitle}
                  </p>
                  <h2
                    className={`font-display text-3xl md:text-6xl lg:text-7xl font-light leading-[1.1] mb-4 md:mb-6 text-white text-shadow-hero ${
                      index === currentSlide ? "animate-fade-up" : ""
                    }`}
                    style={{ animationDelay: "0.4s", opacity: 0 }}
                  >
                    {slide.title}
                  </h2>
                  <Link to={slide.link}>
                    <Button
                      className={`btn-gold btn-glow text-sm md:text-base h-11 md:h-12 min-w-[140px] font-medium tracking-wide ${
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
                  {/* Decorative line */}
                  <div 
                    className={`w-12 h-0.5 bg-primary mb-4 ${
                      slide.textPosition === "right" ? "ml-auto" : ""
                    } ${index === currentSlide ? "animate-fade-up" : ""}`}
                    style={{ animationDelay: "0.1s", opacity: 0 }}
                  />
                  <p
                    className={`text-sm md:text-base font-body font-medium tracking-[0.2em] uppercase mb-4 text-foreground/60 ${
                      index === currentSlide ? "animate-fade-up" : ""
                    }`}
                    style={{ animationDelay: "0.2s", opacity: 0 }}
                  >
                    {slide.subtitle}
                  </p>
                  <h2
                    className={`font-display text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] mb-6 text-foreground ${
                      index === currentSlide ? "animate-fade-up" : ""
                    }`}
                    style={{ animationDelay: "0.4s", opacity: 0 }}
                  >
                    {slide.title}
                  </h2>
                  <Link to={slide.link}>
                    <Button
                      className={`btn-gold btn-glow text-base h-12 min-w-[140px] font-medium tracking-wide ${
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
                    className="h-[90%] md:h-[95%] w-auto object-contain object-bottom drop-shadow-2xl"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      ))}

      {/* Navigation Arrows - Premium styling */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 flex items-center justify-center 
                   bg-background/20 md:bg-background/10 backdrop-blur-md text-white rounded-full border border-white/20
                   hover:bg-background/30 hover:scale-105 active:scale-95 transition-all duration-300 z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 flex items-center justify-center 
                   bg-background/20 md:bg-background/10 backdrop-blur-md text-white rounded-full border border-white/20
                   hover:bg-background/30 hover:scale-105 active:scale-95 transition-all duration-300 z-20"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* Dots - Premium styling */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 md:gap-4 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-500 rounded-full ${
              index === currentSlide
                ? "w-8 h-2 bg-white"
                : "w-2 h-2 bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
