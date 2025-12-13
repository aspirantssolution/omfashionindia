import { ChevronDown } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const productTypes = [
  "Kurta",
  "Kurta Set",
  "Kurti Set",
  "Anarkali Suit",
  "Lehenga",
  "Saree",
  "Gown",
  "Sharara Set",
  "Dress",
  "Footwear",
  "Dupatta",
  "Shawl",
  "Wedding Wear",
  "Festive Wear",
];

export const colorOptions = [
  { name: "Red", value: "red", hex: "#DC2626" },
  { name: "Pink", value: "pink", hex: "#EC4899" },
  { name: "Blue", value: "blue", hex: "#3B82F6" },
  { name: "Navy", value: "navy", hex: "#1E3A5F" },
  { name: "Green", value: "green", hex: "#22C55E" },
  { name: "Yellow", value: "yellow", hex: "#EAB308" },
  { name: "Orange", value: "orange", hex: "#F97316" },
  { name: "Purple", value: "purple", hex: "#A855F7" },
  { name: "Maroon", value: "maroon", hex: "#7F1D1D" },
  { name: "White", value: "white", hex: "#FFFFFF" },
  { name: "Black", value: "black", hex: "#171717" },
  { name: "Beige", value: "beige", hex: "#D4C4A8" },
  { name: "Gold", value: "gold", hex: "#D4AF37" },
  { name: "Rose", value: "rose", hex: "#F43F5E" },
];

export const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL", "2XL", "3XL"];

export const discountOptions = [
  { label: "10% and above", value: 10 },
  { label: "20% and above", value: 20 },
  { label: "30% and above", value: 30 },
  { label: "40% and above", value: 40 },
  { label: "50% and above", value: 50 },
  { label: "60% and above", value: 60 },
];

export const occasionOptions = [
  "Casual",
  "Festive",
  "Wedding",
  "Party",
  "Work",
  "Daily Wear",
];

export const sleeveOptions = [
  "Sleeveless",
  "Short Sleeve",
  "3/4 Sleeve",
  "Full Sleeve",
  "Elbow Sleeve",
];

export interface FilterState {
  selectedTypes: string[];
  selectedColors: string[];
  selectedSizes: string[];
  selectedOccasions: string[];
  selectedSleeves: string[];
  selectedDiscount: number | null;
  priceRange: [number, number];
}

export interface CollapsibleState {
  typesOpen: boolean;
  colorsOpen: boolean;
  sizesOpen: boolean;
  occasionsOpen: boolean;
  sleevesOpen: boolean;
  discountOpen: boolean;
  priceOpen: boolean;
}

interface ProductFiltersProps {
  filterState: FilterState;
  onToggleType: (type: string) => void;
  onToggleColor: (color: string) => void;
  onToggleSize: (size: string) => void;
  onToggleOccasion: (occasion: string) => void;
  onToggleSleeve: (sleeve: string) => void;
  onSetDiscount: (value: number | null) => void;
  onSetPriceRange: (value: [number, number]) => void;
  maxPrice: number;
  collapsibleState: CollapsibleState;
  onSetCollapsibleState: (key: keyof CollapsibleState, value: boolean) => void;
  productCounts: {
    typeCounts: Record<string, number>;
    colorCounts: Record<string, number>;
    sizeCounts: Record<string, number>;
  };
  hideCategories?: boolean;
}

const formatPriceLabel = (value: number) => {
  if (value >= 1000) {
    return `₹${(value / 1000).toFixed(0)}K`;
  }
  return `₹${value}`;
};

export const ProductFilters = ({
  filterState,
  onToggleType,
  onToggleColor,
  onToggleSize,
  onToggleOccasion,
  onToggleSleeve,
  onSetDiscount,
  onSetPriceRange,
  maxPrice,
  collapsibleState,
  onSetCollapsibleState,
  productCounts,
  hideCategories = false,
}: ProductFiltersProps) => {
  const {
    selectedTypes,
    selectedColors,
    selectedSizes,
    selectedOccasions,
    selectedSleeves,
    selectedDiscount,
    priceRange,
  } = filterState;

  return (
    <>
      {/* Product Type */}
      {!hideCategories && (
        <Collapsible open={collapsibleState.typesOpen} onOpenChange={(v) => onSetCollapsibleState('typesOpen', v)}>
          <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Category</h3>
            <ChevronDown className={cn(
              "h-4 w-4 text-muted-foreground transition-transform",
              collapsibleState.typesOpen && "rotate-180"
            )} />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-4 pb-2">
            <div className="space-y-3">
              {productTypes.map((type) => (
                <label key={type} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={selectedTypes.includes(type)}
                      onCheckedChange={() => onToggleType(type)}
                    />
                    <span className="text-sm group-hover:text-primary transition-colors">{type}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({productCounts.typeCounts[type] || 0})
                  </span>
                </label>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      )}

      {/* Size Filter */}
      <Collapsible open={collapsibleState.sizesOpen} onOpenChange={(v) => onSetCollapsibleState('sizesOpen', v)}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Size</h3>
          <ChevronDown className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            collapsibleState.sizesOpen && "rotate-180"
          )} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {sizeOptions.map((size) => (
              <button
                key={size}
                onClick={() => onToggleSize(size)}
                className={cn(
                  "min-w-[40px] h-9 px-3 text-xs font-medium border-2 transition-all",
                  selectedSizes.includes(size)
                    ? "border-foreground bg-foreground text-background"
                    : "border-border hover:border-foreground bg-background"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Discount Filter */}
      <Collapsible open={collapsibleState.discountOpen} onOpenChange={(v) => onSetCollapsibleState('discountOpen', v)}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Discount</h3>
          <ChevronDown className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            collapsibleState.discountOpen && "rotate-180"
          )} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 pb-2">
          <div className="space-y-3">
            {discountOptions.map((option) => (
              <label key={option.value} className="flex items-center gap-3 cursor-pointer group">
                <Checkbox
                  checked={selectedDiscount === option.value}
                  onCheckedChange={() => onSetDiscount(selectedDiscount === option.value ? null : option.value)}
                />
                <span className="text-sm group-hover:text-primary transition-colors">{option.label}</span>
              </label>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Occasion Filter */}
      <Collapsible open={collapsibleState.occasionsOpen} onOpenChange={(v) => onSetCollapsibleState('occasionsOpen', v)}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Occasion</h3>
          <ChevronDown className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            collapsibleState.occasionsOpen && "rotate-180"
          )} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 pb-2">
          <div className="space-y-3">
            {occasionOptions.map((occasion) => (
              <label key={occasion} className="flex items-center gap-3 cursor-pointer group">
                <Checkbox
                  checked={selectedOccasions.includes(occasion)}
                  onCheckedChange={() => onToggleOccasion(occasion)}
                />
                <span className="text-sm group-hover:text-primary transition-colors">{occasion}</span>
              </label>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Sleeve Filter */}
      <Collapsible open={collapsibleState.sleevesOpen} onOpenChange={(v) => onSetCollapsibleState('sleevesOpen', v)}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Sleeve</h3>
          <ChevronDown className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            collapsibleState.sleevesOpen && "rotate-180"
          )} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 pb-2">
          <div className="space-y-3">
            {sleeveOptions.map((sleeve) => (
              <label key={sleeve} className="flex items-center gap-3 cursor-pointer group">
                <Checkbox
                  checked={selectedSleeves.includes(sleeve)}
                  onCheckedChange={() => onToggleSleeve(sleeve)}
                />
                <span className="text-sm group-hover:text-primary transition-colors">{sleeve}</span>
              </label>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Color Filter */}
      <Collapsible open={collapsibleState.colorsOpen} onOpenChange={(v) => onSetCollapsibleState('colorsOpen', v)}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Color</h3>
          <ChevronDown className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            collapsibleState.colorsOpen && "rotate-180"
          )} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 pb-2">
          <div className="grid grid-cols-6 gap-2">
            {colorOptions.map((color) => (
              <button
                key={color.value}
                onClick={() => onToggleColor(color.value)}
                className={cn(
                  "w-8 h-8 rounded-full border-2 transition-all duration-200 relative",
                  selectedColors.includes(color.value)
                    ? "border-primary ring-2 ring-primary/30 scale-110"
                    : "border-border hover:border-primary/50 hover:scale-105",
                  color.value === "white" && "border-border"
                )}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                {selectedColors.includes(color.value) && (
                  <span className={cn(
                    "absolute inset-0 flex items-center justify-center text-xs font-bold",
                    ["white", "yellow", "beige"].includes(color.value) ? "text-foreground" : "text-white"
                  )}>
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
          {selectedColors.length > 0 && (
            <p className="text-xs text-muted-foreground mt-3">
              Selected: {selectedColors.map(c => colorOptions.find(o => o.value === c)?.name).join(", ")}
            </p>
          )}
        </CollapsibleContent>
      </Collapsible>

      {/* Price Range */}
      <Collapsible open={collapsibleState.priceOpen} onOpenChange={(v) => onSetCollapsibleState('priceOpen', v)}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide">Price</h3>
          <ChevronDown className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            collapsibleState.priceOpen && "rotate-180"
          )} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-4 pb-2">
          <div className="px-1">
            <Slider
              value={priceRange}
              onValueChange={(value) => onSetPriceRange(value as [number, number])}
              min={0}
              max={maxPrice}
              step={100}
              className="mb-4"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">{formatPriceLabel(priceRange[0])}</span>
              <span className="text-muted-foreground">—</span>
              <span className="font-medium text-foreground">{formatPriceLabel(priceRange[1])}</span>
            </div>
          </div>
          
          {/* Quick Price Buttons */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSetPriceRange([0, 2000])}
              className={cn(
                "text-xs h-8",
                priceRange[0] === 0 && priceRange[1] === 2000 && "border-primary bg-primary/5"
              )}
            >
              Under ₹2K
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSetPriceRange([2000, 5000])}
              className={cn(
                "text-xs h-8",
                priceRange[0] === 2000 && priceRange[1] === 5000 && "border-primary bg-primary/5"
              )}
            >
              ₹2K - ₹5K
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSetPriceRange([5000, 10000])}
              className={cn(
                "text-xs h-8",
                priceRange[0] === 5000 && priceRange[1] === 10000 && "border-primary bg-primary/5"
              )}
            >
              ₹5K - ₹10K
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSetPriceRange([10000, maxPrice])}
              className={cn(
                "text-xs h-8",
                priceRange[0] === 10000 && priceRange[1] === maxPrice && "border-primary bg-primary/5"
              )}
            >
              Above ₹10K
            </Button>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </>
  );
};

export const formatPriceLabelUtil = formatPriceLabel;
