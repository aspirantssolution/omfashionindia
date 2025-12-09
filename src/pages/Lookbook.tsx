import { useState, useRef } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

// Import new lookbook images
import peachSaree from "@/assets/lookbook/peach-saree.png";
import champagneLehenga from "@/assets/lookbook/champagne-lehenga.png";
import greenSalwarKameez from "@/assets/lookbook/green-salwar-kameez.png";
import redLehenga from "@/assets/lookbook/red-lehenga.png";

interface LookbookImage {
  id: number;
  src: string;
  alt: string;
  span?: "col" | "row" | "both";
  productLink?: string;
}

interface EditorialSection {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  images: LookbookImage[];
}

const editorialSections: EditorialSection[] = [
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
    title: "Regal Elegance",
    subtitle: "Timeless pieces for the modern royal",
    description: "Discover our exclusive collection featuring intricate embroidery, luxurious fabrics, and designs that celebrate the grace of Indian craftsmanship.",
    images: [
      {
        id: 10,
        src: peachSaree,
        alt: "Peach Embroidered Salwar Suit",
        span: "row",
      },
      {
        id: 11,
        src: champagneLehenga,
        alt: "Champagne Gold Bridal Lehenga",
      },
      {
        id: 12,
        src: greenSalwarKameez,
        alt: "Emerald Green Salwar Kameez",
      },
      {
        id: 13,
        src: redLehenga,
        alt: "Royal Red Bridal Lehenga",
        span: "row",
      },
    ],
  },
  {
    id: 3,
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
    id: 4,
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

// Collect all images for lightbox navigation
const allImages: LookbookImage[] = editorialSections.flatMap((section) => section.images);

const Lookbook = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const imageRef = useRef<HTMLImageElement>(null);

  const openLightbox = (imageId: number) => {
    const index = allImages.findIndex((img) => img.id === imageId);
    setCurrentImageIndex(index >= 0 ? index : 0);
    setLightboxOpen(true);
    setIsZoomed(false);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setIsZoomed(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
    setIsZoomed(false);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
    setIsZoomed(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        {/* Hero */}
        <section className="relative h-[70vh] md:h-[85vh] overflow-hidden group">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] ease-out group-hover:scale-105"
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

              {/* Image Grid with Enhanced Hover Effects */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {section.images.map((image, imageIndex) => (
                  <button
                    key={image.id}
                    onClick={() => openLightbox(image.id)}
                    className={`group relative overflow-hidden rounded-lg cursor-pointer ${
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
                    {/* Image with zoom effect */}
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover object-top transition-all duration-700 ease-out 
                                 group-hover:scale-110 group-hover:brightness-110"
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent 
                                    opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Shine effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                                    bg-gradient-to-tr from-transparent via-primary-foreground/10 to-transparent
                                    translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    
                    {/* Zoom icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 
                                    transition-all duration-300 transform group-hover:scale-100 scale-50">
                      <div className="w-14 h-14 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center
                                      shadow-lg transform transition-transform duration-300 group-hover:scale-110">
                        <ZoomIn className="h-6 w-6 text-foreground" />
                      </div>
                    </div>

                    {/* Caption */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 
                                    transition-transform duration-500 ease-out">
                      <p className="text-primary-foreground text-sm font-medium">{image.alt}</p>
                    </div>

                    {/* Border glow effect */}
                    <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500
                                    shadow-[inset_0_0_0_2px_hsl(var(--primary)/0.3)]" />
                  </button>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* Lightbox Modal */}
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 bg-foreground/95 backdrop-blur-sm flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-background/10 hover:bg-background/20 
                         flex items-center justify-center transition-colors duration-300"
            >
              <X className="h-6 w-6 text-primary-foreground" />
            </button>

            {/* Navigation arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 md:left-8 z-10 w-12 h-12 rounded-full bg-background/10 hover:bg-background/20 
                         flex items-center justify-center transition-colors duration-300"
            >
              <ChevronLeft className="h-6 w-6 text-primary-foreground" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 md:right-8 z-10 w-12 h-12 rounded-full bg-background/10 hover:bg-background/20 
                         flex items-center justify-center transition-colors duration-300"
            >
              <ChevronRight className="h-6 w-6 text-primary-foreground" />
            </button>

            {/* Image container with zoom */}
            <div
              className={`relative max-w-[90vw] max-h-[85vh] overflow-hidden rounded-lg ${
                isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
              onClick={toggleZoom}
              onMouseMove={handleMouseMove}
            >
              <img
                ref={imageRef}
                src={allImages[currentImageIndex]?.src.replace("w=600", "w=1600").replace("w=800", "w=1600").replace("w=1200", "w=1600")}
                alt={allImages[currentImageIndex]?.alt}
                className={`transition-transform duration-300 ease-out ${
                  isZoomed ? "scale-[2.5]" : "scale-100"
                }`}
                style={
                  isZoomed
                    ? {
                        transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                        maxHeight: "85vh",
                        maxWidth: "90vw",
                        objectFit: "contain",
                      }
                    : {
                        maxHeight: "85vh",
                        maxWidth: "90vw",
                        objectFit: "contain",
                      }
                }
              />
            </div>

            {/* Image counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-primary-foreground/80 text-sm">
              {currentImageIndex + 1} / {allImages.length}
            </div>

            {/* Thumbnail strip */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2 max-w-[80vw] overflow-x-auto pb-2">
              {allImages.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(idx);
                    setIsZoomed(false);
                  }}
                  className={`flex-shrink-0 w-16 h-16 rounded overflow-hidden transition-all duration-300 ${
                    idx === currentImageIndex
                      ? "ring-2 ring-primary opacity-100 scale-110"
                      : "opacity-50 hover:opacity-80"
                  }`}
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        )}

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
                      className="w-full h-full object-cover transition-all duration-700 
                                 group-hover:scale-110 group-hover:brightness-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent 
                                    opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Animated border */}
                    <div className="absolute inset-2 rounded-lg border-2 border-primary-foreground/0 
                                    group-hover:border-primary-foreground/30 transition-all duration-500
                                    group-hover:inset-4" />
                    
                    <Link
                      to={look.link}
                      className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 
                                 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500"
                    >
                      <Button className="w-full btn-gold">
                        Shop This Look
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-medium mb-2 
                                 group-hover:text-primary transition-colors duration-300">
                    {look.title}
                  </h3>
                  <ul className="space-y-1">
                    {look.products.map((product, pIndex) => (
                      <li 
                        key={product} 
                        className="text-sm text-muted-foreground transform transition-all duration-300"
                        style={{ transitionDelay: `${pIndex * 50}ms` }}
                      >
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
                  <Button className="btn-outline-gold group">
                    Explore The Collection
                    <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
              <div className="relative group">
                <div className="aspect-[4/5] rounded-lg overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=800&h=1000&fit=crop&q=80"
                    alt="Artisan at work"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-48 h-48 md:w-64 md:h-64 rounded-lg overflow-hidden 
                                border-4 border-background shadow-lg transition-transform duration-500 
                                group-hover:scale-105 group-hover:-translate-x-2 group-hover:translate-y-2">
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
