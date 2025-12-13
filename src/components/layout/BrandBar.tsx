import { ExternalLink } from "lucide-react";

// Brand bar like Aurelia's site - showing affiliated brands
const brands = [
  { name: "W", color: "bg-red-500", href: "#" },
  { name: "Aurelia", color: "bg-amber-600", href: "#" },
  { name: "Wishful", color: "bg-pink-400", href: "#" },
  { name: "Elleven", color: "bg-gray-800", href: "#" },
];

export const BrandBar = () => {
  return (
    <div className="hidden sm:grid grid-cols-4 text-center text-xs font-medium">
      {brands.map((brand) => (
        <a
          key={brand.name}
          href={brand.href}
          className={`${brand.color} text-white py-1.5 hover:opacity-90 transition-opacity`}
        >
          {brand.name}
        </a>
      ))}
    </div>
  );
};
