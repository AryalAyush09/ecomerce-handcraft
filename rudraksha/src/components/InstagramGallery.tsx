import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram, Heart, ExternalLink } from "lucide-react";

const galleryItems = [
  { id: 1, image: "https://images.unsplash.com/photo-1584030373081-f37b4bb6a921?w=600&q=80", category: "Pashmina" },
  { id: 2, image: "https://images.unsplash.com/photo-1590734095414-2c6b79c6a26c?w=600&q=80", category: "Artisan" },
  { id: 3, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80", category: "Handicraft" },
  { id: 4, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80", category: "Shawls" },
  { id: 5, image: "https://images.unsplash.com/photo-1590734095414-2c6b79c6a26c?w=600&q=80", category: "Heritage" },
  { id: 6, image: "https://images.unsplash.com/photo-1584030373081-f37b4bb6a921?w=600&q=80", category: "Craft" },
  { id: 7, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80", category: "Loom" },
  { id: 8, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80", category: "Texture" },
  { id: 9, image: "https://images.unsplash.com/photo-1590734095414-2c6b79c6a26c?w=600&q=80", category: "Threads" },
];

const InstagramGallery = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-20 lg:py-28 bg-warmWhite">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-softBeige border border-gold/20 mb-4">
            <Instagram size={14} className="text-gold" />
            <span className="text-xs font-body tracking-[0.2em] text-deepBrown uppercase font-semibold">
              @himalayacrafts
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-heading text-deepBrown mb-4">
            Follow Our Journey
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto font-body">
            Discover the artistry behind our products. Follow us on Instagram for behind-the-scenes content, 
            artisan stories, and exclusive previews.
          </p>
        </motion.div>

        {/* Pinterest Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`break-inside-avoid relative group cursor-pointer ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-luxury">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.category}
                  className={`w-full object-cover transition-transform duration-700 ${
                    hoveredId === item.id ? "scale-110" : "scale-100"
                  }`}
                  loading="lazy"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-warmWhite/90 backdrop-blur-sm rounded-full flex items-center justify-center mb-2">
                    <Heart size={18} className="text-charcoal" />
                  </div>
                  <div className="flex items-center gap-2 bg-warmWhite/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Instagram size={14} className="text-charcoal" />
                    <span className="text-xs font-semibold text-charcoal">View on Instagram</span>
                  </div>
                </div>

                {/* Category Tag */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                  <span className="px-3 py-1.5 bg-warmWhite/95 backdrop-blur-sm text-deepBrown text-xs font-body font-medium rounded-full shadow-sm">
                    {item.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://instagram.com/himalayacrafts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 gradient-instagram text-white rounded-lg font-body font-semibold text-sm tracking-[0.15em] uppercase hover:opacity-90 transition-all duration-300 group"
            style={{
              background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)'
            }}
          >
            <Instagram size={18} />
            <span>Follow @himalayacrafts</span>
            <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramGallery;
