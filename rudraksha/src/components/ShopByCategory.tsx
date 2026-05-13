import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Category {
  id: number | string;
  name: string;
  description?: string;
  imageUrl?: string;
  images?: string[];
  productCount?: number;
}

const ShopByCategory = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://localhost:8090/api/categories");
        const json = await res.json();
        if (json.success && json.data) {
          setCategories(json.data);
        }
      } catch {
        // Fallback categories if API fails
        setCategories([
          { id: 1, name: "Pashmina Shawls", description: "Luxury handwoven shawls", imageUrl: "https://images.unsplash.com/photo-1584030373081-f37b4bb6a921?w=600&q=80", productCount: 12 },
          { id: 2, name: "Cashmere Wrap", description: "Premium cashmere blends", imageUrl: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80", productCount: 8 },
          { id: 3, name: "Handicrafts", description: "Handmade artifacts", imageUrl: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80", productCount: 15 },
          { id: 4, name: "Home Decor", description: "Luxury home accents", imageUrl: "https://images.unsplash.com/photo-1590734095414-2c6b79c6a26c?w=600&q=80", productCount: 10 },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (isLoading) {
    return (
      <section className="py-20 lg:py-28 bg-warmWhite">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-8 w-48 bg-softBeige/50 rounded mx-auto animate-pulse mb-4" />
            <div className="h-10 w-72 bg-softBeige/50 rounded mx-auto animate-pulse" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[4/3] bg-softBeige/50 rounded-2xl animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 lg:py-28 bg-warmWhite relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 noise-bg opacity-30" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-body tracking-[0.35em] text-deepBrown uppercase mb-3">
            Explore
          </p>
          <h2 className="text-3xl lg:text-4xl font-heading text-deepBrown mb-4">
            Shop by Category
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto font-body">
            Discover our curated collections, each telling a unique story of Himalayan craftsmanship
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {categories.map((category, index) => {
            // Make every 3rd item span full width on desktop
            const isWide = index === 0 || index === 3;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`break-inside-avoid ${isWide ? 'md:col-span-2' : ''}`}
              >
                <Link
                  to={`/products?category=${category.id}`}
                  className="group relative block overflow-hidden rounded-2xl md:rounded-3xl shadow-luxury hover:shadow-luxury-lg transition-all duration-500"
                >
                  <div className={`relative ${isWide ? 'aspect-[21/9]' : 'aspect-[4/3]'}`}>
                    {/* Image */}
                    <img
                      src={category.images?.[0] || category.imageUrl}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                    {/* Corner accent */}
                    <div className="absolute top-4 right-4 w-12 h-12 bg-warmWhite/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-warmWhite/20 transition-colors">
                      <ArrowRight size={18} className="text-warmWhite group-hover:translate-x-1 transition-transform" />
                    </div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-sm text-gold font-body tracking-[0.15em] uppercase mb-2"
                      >
                        {category.name}
                      </motion.p>
                      <h3 className="text-xl lg:text-2xl font-heading text-warmWhite mb-2">
                        {category.name}
                      </h3>
                      {category.description && (
                        <p className="text-sm text-warmWhite/80 mb-4 line-clamp-2 font-body">
                          {category.description}
                        </p>
                      )}
                      {category.productCount && (
                        <span className="text-xs text-warmWhite/70 font-body">
                          {category.productCount} Products
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-3 px-10 py-4 bg-charcoal text-warmWhite rounded-lg font-body font-semibold text-sm tracking-[0.15em] uppercase hover:bg-deepBrown transition-all duration-500 group"
          >
            <span>Browse All Categories</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ShopByCategory;
