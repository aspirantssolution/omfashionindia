import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";
import drapewearHeader from "@/assets/headers/drapewear-header.png";

const subcategories = [
  { name: "Dupatta", slug: "dupatta", description: "Elegant Dupattas" },
  { name: "Shawl & Stole", slug: "shawl", description: "Warm & Stylish" },
  { name: "Sarees", slug: "sarees", description: "Traditional & Contemporary" },
];

const Drapewear = () => {
  return (
    <CategoryPageLayout
      title="Drapewear"
      description="Elegant drapes to complete your ethnic ensemble"
      subcategories={subcategories}
      searchQuery="product_type:'Saree' OR product_type:'Dupatta' OR product_type:'Shawl' OR product_type:'Stole'"
      categoryParam="drapewear"
      headerImage={drapewearHeader}
    />
  );
};

export default Drapewear;
