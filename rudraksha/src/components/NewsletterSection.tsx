import { motion } from "framer-motion";
import { Mail, Sparkles } from "lucide-react";

const NewsletterSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-deepBrown relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1.5" fill="currentColor" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      {/* Decorative orbs */}
      <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-56 h-56 rounded-full bg-gold/10 blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6">
              <Sparkles size={14} className="text-gold" />
              <span className="text-xs font-body tracking-[0.2em] text-gold uppercase font-semibold">
                Exclusive Access
              </span>
            </div>

            <h2 className="text-3xl lg:text-5xl font-heading text-warmWhite mb-6 leading-tight">
              Join Our Himalayan Community
            </h2>

            <p className="text-lg text-warmWhite/80 font-body leading-relaxed mb-10 max-w-xl mx-auto">
              Be the first to discover new collections, artisan stories, and exclusive offers.
              Experience the luxury of the Himalayas delivered to your inbox.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="text-center">
                <p className="text-2xl font-heading text-gold mb-1">Early Access</p>
                <p className="text-sm text-warmWhite/70">New collections before everyone</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-heading text-gold mb-1">Artisan Stories</p>
                <p className="text-sm text-warmWhite/70">Behind-the-scenes content</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-heading text-gold mb-1">Exclusive</p>
                <p className="text-sm text-warmWhite/70">Members-only discounts</p>
              </div>
            </div>

            {/* Email signup form */}
            <form className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-warmWhite/50"
                  />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-warmWhite/10 border border-gold/30 rounded-lg py-4 pl-12 pr-4 text-warmWhite placeholder-warmWhite/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 font-body"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="bg-gold text-charcoal px-8 py-4 rounded-lg font-body font-semibold text-sm tracking-[0.1em] uppercase hover:bg-gold-light transition-all duration-300 whitespace-nowrap"
                >
                  Subscribe
                </motion.button>
              </div>
              <p className="text-xs text-warmWhite/50 mt-3 font-body">
                No spam, unsubscribe anytime.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
