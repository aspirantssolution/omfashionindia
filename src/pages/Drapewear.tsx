import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";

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
      searchQuery="dupatta OR shawl OR stole OR saree"
      categoryParam="drapewear"
    />
  );
};

export default Drapewear;
