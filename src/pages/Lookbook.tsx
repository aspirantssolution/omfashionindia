import { useState } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Play, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

interface LookbookImage {
  id: number;
  src: string;
  alt: string;
  span?: "col" | "row" | "both";
  productLink?: string;
}

const editorialSections = [
  {
    id: 1,
    title: "Monsoon Dreams",
    subtitle: "A celebration of rain-washed hues and flowing silhouettes",
    description: "This season, we embrace the poetry of monsoons with fabrics that move like water and colors inspired by rain-kissed gardens.",
    images: [
      {
        id: 1,
        src: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&h=1200&fit=crop&q=80",
        alt: "Model in flowing ethnic wear",
        span: "row",
      },
      {
        id: 2,
        src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=800&fit=crop&q=80",
        alt: "Traditional silk saree",
      },
      {
        id: 3,
        src: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&h=800&fit=crop&q=80",
        alt: "Embroidered kurta detail",
      },
    ],
  },
  {
    id: 2,
    title: "Golden Hour",
    subtitle: "Where tradition meets twilight magic",
    description: "Capturing the ethereal beauty of dusk, our festive collection glimmers with gold thread work and warm sunset tones.",
    images: [
      {
        id: 4,
        src: "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=600&h=900&fit=crop&q=80",
        alt: "Golden festive wear",
      },
      {
        id: 5,
        src: "https://images.unsplash.com/photo-1609748340878-f98f30805a84?w=800&h=600&fit=crop&q=80",
        alt: "Jewelry and textile detail",
        span: "col",
      },
      {
        id: 6,
        src: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=900&fit=crop&q=80",
        alt: "Evening celebration wear",
      },
    ],
  },
  {
    id: 3,
    title: "Heritage Reimagined",
    subtitle: "Ancient crafts through a contemporary lens",
    description: "We honor the artisans who keep traditional techniques alive, reimagining timeless crafts for the modern woman.",
    images: [
      {
        id: 7,
        src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&h=800&fit=crop&q=80",
        alt: "Traditional craft in modern design",
        span: "both",
      },
      {
        id: 8,
        src: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&h=800&fit=crop&q=80",
        alt: "Hand embroidery detail",
      },
      {
        id: 9,
        src: "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=600&h=800&fit=crop&q=80",
        alt: "Artisan craftsmanship",
      },
    ],
  },
];

const featuredLooks = [
  {
    id: 1,
    title: "The Wedding Guest",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&h=1000&fit=crop&q=80",
    products: ["Pink Anarkali Suit", "Gold Jhumkas", "Embroidered Clutch"],
    link: "/wedding",
  },
  {
    id: 2,
    title: "Festival Ready",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&h=1000&fit=crop&q=80",
    products: ["Yellow Floral Dress", "Statement Bangles", "Kolhapuri Heels"],
    link: "/festive",
  },
  {
    id: 3,
    title: "Office Elegance",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&h=1000&fit=crop&q=80",
    products: ["Blue Kurta Set", "Minimal Studs", "Leather Tote"],
    link: "/collections",
  },
];

const Lookbook = () => {
  const [selectedImage, setSelectedImage] = useState<LookbookImage | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero */}
        <section className="relative h-[70vh] md:h-[85vh] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1920&h=1080&fit=crop&q=80)`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/10 to-background" />
          </div>
          <div className="container-wide relative h-full flex flex-col justify-end pb-16 md:pb-24">
            <p className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-primary-foreground/90 mb-4 animate-fade-up">
              Winter 2024
            </p>
            <h1 
              className="font-display text-5xl md:text-7xl lg:text-8xl text-primary-foreground font-light leading-none mb-6 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              The Art of<br />Dressing
            </h1>
            <p 
              className="text-lg md:text-xl text-primary-foreground/80 max-w-lg mb-8 animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              An editorial journey through our latest collection, 
              celebrating the beauty of traditional craftsmanship.
            </p>
          </div>
        </section>

        {/* Editorial Sections */}
        {editorialSections.map((section, sectionIndex) => (
          <section key={section.id} className="py-20 md:py-32">
            <div className="container-wide">
              {/* Section Header */}
              <div 
                className={`max-w-2xl mb-12 md:mb-16 ${
                  sectionIndex % 2 === 1 ? "ml-auto text-right" : ""
                }`}
              >
                <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                  {section.subtitle}
                </p>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light mb-6">
                  {section.title}
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {section.description}
                </p>
              </div>

              {/* Image Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {section.images.map((image, imageIndex) => (
                  <Dialog key={image.id}>
                    <DialogTrigger asChild>
                      <button
                        className={`group relative overflow-hidden rounded-lg cursor-zoom-in ${
                          image.span === "row"
                            ? "col-span-2"
                            : image.span === "col"
                            ? "row-span-2"
                            : image.span === "both"
                            ? "col-span-2 row-span-2"
                            : ""
                        }`}
                        style={{
                          aspectRatio: image.span === "col" ? "3/4" : image.span === "both" ? "16/9" : "3/4",
                        }}
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl p-0 bg-transparent border-0">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
                      />
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Shop The Look */}
        <section className="py-20 md:py-32 bg-secondary">
          <div className="container-wide">
            <div className="text-center mb-12 md:mb-16">
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                Curated Outfits
              </p>
              <h2 className="section-title">Shop The Look</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {featuredLooks.map((look, index) => (
                <div
                  key={look.id}
                  className="group animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-6">
                    <img
                      src={look.image}
                      alt={look.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Link
                      to={look.link}
                      className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <Button className="w-full btn-gold">
                        Shop This Look
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-medium mb-2">
                    {look.title}
                  </h3>
                  <ul className="space-y-1">
                    {look.products.map((product) => (
                      <li key={product} className="text-sm text-muted-foreground">
                        {product}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Behind The Scenes */}
        <section className="py-20 md:py-32">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
                  Behind The Scenes
                </p>
                <h2 className="section-title mb-6">
                  Crafting Stories,<br />Stitch by Stitch
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Every piece in our collection tells a story. From the first sketch to the 
                  final stitch, our artisans pour their hearts into creating garments that 
                  honor tradition while embracing modernity.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  This lookbook is a tribute to their craft—a visual celebration of the 
                  hands that weave, embroider, and transform fabric into art.
                </p>
                <Link to="/collections">
                  <Button className="btn-outline-gold">
                    Explore The Collection
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] rounded-lg overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=800&h=1000&fit=crop&q=80"
                    alt="Artisan at work"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-48 h-48 md:w-64 md:h-64 rounded-lg overflow-hidden border-4 border-background shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=400&fit=crop&q=80"
                    alt="Fabric detail"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="py-20 md:py-32 bg-primary/5">
          <div className="container-wide">
            <div className="max-w-4xl mx-auto text-center">
              <blockquote className="font-display text-2xl md:text-4xl lg:text-5xl font-light leading-relaxed text-foreground/80 mb-8">
                "Fashion is about dressing according to what's fashionable. 
                Style is more about being yourself."
              </blockquote>
              <cite className="text-muted-foreground not-italic">
                — Oscar de la Renta
              </cite>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Lookbook;
