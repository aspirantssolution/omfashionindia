import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";
import bottomwearHeader from "@/assets/headers/bottomwear-header.png";

const subcategories = [
  { name: "Palazzo & Culottes", slug: "palazzo", description: "Flowing & Comfortable" },
  { name: "Trousers & Pants", slug: "trousers", description: "Classic & Tailored" },
  { name: "Churidars & Salwars", slug: "churidars", description: "Traditional Bottoms" },
  { name: "Skirts", slug: "skirts", description: "Ethnic Skirts" },
  { name: "Sharara", slug: "sharara", description: "Flared Traditional Style" },
];

const Bottomwear = () => {
  return (
    <CategoryPageLayout
      title="Bottomwear"
      description="Discover your perfect fit with our collection of ethnic bottoms"
      subcategories={subcategories}
      searchQuery="product_type:'Palazzo' OR product_type:'Trouser' OR product_type:'Salwar' OR product_type:'Churidar' OR product_type:'Skirt' OR product_type:'Sharara Set'"
      categoryParam="bottomwear"
      headerImage={bottomwearHeader}
    />
  );
};

export default Bottomwear;
