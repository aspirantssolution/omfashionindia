import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";
import weddingHeader from "@/assets/headers/wedding-header.png";

const subcategories = [
  { name: "Lehengas", slug: "lehengas", description: "Bridal & Wedding Lehengas" },
  { name: "Anarkalis", slug: "anarkalis", description: "Elegant Floor Length" },
  { name: "Gowns", slug: "gowns", description: "Reception & Sangeet" },
  { name: "Sarees", slug: "sarees", description: "Bridal Sarees" },
  { name: "Sharara Sets", slug: "sharara", description: "Traditional Sharara" },
];

const Wedding = () => {
  return (
    <CategoryPageLayout
      title="Wedding Collection"
      description="Exquisite wedding wear crafted for your special moments"
      subcategories={subcategories}
      searchQuery="wedding OR bridal OR lehenga OR reception OR silk OR anarkali OR product_type:'Wedding Wear'"
      categoryParam="wedding"
      headerImage={weddingHeader}
    />
  );
};

export default Wedding;
