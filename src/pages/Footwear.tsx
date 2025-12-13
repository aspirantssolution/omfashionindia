import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";
import footwearHeader from "@/assets/headers/footwear-header.png";

const subcategories = [
  { name: "Heels", slug: "heels", description: "Elegant Heels" },
  { name: "Flats", slug: "flats", description: "Comfortable Flats" },
  { name: "Wedges", slug: "wedges", description: "Stylish Wedges" },
  { name: "Juttis", slug: "juttis", description: "Traditional Juttis" },
];

const Footwear = () => {
  return (
    <CategoryPageLayout
      title="Footwear"
      description="Step out in style with our collection of ethnic footwear"
      subcategories={subcategories}
      searchQuery="product_type:'Footwear' OR product_type:'Heels' OR product_type:'Flats' OR product_type:'Wedges' OR product_type:'Juttis'"
      categoryParam="footwear"
      headerImage={footwearHeader}
    />
  );
};

export default Footwear;
