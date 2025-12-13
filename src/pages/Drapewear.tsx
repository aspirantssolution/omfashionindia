import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Link } from "react-router-dom";

const subcategories = [
  { name: "Dupatta", slug: "dupatta", description: "Elegant ethnic dupattas" },
  { name: "Shawl & Stole", slug: "shawl", description: "Luxurious wraps" },
  { name: "Sarees", slug: "sarees", description: "Traditional drapes" },
];

const Drapewear = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary py-12 md:py-16">
          <div className="container-wide text-center">
            <h1 className="font-display text-4xl md:text-5xl font-light mb-4">Drapewear</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Elegant dupattas, shawls, and stoles to complete your ensemble
            </p>
          </div>
        </div>

        {/* Subcategories Grid */}
        <section className="container-wide py-12">
          <h2 className="text-2xl font-display font-medium mb-8 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subcategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections?category=drapewear&type=${cat.slug}`}
                className="group relative bg-secondary/30 rounded-lg p-8 text-center hover:bg-secondary/50 transition-colors"
              >
                <h3 className="font-medium text-xl mb-2 group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-muted-foreground">{cat.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Products */}
        <ProductGrid 
          title="All Drapewear" 
          subtitle="Browse our complete collection"
          limit={12}
          searchQuery="dupatta OR shawl OR stole OR saree"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Drapewear;
