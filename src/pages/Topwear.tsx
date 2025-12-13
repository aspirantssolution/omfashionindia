import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Link } from "react-router-dom";

const subcategories = [
  { name: "Kurtas", slug: "kurtas", description: "Straight, A-Line, Flared & more" },
  { name: "Sets & Dresses", slug: "sets-dresses", description: "Kurta Sets, Gowns & Jumpsuits" },
  { name: "Tops", slug: "tops", description: "Kurtis, Tops & Shirts" },
  { name: "Jackets & Capes", slug: "jackets", description: "Cardigans, Shrugs & Gilets" },
];

const Topwear = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary py-12 md:py-16">
          <div className="container-wide text-center">
            <h1 className="font-display text-4xl md:text-5xl font-light mb-4">Topwear</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our exquisite collection of ethnic tops, kurtas, and sets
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
                to={`/collections?category=topwear&type=${cat.slug}`}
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
          title="All Topwear" 
          subtitle="Browse our complete collection"
          limit={12}
          searchQuery="topwear OR kurta OR top OR shirt"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Topwear;
