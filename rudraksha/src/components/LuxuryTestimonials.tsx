import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Eleanor Russell",
    country: "United Kingdom",
    flag: "🇬🇧",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    quote: "The pashmina shawl exceeded all expectations. The craftsmanship is impeccable, and you can feel the love and care woven into every thread. A true heirloom piece.",
    rating: 5,
    verified: true,
  },
  {
    id: 2,
    name: "Jean-Pierre Dubois",
    country: "France",
    flag: "🇫🇷",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    quote: "I've purchased pashmina from many suppliers, but none compare to the quality and authenticity of Himalaya. The attention to detail is extraordinary.",
    rating: 5,
    verified: true,
  },
  {
    id: 3,
    name: "Sofia Andersson",
    country: "Sweden",
    flag: "🇸🇪",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    quote: "The artisan story behind each piece makes it even more special. My scarf has become my most cherished accessory—soft, warm, and beautifully made.",
    rating: 5,
    verified: true,
  },
  {
    id: 4,
    name: "Hiroshi Tanaka",
    country: "Japan",
    flag: "🇯🇵",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    quote: "Exceptional quality and stunning beauty. The packaging itself was a work of art. This is luxury at its finest—ethical, authentic, and exquisite.",
    rating: 5,
    verified: true,
  },
  {
    id: 5,
    name: "Isabella Martinez",
    country: "Spain",
    flag: "🇪🇸",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
    quote: "Fast shipping, beautiful packaging, and the pashmina is absolutely divine. I can feel the difference between genuine pashmina and anything else I've owned.",
    rating: 5,
    verified: true,
  },
];

const LuxuryTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideChange = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      if (newDirection > 0) {
        return prev === testimonials.length - 1 ? 0 : prev + 1;
      } else {
        return prev === 0 ? testimonials.length - 1 : prev - 1;
      }
    });
  };

  useEffect(() => {
    const timer = setInterval(() => slideChange(1), 6000);
    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section className="py-20 lg:py-28 bg-softBeige/20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-20 right-20 w-56 h-56 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-body tracking-[0.4em] text-gold uppercase font-semibold">
            Testimonials
          </span>
          <h2 className="text-3xl lg:text-4xl font-heading text-deepBrown mt-3">
            Voices of Our Community
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto font-body">
            Trusted by discerning collectors worldwide
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[380px] flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute w-full"
              >
                <div className="bg-warmWhite rounded-3xl p-8 lg:p-12 shadow-luxury-lg border border-gold/10">
                  {/* Quote Icon */}
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                    <Quote size={20} className="text-charcoal" />
                  </div>

                  <div className="flex flex-col md:flex-row gap-8 pt-4">
                    {/* Customer Image */}
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-4 border-gold/20 shadow-luxury">
                        <img
                          src={currentTestimonial.image}
                          alt={currentTestimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Country Flag & Verified Badge */}
                      <div className="flex items-center justify-center gap-2 mt-4">
                        <span className="text-2xl">{currentTestimonial.flag}</span>
                        <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-center md:text-left">
                      {/* Rating */}
                      <div className="flex justify-center md:justify-start gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < currentTestimonial.rating ? "fill-gold text-gold" : "text-softBeige"}
                          />
                        ))}
                      </div>

                      {/* Quote */}
                      <blockquote className="text-lg lg:text-xl font-body text-deepBrown leading-relaxed mb-4">
                        "{currentTestimonial.quote}"
                      </blockquote>

                      {/* Author */}
                      <div className="flex flex-col">
                        <p className="font-heading text-deepBrown font-semibold text-lg">
                          {currentTestimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {currentTestimonial.country}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={() => slideChange(-1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-12 h-12 bg-warmWhite rounded-full shadow-luxury flex items-center justify-center text-deepBrown hover:bg-softBeige hover:text-charcoal transition-all duration-300 group hidden md:flex"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => slideChange(1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-12 h-12 bg-warmWhite rounded-full shadow-luxury flex items-center justify-center text-deepBrown hover:bg-softBeige hover:text-charcoal transition-all duration-300 group hidden md:flex"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "bg-deepBrown w-8"
                    : "bg-deepBrown/30 hover:bg-deepBrown/50"
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LuxuryTestimonials;
