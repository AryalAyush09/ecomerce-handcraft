import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Hand, Sparkles } from "lucide-react";

const artisanStories = [
  {
    name: "Maya Sharma",
    role: "Master Weaver, 45 years experience",
    location: "Kathmandu Valley",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    quote: "Every thread I weave carries prayers for those who will wear it.",
  },
  {
    name: "Tenzing Lama",
    role: "Pashmina Spinner, 3rd generation",
    location: "Pokhara region",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    quote: "The mountain goats give us their finest; we give them our respect and care.",
  },
  {
    name: "Sita Gurung",
    role: "Embroidery Artist, 30 years experience",
    location: "Patan, Lalitpur",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80",
    quote: "Each stitch tells a story of Nepal's rich artistic heritage.",
  },
];

const ArtisanStory = () => {
  return (
    <section className="py-20 lg:py-32 bg-softBeige/20 relative">
      {/* Premium gradient background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warmWhite border border-gold/20 mb-4">
            <Heart size={14} className="text-gold" />
            <span className="text-xs font-body tracking-[0.2em] text-deepBrown uppercase font-semibold">
              Human Craft
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-deepBrown mb-4">
            Meet Our Artisans
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body leading-relaxed">
            Behind every pashmina and handicraft is a skilled artisan with generations of knowledge.
            Discover the faces and stories behind our collection.
          </p>
        </motion.div>

        {/* Artisan Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-16">
          {artisanStories.map((artisan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group relative"
            >
              <div className="bg-warmWhite rounded-2xl overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-500">
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={artisan.image}
                    alt={artisan.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

                  {/* Floating icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-warmWhite/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Sparkles size={16} className="text-gold" />
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-warmWhite">
                  <h3 className="text-xl font-heading mb-1">{artisan.name}</h3>
                  <p className="text-sm text-gold mb-3 font-body tracking-[0.1em] uppercase">
                    {artisan.role}
                  </p>
                  <p className="text-xs text-warmWhite/80 leading-relaxed mb-2">
                    {artisan.location}
                  </p>
                </div>
              </div>

              {/* Quote (appears on hover) */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute -top-4 left-1/2 -translate-x-1/2 bg-charcoal text-warmWhite px-6 py-3 rounded-lg shadow-luxury-lg z-10 max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <p className="text-sm font-body italic">"{artisan.quote}"</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <Link
            to="/about"
            className="inline-flex items-center gap-3 border-2 border-deepBrown text-deepBrown px-10 py-4 rounded-lg font-body font-medium text-sm tracking-[0.15em] uppercase hover:bg-deepBrown hover:text-warmWhite transition-all duration-500 group"
          >
            <Hand size={16} className="group-hover:scale-110 transition-transform" />
            <span>Our Craftsmanship Story</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ArtisanStory;
