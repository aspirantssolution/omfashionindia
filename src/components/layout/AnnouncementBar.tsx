import { X } from "lucide-react";
import { useState } from "react";

export const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-primary text-primary-foreground py-2 text-center relative">
      <div className="container-wide flex items-center justify-center pr-8 md:pr-0">
        <span className="text-xs md:text-sm font-medium tracking-wide">
          Free Shipping | Easy Returns | COD available on all orders
        </span>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-2 md:right-4 p-1.5 hover:opacity-70 transition-opacity touch-manipulation"
          aria-label="Close announcement"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
