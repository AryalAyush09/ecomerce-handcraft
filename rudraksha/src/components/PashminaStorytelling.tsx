import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const PashminaStorytelling = () => {
  return (
    <section className="py-20 lg:py-32 bg-warmWhite relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-softBeige/30 to-transparent" />
        <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Cinematic Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-luxury-lg">
              <img
                src="https://images.unsplash.com/photo-1590734095414-2c6b79c6a26c?w=1200&q=80"
                alt="Pashmina weaving process"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
                <p className="text-gold font-body text-sm tracking-[0.2em] uppercase mb-2">Heritage</p>
                <h3 className="text-2xl lg:text-3xl font-heading text-warmWhite">
                  Centuries of Mastery
                </h3>
              </div>
            </div>

            {/* Decorative floating element */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-softBeige rounded-full blur-xl z-[-1]" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/10 rounded-full blur-2xl z-[-1]" />
          </motion.div>

          {/* Right: Luxury Editorial Storytelling */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-xs font-body tracking-[0.4em] text-gold uppercase font-semibold mb-4 block">
              The Art of Pashmina
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading text-deepBrown mb-8 leading-tight">
              Woven with Soul,<br />Crafted with Love
            </h2>

            <div className="space-y-6 text-muted-foreground font-body text-base lg:text-lg leading-relaxed">
              <p>
                In the heart of the Himalayas, where the air is crisp and the traditions run deep, 
                our artisans create pashmina that is more than fabric—it's a piece of living heritage.
              </p>
              <p>
                Each thread is hand-spun from the finest undercoat of the Himalayan mountain goat, 
                then woven on traditional wooden looms by master craftspeople whose families have 
                perfected this art over centuries.
              </p>
              <p>
                The result is a textile of unmatched softness, warmth, and elegance—a true testament 
                to the patience, skill, and devotion of Nepal's weaving communities.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-gold/20">
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-heading text-gold">200+</p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Artisans</p>
              </div>
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-heading text-gold">500+</p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Years Heritage</p>
              </div>
              <div className="text-center">
                <p className="text-3xl lg:text-4xl font-heading text-gold">100%</p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Authentic</p>
              </div>
            </div>

            <div className="mt-10">
              <Link
                to="/craftsmanship"
                className="inline-flex items-center gap-3 bg-charcoal text-warmWhite px-8 py-4 rounded-lg font-body font-medium text-sm tracking-wide hover:bg-deepBrown transition-all duration-500 group"
              >
                <span>Discover Our Heritage</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PashminaStorytelling;
