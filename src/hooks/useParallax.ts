import { useState, useEffect, useRef, RefObject } from "react";

interface ParallaxOptions {
  speed?: number; // Parallax speed multiplier (default: 0.5)
  direction?: "up" | "down"; // Direction of parallax movement
}

export const useParallax = <T extends HTMLElement>(
  options: ParallaxOptions = {}
): [RefObject<T>, number] => {
  const { speed = 0.5, direction = "up" } = options;
  const ref = useRef<T>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how far the element is from the center of the viewport
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      const distanceFromCenter = elementCenter - viewportCenter;
      
      // Calculate parallax offset based on scroll position
      const parallaxOffset = distanceFromCenter * speed * (direction === "up" ? -1 : 1);
      
      setOffset(parallaxOffset);
    };

    // Initial calculation
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [speed, direction]);

  return [ref, offset];
};

// Simpler hook for background parallax effect
export const useBackgroundParallax = (speed: number = 0.3): number => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY * speed);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return scrollY;
};
