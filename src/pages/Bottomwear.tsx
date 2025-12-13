import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Link } from "react-router-dom";

const subcategories = [
  { name: "Palazzo & Culottes", slug: "palazzo", description: "Wide leg comfort" },
  { name: "Trousers & Pants", slug: "trousers", description: "Classic tailored fit" },
  { name: "Churidars & Salwars", slug: "churidars", description: "Traditional elegance" },
  { name: "Skirts", slug: "skirts", description: "Ethnic & modern styles" },
  { name: "Jeggings", slug: "jeggings", description: "Stretch comfort" },
  { name: "Sharara", slug: "sharara", description: "Flared festive wear" },
];

const Bottomwear = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary py-12 md:py-16">
          <div className="container-wide text-center">
            <h1 className="font-display text-4xl md:text-5xl font-light mb-4">Bottomwear</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Complete your ethnic look with our stunning bottom wear collection
            </p>
          </div>
        </div>

        {/* Subcategories Grid */}
        <section className="container-wide py-12">
          <h2 className="text-2xl font-display font-medium mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {subcategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections?category=bottomwear&type=${cat.slug}`}
                className="group relative bg-secondary/30 rounded-lg p-4 text-center hover:bg-secondary/50 transition-colors"
              >
                <h3 className="font-medium text-sm mb-1 group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-muted-foreground">{cat.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Products */}
        <ProductGrid 
          title="All Bottomwear" 
          subtitle="Browse our complete collection"
          limit={12}
          searchQuery="bottom OR palazzo OR pants OR salwar OR churidar OR skirt"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Bottomwear;
