import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";

const subcategories = [
  { name: "Kurtas", slug: "kurtas", description: "Straight, A-Line, Flared & more" },
  { name: "Kurta Sets", slug: "kurta-sets", description: "Complete Ethnic Sets" },
  { name: "Kurtis", slug: "kurtis", description: "Short & Stylish Kurtis" },
  { name: "Tops", slug: "tops", description: "Tops & Shirts" },
  { name: "Jackets & Capes", slug: "jackets", description: "Cardigans, Shrugs & Gilets" },
];

const Topwear = () => {
  return (
    <CategoryPageLayout
      title="Topwear"
      description="Discover our exquisite collection of ethnic tops, kurtas, and sets"
      subcategories={subcategories}
      searchQuery="topwear OR kurta OR top OR shirt"
      categoryParam="topwear"
    />
  );
};

export default Topwear;
