import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, Search, User, Heart, ChevronDown, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/craftsmanship", label: "Our Craft" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

const LuxuryHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const [currency, setCurrency] = useState("USD");

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Announcement Bar */}
      <div className="bg-charcoal text-warmWhite h-8 text-xs tracking-[0.03em] uppercase overflow-x-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-nowrap items-center justify-between min-w-0 h-full">
            {/* Left announcement items */}
            <div className="flex flex-nowrap items-center gap-x-3 lg:gap-x-4 min-w-0">
              <span className="flex items-center gap-1.5 hover:text-gold transition-colors whitespace-nowrap">
                Worldwide Shipping
              </span>
              <span className="hidden sm:flex items-center gap-1.5 hover:text-gold transition-colors whitespace-nowrap">
                100% Authentic Pashmina
              </span>
              <span className="hidden md:flex items-center gap-1.5 hover:text-gold transition-colors whitespace-nowrap">
                Handmade in Nepal
              </span>
            </div>
            {/* Right utility actions */}
            <div className="flex flex-nowrap items-center gap-x-3 lg:gap-x-4 shrink-0">
              <a href="https://wa.me/9779876543210" className="hover:text-gold transition-colors flex items-center gap-1.5 whitespace-nowrap text-gold/80">
                <MessageCircle size={12} />
                <span className="hidden lg:inline">WhatsApp</span>
              </a>
              <button className="hidden xl:flex items-center gap-1.5 hover:text-gold transition-colors whitespace-nowrap">
                {currency}
                <ChevronDown size={10} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`bg-warmWhite/90 backdrop-blur-2xl transition-shadow duration-500 ${scrolled ? "shadow-luxury" : ""}`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex items-center justify-between h-14 lg:h-16 min-w-0">
            {/* Mobile menu button */}
            <button
              className="xl:hidden p-2 text-charcoal hover:bg-softBeige/50 rounded-lg transition-colors flex-shrink-0"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

              {/* Logo */}
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="flex flex-col cursor-pointer flex-shrink-0 items-center"
              >
                <img src="/images/images5.jpg" alt="Himalaya Logo" className="h-10 w-auto lg:h-12" />
                <span className="text-[9px] tracking-[0.25em] uppercase text-gold-dark font-body leading-none mt-1">
                  HIMALAYA
                </span>
              </Link>

             {/* Desktop Navigation - xl and up */}
             <div className="hidden xl:flex items-center gap-0.5 flex-1 justify-center min-w-0 px-2 lg:px-3">
               {navLinks.map((link) => (
                 <Link
                   key={link.to}
                   to={link.to}
                   onClick={() => setIsOpen(false)}
                   className={`group relative block py-2 px-2 lg:px-2.5 text-sm font-body font-medium tracking-[0.04em] rounded-lg transition-all duration-300 whitespace-nowrap min-w-[80px] text-center ${
                     location.pathname === link.to
                       ? "text-deepBrown"
                       : "text-charcoal/70 hover:text-charcoal"
                   }`}
                 >
                   <span className="relative z-10">{link.label}</span>
                   <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-gold rounded-full transition-all duration-300 group-hover:w-4" />
                 </Link>
               ))}
             </div>

             {/* Right Actions */}
             <div className="flex items-center gap-1 lg:gap-1.5 flex-shrink-0">
               <button className="p-2 text-charcoal/70 hover:text-charcoal hover:bg-softBeige/50 rounded-lg transition-all duration-300 group">
                 <Search size={16} />
               </button>
               <button className="p-2 text-charcoal/70 hover:text-charcoal hover:bg-softBeige/50 rounded-lg transition-all duration-300 group hidden sm:block">
                 <User size={16} />
               </button>
               <button className="p-2 text-charcoal/70 hover:text-charcoal hover:bg-softBeige/50 rounded-lg transition-all duration-300 group hidden sm:block">
                 <Heart size={16} />
               </button>
               <button className="relative p-2 text-charcoal/70 hover:text-charcoal hover:bg-softBeige/50 rounded-lg transition-all duration-300 group">
                 <ShoppingBag size={16} />
                 <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-deepBrown text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                   0
                 </span>
               </button>
             </div>
          </div>
        </div>

         {/* Mobile Menu */}
         <AnimatePresence>
           {isOpen && (
             <motion.div
               initial={{ opacity: 0, height: 0 }}
               animate={{ opacity: 1, height: "auto" }}
               exit={{ opacity: 0, height: 0 }}
               className="xl:hidden bg-warmWhite/98 backdrop-blur-2xl border-t border-gold/10"
             >
               <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1.5">
                 {navLinks.map((link, i) => (
                   <motion.div
                     key={link.to}
                     initial={{ opacity: 0, x: -20 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ delay: i * 0.05 }}
                   >
                     <Link
                       to={link.to}
                       onClick={() => setIsOpen(false)}
                       className={`block py-3 px-4 text-base font-body font-medium tracking-[0.04em] rounded-lg transition-all ${
                         location.pathname === link.to
                           ? "text-deepBrown bg-softBeige/50"
                           : "text-charcoal/80 hover:text-charcoal hover:bg-softBeige/30"
                       }`}
                     >
                       {link.label}
                     </Link>
                   </motion.div>
                 ))}
                 <div className="border-t border-border/20 pt-3.5 mt-1 flex flex-col gap-2.5 text-sm text-muted-foreground">
                   <div className="flex items-center justify-between px-4">
                     <span className="text-charcoal/70">Currency</span>
                     <div className="flex gap-1.5">
                       {["USD", "EUR", "NPR"].map((c) => (
                         <button
                           key={c}
                           onClick={() => setCurrency(c)}
                           className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${currency === c ? "bg-softBeige text-charcoal" : "text-charcoal/60 hover:text-charcoal"}`}
                         >
                           {c}
                         </button>
                       ))}
                     </div>
                   </div>
                 </div>
               </div>
             </motion.div>
           )}
         </AnimatePresence>
      </nav>
    </header>
  );
};

export default LuxuryHeader;