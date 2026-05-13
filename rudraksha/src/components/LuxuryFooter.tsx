import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin, Heart } from "lucide-react";

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/himalayacrafts" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/himalayacrafts" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com/himalayacrafts" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com/@himalayacrafts" },
];

const footerLinks = {
  shop: [
    { label: "All Products", to: "/products" },
    { label: "New Arrivals", to: "/products?sort=newest" },
    { label: "Best Sellers", to: "/products?sort=popular" },
    { label: "Collections", to: "/collections" },
    { label: "Sale", to: "/products?sort=sale" },
  ],
  information: [
    { label: "Our Story", to: "/about" },
    { label: "Craftsmanship", to: "/craftsmanship" },
    { label: "Sustainability", to: "/sustainability" },
    { label: "Careers", to: "/careers" },
    { label: "Press", to: "/press" },
  ],
  customerCare: [
    { label: "Contact Us", to: "/contact" },
    { label: "FAQs", to: "/faq" },
    { label: "Shipping Info", to: "/shipping" },
    { label: "Returns & Exchanges", to: "/returns" },
    { label: "Size Guide", to: "/size-guide" },
  ],
};

const LuxuryFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-charcoal via-charcoal to-charcoal-light text-warmWhite relative overflow-hidden">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-20 right-20 w-56 h-56 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <h3 className="text-3xl lg:text-4xl font-heading tracking-[0.15em] text-gold mb-1">
                HIMALAYA
              </h3>
              <p className="text-xs tracking-[0.2em] uppercase text-warmWhite/60 font-body">
                Pashmina & Handicrafts
              </p>
            </Link>
            <p className="text-warmWhite/70 text-sm leading-relaxed max-w-sm font-body mb-6">
              Crafting luxury from the Himalayas since 1998. Every piece tells a story of heritage, 
              handcrafted by skilled Nepalese artisans using traditional techniques.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-warmWhite/10 border border-gold/20 flex items-center justify-center text-warmWhite hover:bg-gold hover:text-charcoal transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="text-sm font-heading tracking-[0.15em] text-gold uppercase mb-5">
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.to}
                    className="text-sm text-warmWhite/70 hover:text-gold transition-colors hover:translate-x-1 inline-block duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information Column */}
          <div>
            <h4 className="text-sm font-heading tracking-[0.15em] text-gold uppercase mb-5">
              Information
            </h4>
            <ul className="space-y-3">
              {footerLinks.information.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.to}
                    className="text-sm text-warmWhite/70 hover:text-gold transition-colors hover:translate-x-1 inline-block duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care Column */}
          <div>
            <h4 className="text-sm font-heading tracking-[0.15em] text-gold uppercase mb-5">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.customerCare.map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.to}
                    className="text-sm text-warmWhite/70 hover:text-gold transition-colors hover:translate-x-1 inline-block duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="mt-6 pt-6 border-t border-gold/20 space-y-3">
              <a
                href="mailto:hello@himalayacrafts.com"
                className="flex items-center gap-3 text-sm text-warmWhite/70 hover:text-gold transition-colors"
              >
                <Mail size={14} className="text-gold" />
                hello@himalayacrafts.com
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center gap-3 text-sm text-warmWhite/70 hover:text-gold transition-colors"
              >
                <Phone size={14} className="text-gold" />
                +1 (234) 567-890
              </a>
              <div className="flex items-center gap-3 text-sm text-warmWhite/70">
                <MapPin size={14} className="text-gold" />
                Kathmandu, Nepal
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gold/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-warmWhite/50 font-body">
            <p>&copy; {currentYear} Himalaya Pashmina & Handicrafts. All rights reserved.</p>
            <span className="flex items-center gap-1">
              Made with <Heart size={10} className="text-red-400 fill-red-400" /> in Nepal
            </span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-warmWhite/50 hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-warmWhite/50 hover:text-gold transition-colors">
              Terms of Service
            </Link>
            <div className="flex items-center gap-2">
              {/* Payment icons placeholder */}
              <div className="flex gap-2">
                {['VISA', 'MC', 'AMEX', 'PP'].map((p) => (
                  <div key={p} className="px-2 py-1 bg-warmWhite/10 rounded text-[9px] font-medium tracking-wider">
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LuxuryFooter;
