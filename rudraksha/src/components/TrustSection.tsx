import { motion } from "framer-motion";
import { Shield, Truck, Award, Handshake } from "lucide-react";

const trustFeatures = [
  {
    icon: Shield,
    title: "100% Handmade",
    description: "Each piece crafted by skilled Nepalese artisans using traditional techniques passed down through generations",
  },
  {
    icon: Award,
    title: "Ethical Sourcing",
    description: "Sustainably sourced materials with fair trade practices, supporting local communities and preserving heritage",
  },
  {
    icon: Truck,
    title: "Authentic Pashmina",
    description: "Certified genuine pashmina and Himalayan handicrafts with traceability to their origin",
  },
  {
    icon: Handshake,
    title: "Worldwide Delivery",
    description: "Carefully packaged and shipped globally with insurance and tracking for a premium experience",
  },
];

const TrustSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-softBeige/30 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-56 h-56 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-body tracking-[0.35em] text-deepBrown uppercase mb-3">Our Promise</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading text-deepBrown">
            The Himalaya Difference
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {trustFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative"
            >
              <div className="bg-warmWhite rounded-2xl p-8 lg:p-10 shadow-luxury hover:shadow-luxury-lg transition-all duration-500 border border-gold/10 hover:border-gold/20 text-center">
                {/* Icon */}
                <div className="w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-6 rounded-2xl bg-softBeige/50 flex items-center justify-center group-hover:bg-softBeige transition-colors duration-500">
                  <feature.icon size={32} className="text-deepBrown group-hover:text-deepBrown/80 transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-lg lg:text-xl font-heading text-deepBrown mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-body">
                  {feature.description}
                </p>
              </div>

              {/* Corner accent (hidden by default, shown on hover) */}
              <div className="absolute -top-1 -right-1 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 22H22L12 2Z" fill="url(#gold-gradient)" />
                  <defs>
                    <linearGradient id="gold-gradient" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#C6A769" />
                      <stop offset="1" stopColor="#A68B5B" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
