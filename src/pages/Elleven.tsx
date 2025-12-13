import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Link } from "react-router-dom";

const subcategories = [
  { name: "Western Wear", slug: "western", description: "Modern fusion styles" },
  { name: "Indo-Western", slug: "indo-western", description: "Best of both worlds" },
  { name: "Party Wear", slug: "party", description: "Stand out at every occasion" },
  { name: "Casual Wear", slug: "casual", description: "Everyday comfort" },
];

const Elleven = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-foreground to-foreground/90 text-background py-16 md:py-20">
          <div className="container-wide text-center">
            <h1 className="font-display text-4xl md:text-6xl font-light mb-4 tracking-wider">ELLEVEN</h1>
            <p className="text-background/80 max-w-2xl mx-auto text-lg">
              Contemporary fashion for the modern woman
            </p>
          </div>
        </div>

        {/* Subcategories Grid */}
        <section className="container-wide py-12">
          <h2 className="text-2xl font-display font-medium mb-8 text-center">Shop by Style</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {subcategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections?category=elleven&type=${cat.slug}`}
                className="group relative bg-foreground/5 rounded-lg p-6 text-center hover:bg-foreground/10 transition-colors border border-border"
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
          title="Elleven Collection" 
          subtitle="Contemporary fashion for every occasion"
          limit={12}
          searchQuery="elleven OR western OR indo-western OR fusion"
        />
      </main>
      <Footer />
    </div>
  );
};

export default Elleven;
