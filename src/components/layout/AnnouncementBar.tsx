import { X, Truck, RefreshCw, Wallet } from "lucide-react";
import { useState } from "react";

export const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-white border-b border-border/50 py-2.5 text-center relative">
      <div className="container-wide flex items-center justify-center gap-4 md:gap-8 pr-8 md:pr-0">
        <div className="flex items-center gap-1.5">
          <Truck className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs text-muted-foreground font-medium tracking-wide">Free Shipping</span>
        </div>
        <span className="text-muted-foreground/40">•</span>
        <div className="flex items-center gap-1.5">
          <RefreshCw className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs text-muted-foreground font-medium tracking-wide">Easy Returns</span>
        </div>
        <span className="text-muted-foreground/40 hidden sm:inline">•</span>
        <div className="hidden sm:flex items-center gap-1.5">
          <Wallet className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs text-muted-foreground font-medium tracking-wide">COD Available</span>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-2 md:right-4 p-1.5 hover:opacity-70 transition-opacity touch-manipulation"
          aria-label="Close announcement"
        >
          <X className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
};
