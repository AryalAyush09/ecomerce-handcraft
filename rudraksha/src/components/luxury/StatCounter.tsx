"use client";

import { useInView } from "react-intersect-observer";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import { LucideIcon } from "lucide-react";

interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon?: LucideIcon;
}

interface StatCounterProps {
  stats: StatItem[];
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function AnimatedCounter({ value, suffix, prefix }: { value: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    const interval = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{String(count).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}{suffix}
    </span>
  );
}

export default function StatCounter({ stats, className = "" }: StatCounterProps) {
  return (
    <motion.div
      className={`grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20% 0px" }}
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="group relative text-center"
          >
            <div className="relative inline-flex items-center justify-center mb-3">
              {Icon && (
                <Icon className="h-6 w-6 text-gold mb-2 group-hover:scale-110 transition-transform duration-500" />
              )}
            </div>
            <div className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-1">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
              />
            </div>
            <p className="text-sm text-muted-foreground font-body tracking-wide uppercase">
              {stat.label}
            </p>
            {/* gold accent line */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-[2px] w-8 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        );
      })}
    </motion.div>
  );
}