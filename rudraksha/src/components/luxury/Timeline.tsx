"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface TimelineItem {
  period: string;
  title: string;
  description: string;
  icon?: LucideIcon;
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Timeline({
  items,
  className = "",
}: TimelineProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20% 0px" }}
    >
      {/* Vertical line */}
      <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent -translate-x-1/2" />

      <div className="space-y-12 relative">
        {items.map((item, index) => {
          const Icon = item.icon;
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className={`relative flex items-start md:items-stretch ${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
              } gap-6`}
            >
              {/* Timeline node */}
              <div className="absolute left-0 md:left-1/2 -translate-x-1/2 top-6 z-10">
                <div className="w-3 h-3 rounded-full bg-gold shadow-lg shadow-gold/40 ring-4 ring-background" />
              </div>

              {/* Content card */}
              <div
                className={`flex-1 relative rounded-2xl border border-border/30 bg-card/50 backdrop-blur-sm p-6 shadow-sm shadow-gold/5 hover:shadow-md hover:shadow-gold/10 transition-all duration-500 ${
                  index !== items.length - 1 ? "before:absolute before:top-full before:left-8 before:right-8 before:h-8 before:bg-gradient-to-b before:from-gold/5 before:to-transparent" : ""
                }`}
              >
                {/* Gold accent top border */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                
                <div className="flex items-center gap-3 mb-3">
                  {Icon && (
                    <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center">
                      <Icon className="h-4 w-4 text-gold" />
                    </div>
                  )}
                  <span className="text-xs font-body tracking-[0.2em] text-gold uppercase">
                    {item.period}
                  </span>
                </div>
                <h3 className="text-lg font-heading text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Offset spacer for alternating layout */}
              <div className="hidden md:block w-0" />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}