import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const campaigns = [
  {
    id: 1,
    title: "Winter Collection",
    subtitle: "Embrace the chill with our premium pashmina wraps",
    image: "https://images.unsplash.com/photo-1590734095414-2c6b79c6a26c?w=800&q=80",
    link: "/products?collection=winter",
    color: "from-charcoal/70 to-charcoal/90",
  },
  {
    id: 2,
    title: "Sustainable Luxury",
    subtitle: "Eco-friendly pashmina for the conscious connoisseur",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80",
    link: "/products?collection=sustainable",
    color: "from-deepBrown/70 to-deepBrown/90",
  },
  {
    id: 3,
    title: "Limited Handmade",
    subtitle: "One-of-a-kind pieces crafted exclusively for you",
    image: "https://images.unsplash.com/photo-1584030373081-f37b4bb6a921?w=800&q=80",
    link: "/products?collection=limited",
    color: "from-gold-dark/70 to-gold/90",
  },
  {
    id: 4,
    title: "Festive Collection",
    subtitle: "Celebrate tradition with our celebratory range",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80",
    link: "/products?collection=festive",
    color: "from-charcoal/70 to-deepBrown/90",
  },
];

const PremiumCampaignBanners = () => {
  return (
    <section className="py-16 lg:py-24 bg-softBeige/30 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warmWhite border border-gold/20 mb-4">
            <Sparkles size={14} className="text-gold" />
            <span className="text-xs font-body tracking-[0.2em] text-deepBrown uppercase font-semibold">
              Seasonal Highlights
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading text-deepBrown">
            Curated Collections
          </h2>
        </motion.div>

        {/* Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {campaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`relative group overflow-hidden rounded-2xl lg:rounded-3xl ${index === 0 ? "lg:col-span-2" : ""}`}
            >
              <Link to={campaign.link} className="block">
                <div className="relative aspect-[16/9] lg:aspect-[21/9]">
                  {/* Background Image */}
                  <img
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${campaign.color} opacity-85 group-hover:opacity-95 transition-opacity duration-500`} />

                  {/* Content */}
                  <div className="absolute inset-0 flex items-center justify-between p-8 lg:p-12">
                    <div className="max-w-lg">
                      <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="inline-block px-4 py-1.5 bg-warmWhite/20 backdrop-blur-sm rounded-full text-warmWhite text-xs font-body tracking-[0.15em] uppercase mb-4 border border-warmWhite/20"
                      >
                        {campaign.title}
                      </motion.span>
                      <h3 className="text-2xl lg:text-4xl font-heading text-warmWhite mb-3">
                        {campaign.subtitle}
                      </h3>
                    </div>

                    {/* CTA Button */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      className="hidden lg:flex items-center gap-3 bg-warmWhite text-deepBrown px-8 py-4 rounded-lg font-body font-semibold text-sm tracking-wide group-hover:bg-gold transition-colors duration-500"
                    >
                      <span>Explore</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA (shown only on mobile for featured banner) */}
        <div className="mt-8 text-center lg:hidden">
          <Link
            to="/products?collection=winter"
            className="inline-flex items-center gap-2 bg-charcoal text-warmWhite px-8 py-3 rounded-lg font-body font-medium text-sm"
          >
            <span>View All Collections</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PremiumCampaignBanners;
