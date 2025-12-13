import { CategoryPageLayout } from "@/components/products/CategoryPageLayout";
import saleHeader from "@/assets/headers/sale-header.png";

const subcategories = [
  { name: "Under ₹1999", slug: "under-1999", description: "Budget Friendly" },
  { name: "30% Off", slug: "30-off", description: "Great Savings" },
  { name: "50% Off", slug: "50-off", description: "Half Price Deals" },
  { name: "Last Chance", slug: "last-chance", description: "Limited Stock" },
];

const Sale = () => {
  return (
    <CategoryPageLayout
      title="Sale"
      description="Grab the best deals on ethnic wear - limited time offers!"
      subcategories={subcategories}
      searchQuery="tag:sale OR sale OR discount OR offer"
      categoryParam="sale"
      headerImage={saleHeader}
    />
  );
};

export default Sale;
