import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Link } from "react-router-dom";

const subcategories = [
  { name: "Heels", slug: "heels", description: "Elegant stilettos & block heels" },
  { name: "Flats", slug: "flats", description: "Comfortable everyday wear" },
  { name: "Wedges", slug: "wedges", description: "Stylish platform comfort" },
  { name: "Juttis", slug: "juttis", description: "Traditional ethnic footwear" },
];

const Footwear = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary py-12 md:py-16">
          <div className="container-wide text-center">
            <h1 className="font-display text-4xl md:text-5xl font-light mb-4">Footwear</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Step out in style with our curated collection of ethnic footwear
            </p>
          </div>
        </div>

        {/* Subcategories Grid */}
        <section className="container-wide py-12">
          <h2 className="text-2xl font-display font-medium mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {subcategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections?category=footwear&type=${cat.slug}`}
                className="group relative bg-secondary/30 rounded-lg p-6 text-center hover:bg-secondary/50 transition-colors"
              >
                <h3 className="font-medium text-lg mb-1 group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-muted-foreground">{cat.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Products */}
        <ProductGrid 
          title="All Footwear" 
          subtitle="Browse our complete collection"
          limit={12}
          searchQuery="footwear OR heels OR flats OR wedges OR jutti OR sandals"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Footwear;
