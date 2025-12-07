import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Sparkles, Leaf, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-[center_30%]"
            style={{ 
              backgroundImage: `url(https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1920&q=80)`
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
          </div>
          <div className="container-wide relative h-full flex items-center">
            <div className="max-w-xl text-primary-foreground">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-light mb-4 animate-fade-up" 
                  style={{ animationDelay: '0.2s', opacity: 0 }}>
                Our Story
              </h1>
              <p className="text-lg md:text-xl opacity-90 animate-fade-up"
                 style={{ animationDelay: '0.4s', opacity: 0 }}>
                Celebrating the art of Indian craftsmanship
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-24">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="space-y-6">
                <span className="text-primary font-medium tracking-wider uppercase text-sm">
                  Since 2020
                </span>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light">
                  Weaving Dreams, <br />One Stitch at a Time
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Born from a passion for preserving India's rich textile heritage, our journey 
                    began in the vibrant lanes of Jaipur. We set out with a simple mission: to bring 
                    the finest handcrafted ethnic wear to the modern woman.
                  </p>
                  <p>
                    Every piece in our collection tells a story — of artisans who have perfected 
                    their craft over generations, of fabrics that speak of tradition, and of designs 
                    that bridge the gap between heritage and contemporary fashion.
                  </p>
                  <p>
                    We believe that true luxury lies in the details: the delicate hand embroidery, 
                    the vibrant natural dyes, the soft drape of pure fabrics. Each garment is a 
                    celebration of this belief.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80" 
                    alt="Artisan at work"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-lg">
                  <p className="font-display text-4xl font-semibold">500+</p>
                  <p className="text-sm opacity-90">Artisans Employed</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="section-title mb-4">What We Stand For</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our values guide everything we do, from sourcing materials to delivering to your doorstep
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Heart,
                  title: "Made with Love",
                  description: "Each piece is crafted with care by skilled artisans who pour their heart into every stitch"
                },
                {
                  icon: Sparkles,
                  title: "Authentic Craftsmanship",
                  description: "We preserve traditional techniques like hand block printing, bandhani, and chikankari"
                },
                {
                  icon: Leaf,
                  title: "Sustainable Practices",
                  description: "We use natural dyes, organic fabrics, and ethical production methods"
                },
                {
                  icon: Award,
                  title: "Quality First",
                  description: "Premium fabrics and meticulous attention to detail in every garment"
                }
              ].map((value, index) => (
                <div 
                  key={value.title}
                  className="bg-background p-8 rounded-lg text-center group hover:shadow-lg transition-all duration-300
                           animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center
                                group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <value.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-medium mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Craftsmanship Section */}
        <section className="py-16 md:py-24">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-square rounded-lg overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80" 
                      alt="Hand embroidery"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/5] rounded-lg overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80" 
                      alt="Fabric draping"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-[4/5] rounded-lg overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80" 
                      alt="Artisan weaving"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square rounded-lg overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1594913503632-a8d636e6e8b5?w=600&q=80" 
                      alt="Block printing"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="order-1 lg:order-2 space-y-6">
                <span className="text-primary font-medium tracking-wider uppercase text-sm">
                  Heritage
                </span>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light">
                  The Art of <br />Indian Textiles
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    India's textile traditions are among the oldest in the world, with techniques 
                    passed down through countless generations. We work directly with artisan 
                    communities to keep these ancient crafts alive.
                  </p>
                  <p>
                    From the intricate Chikankari of Lucknow to the vibrant Bandhani of Rajasthan, 
                    each technique requires years of practice to master. Our artisans are not just 
                    craftspeople — they are keepers of a cultural legacy.
                  </p>
                </div>
                <Link to="/collections">
                  <Button className="btn-gold mt-4">
                    Explore Our Collection
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container-wide text-center">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light mb-6">
              Join Our Journey
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
              Be part of a movement that celebrates tradition, empowers artisans, 
              and brings timeless elegance to your wardrobe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/collections">
                <Button variant="secondary" size="lg">
                  Shop Now
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground 
                                                               hover:bg-primary-foreground hover:text-primary">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;