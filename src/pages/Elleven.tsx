import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";
import ellevenHeader from "@/assets/headers/elleven-header.png";

const subcategories = [
  { name: "Contemporary", slug: "contemporary", description: "Modern Fusion Styles" },
  { name: "Indo-Western", slug: "indo-western", description: "East Meets West" },
  { name: "Party Wear", slug: "party", description: "Glamorous Occasions" },
  { name: "Casual Chic", slug: "casual", description: "Everyday Elegance" },
];

const Elleven = () => {
  return (
    <CategoryPageLayout
      title="ELLEVEN"
      description="Contemporary fusion wear for the modern woman"
      subcategories={subcategories}
      searchQuery="elleven OR contemporary OR fusion OR indo-western OR casual OR dress"
      categoryParam="elleven"
      headerImage={ellevenHeader}
    />
  );
};

export default Elleven;
