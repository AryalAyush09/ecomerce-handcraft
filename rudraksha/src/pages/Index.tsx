import React from "react";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import FeaturedProductsSection from "@/components/FeaturedProductsSection";
import ShopByCategory from "@/components/ShopByCategory";
import PashminaStorytelling from "@/components/PashminaStorytelling";
import ArtisanStory from "@/components/ArtisanStory";
import LuxuryTestimonials from "@/components/LuxuryTestimonials";
import InstagramGallery from "@/components/InstagramGallery";
import BlogJournal from "@/components/BlogJournal";
import NewsletterSection from "@/components/NewsletterSection";
import LuxuryFooter from "@/components/LuxuryFooter";
import { motion } from "framer-motion";
import LuxurySectionReveal from "@/components/luxury/LuxurySectionReveal";

// Import for FeaturedProducts
import { ArrowRight, Sparkles } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <HeroSection />

      {/* Trust Section */}
      <TrustSection />

      {/* Featured Products */}
      <section className="py-16 lg:py-24 bg-softBeige/20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-10"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={14} className="text-gold" />
                <span className="text-xs font-body tracking-[0.3em] text-deepBrown uppercase font-semibold">
                  Curated Selection
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading text-deepBrown">
                Featured Collection
              </h2>
            </div>
            <a
              href="/products"
              className="hidden sm:flex items-center gap-2 text-sm font-body font-medium text-deepBrown hover:text-gold-dark transition-colors group"
            >
              <span>View All Products</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
        <LuxurySectionReveal>
          <FeaturedProductsSection />
        </LuxurySectionReveal>
      </section>

      {/* Shop by Category */}
      <ShopByCategory />

      {/* Premium Campaign Banners */}
      <section className="py-16 lg:py-20 bg-warmWhite">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Winter Collection */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 relative overflow-hidden rounded-3xl aspect-[16/9] group"
            >
              <img
                src="https://images.unsplash.com/photo-1590734095414-2c6b79c6a26c?w=1000&q=80"
                alt="Winter Collection"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-12">
                <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">Winter 2024</p>
                <h3 className="text-3xl lg:text-4xl text-warmWhite font-heading mb-4">
                  Embrace the Cold in Style
                </h3>
                <a
                  href="/products?collection=winter"
                  className="inline-flex items-center gap-2 bg-gold text-charcoal px-6 py-3 rounded-lg font-body font-medium text-sm hover:bg-gold-light transition-all w-max"
                >
                  <span>Explore</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>

            {/* Sustainable Luxury */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative overflow-hidden rounded-3xl aspect-[9/16] lg:aspect-auto group"
            >
              <img
                src="https://images.unsplash.com/photo-1584030373081-f37b4bb6a921?w=600&q=80"
                alt="Sustainable Luxury"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-8">
                <p className="text-gold text-xs tracking-[0.2em] uppercase mb-2">Ethical</p>
                <h3 className="text-2xl text-warmWhite font-heading mb-2">Sustainable Luxury</h3>
                <p className="text-sm text-warmWhite/80 mb-4">
                  Eco-friendly pashmina that respects nature and tradition
                </p>
                <a
                  href="/products?collection=sustainable"
                  className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium"
                >
                  <span>Learn More</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pashmina Storytelling */}
      <PashminaStorytelling />

      {/* Artisan Story */}
      <ArtisanStory />

      {/* Testimonials */}
      <LuxuryTestimonials />

      {/* Instagram Gallery */}
      <InstagramGallery />

      {/* Blog/Journal */}
      <BlogJournal />

      {/* Promo Banner */}
      <section className="py-16 lg:py-20 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-dark/20 via-transparent to-gold-dark/20" />
        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-5xl font-heading text-warmWhite mb-4">
                Experience the Art of Pashmina
              </h2>
              <p className="text-lg text-warmWhite/80 leading-relaxed font-body">
                Explore our handcrafted collection, where every piece is a masterpiece 
                created by skilled artisans using centuries-old techniques.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex justify-center lg:justify-end"
            >
              <a
                href="/products"
                className="inline-flex items-center gap-4 bg-gold text-charcoal px-10 py-5 rounded-lg font-body font-semibold text-sm tracking-[0.15em] uppercase hover:bg-gold-light transition-all duration-500 group shadow-gold-lg"
              >
                <span>Shop Collection</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSection />
    </Layout>
  );
};

export default Index;
