"use client";

import { motion } from "framer-motion";

interface BentoCard {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
  background?: React.ReactNode;
}

interface BentoGridProps {
  items: BentoCard[];
  className?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function BentoGrid({ items, className = "" }: BentoGridProps) {
  return (
    <motion.div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border/20 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20% 0px" }}
    >
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          variants={itemVariants}
          className={`relative bg-card/50 backdrop-blur-sm p-6 hover:bg-card/70 transition-all duration-500 ${
            index === 0 ? "md:col-span-2 md:row-span-2" : ""
          } ${item.className || ""}`}
        >
          {/* Glow background on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold/5 via-transparent to-transparent rounded-xl" />
          
          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute top-0 right-0 w-px h-8 bg-gold/30" />
            <div className="absolute top-0 right-0 h-px w-8 bg-gold/30" />
          </div>

          {item.icon && (
            <div className="relative mb-4 w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold">
              {item.icon}
            </div>
          )}
          <h3 className="text-base font-heading text-foreground mb-2 relative">
            {item.title}
          </h3>
          <p className="text-sm text-muted-foreground font-body leading-relaxed relative">
            {item.description}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}