import { X } from "lucide-react";
import { useState } from "react";

export const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-amber-500 text-white py-2.5 text-center relative">
      <div className="container-wide flex items-center justify-center pr-10 md:pr-0">
        <span className="text-xs md:text-sm font-medium tracking-wide">
          <span className="hidden sm:inline">Free Shipping | Easy Returns | </span>
          <span className="sm:hidden">Free Shipping | </span>
          COD available on all orders
        </span>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-2 md:right-4 p-2 hover:opacity-70 transition-opacity touch-manipulation"
          aria-label="Close announcement"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
