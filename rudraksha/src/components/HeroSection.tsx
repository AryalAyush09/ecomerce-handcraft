import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// Cinematic Hero Slides Data
const heroSlides = [
  {
    id: 1,
    title: "Authentic Himalayan Pashmina",
    subtitle: "Handmade by skilled artisans from Nepal",
    image: "https://images.unsplash.com/photo-1584030373081-f37b4bb6a921?w=1920&q=80",
    cta: "Shop Collection",
    link: "/products"
  },
  {
    id: 2,
    title: "Handcrafted with Love",
    subtitle: "Each piece tells a story of heritage and artistry",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1920&q=80",
    cta: "Explore Craftsmanship",
    link: "/craftsmanship"
  },
  {
    id: 3,
    title: "Timeless Elegance",
    subtitle: "Luxury woven into every thread of authentic Nepalese handicrafts",
    image: "https://images.unsplash.com/photo-1590734095414-2c6b79c6a26c?w=1920&q=80",
    cta: "Discover Our Story",
    link: "/about"
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden pt-[88px] lg:pt-[96px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].title}
              className="w-full h-full object-cover object-center"
            />
            {/* Cinematic Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/40 via-transparent to-charcoal/40" />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="container mx-auto px-4 lg:px-8 text-center z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl mx-auto"
            >
               {/* Main Title */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-heading font-medium leading-[1.1] mb-6 sm:mb-8 text-warmWhite">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="block drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                >
                  {heroSlides[currentSlide].title}
                </motion.span>
              </h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-lg sm:text-2xl lg:text-3xl text-warmWhite/90 font-body max-w-2xl mx-auto mb-10 sm:mb-14 leading-relaxed"
              >
                {heroSlides[currentSlide].subtitle}
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Link
                  to={heroSlides[currentSlide].link}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-gold via-gold-light to-gold text-charcoal px-10 py-4 rounded-lg font-body font-semibold text-sm tracking-[0.15em] uppercase hover:shadow-gold-lg hover:scale-105 transition-all duration-500 group"
                >
                  <span>{heroSlides[currentSlide].cta}</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Left/Right Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 lg:left-12 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-16 lg:h-16 bg-warmWhite/10 backdrop-blur-md border border-gold/20 rounded-full flex items-center justify-center text-warmWhite hover:bg-warmWhite/20 hover:border-gold/40 transition-all duration-300 group hidden md:flex"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 lg:right-12 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-16 lg:h-16 bg-warmWhite/10 backdrop-blur-md border border-gold/20 rounded-full flex items-center justify-center text-warmWhite hover:bg-warmWhite/20 hover:border-gold/40 transition-all duration-300 group hidden md:flex"
        aria-label="Next slide"
      >
        <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
              index === currentSlide
                ? "bg-gold w-10 scale-110"
                : "bg-warmWhite/40 hover:bg-warmWhite/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 right-8 hidden lg:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-warmWhite/60 font-body">
          Scroll to explore
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold/60 to-transparent mx-auto mt-2" />
      </motion.div>
    </section>
  );
};

export default HeroSection;