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
      searchQuery="product_type:'Wedding Wear' OR product_type:'Lehenga' OR product_type:'Anarkali Suit' OR product_type:'Saree' OR product_type:'Gown' OR product_type:'Sharara Set'"
      categoryParam="wedding"
      headerImage={weddingHeader}
    />
  );
};

export default Wedding;
