import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";
import topwearHeader from "@/assets/headers/topwear-header.png";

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
      searchQuery="product_type:'Kurta' OR product_type:'Kurta Set' OR product_type:'Kurti Set' OR product_type:'Anarkali Suit' OR product_type:'Top' OR product_type:'Jacket'"
      categoryParam="topwear"
      headerImage={topwearHeader}
    />
  );
};

export default Topwear;
