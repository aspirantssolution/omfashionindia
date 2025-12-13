import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";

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
      description="Complete your ethnic look with our curated collection of bottomwear"
      subcategories={subcategories}
      searchQuery="palazzo OR pant OR trouser OR salwar OR churidar OR skirt OR sharara"
      categoryParam="bottomwear"
    />
  );
};

export default Bottomwear;
