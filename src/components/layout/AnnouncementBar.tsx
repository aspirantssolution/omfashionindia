import { X } from "lucide-react";
import { useState } from "react";

export const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="announcement-bar relative">
      <div className="container-wide flex items-center justify-center pr-10 md:pr-0">
        <span className="text-xs md:text-sm truncate md:whitespace-normal text-center">
          🎉 <span className="hidden sm:inline">Up to </span>50% Off<span className="hidden sm:inline"> on Festive Collection</span> | Free Shipping | COD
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
