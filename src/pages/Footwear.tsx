import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";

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
      searchQuery="heels OR flats OR wedges OR juttis OR footwear OR sandal"
      categoryParam="footwear"
    />
  );
};

export default Footwear;
