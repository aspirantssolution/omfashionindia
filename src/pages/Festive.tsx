import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";
import festiveHeader from "@/assets/headers/festive-header.png";

const subcategories = [
  { name: "Diwali", slug: "diwali", description: "Festival of Lights" },
  { name: "Eid", slug: "eid", description: "Celebration Wear" },
  { name: "Holi", slug: "holi", description: "Colors of Joy" },
  { name: "Navratri", slug: "navratri", description: "Dance Nights" },
];

const Festive = () => {
  return (
    <CategoryPageLayout
      title="Festive Collection"
      description="Make every celebration memorable with our vibrant festive wear"
      subcategories={subcategories}
      searchQuery="festive OR diwali OR eid OR holi OR navratri OR tag:festive OR embroidered"
      categoryParam="festive"
      headerImage={festiveHeader}
    />
  );
};

export default Festive;
