"use client";

import { motion } from "framer-motion";

interface SectionSeparatorProps {
  className?: string;
  label?: string;
}

export function SectionSeparator({ className = "", label }: SectionSeparatorProps) {
  return (
    <div className={`relative py-16 flex items-center justify-center ${className}`}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/5 to-transparent"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      />
      <div className="relative flex items-center gap-4 w-full max-w-md">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        {label && (
          <span className="text-xs font-body tracking-[0.3em] text-gold uppercase whitespace-nowrap">
            {label}
          </span>
        )}
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gold/30 to-transparent" />
      </div>
    </div>
  );
}

export function SpotlightEffect({
  className = "",
  size = 600,
}: { className?: string; size?: number }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 opacity-30 ${className}`}
      style={{
        background: `radial-gradient(${size}px circle at 50% 20%, rgba(198, 167, 105, 0.05), transparent 70%)`,
      }}
    />
  );
}

interface BlurGradientProps {
  className?: string;
  from?: string;
  to?: string;
}

export function BlurGradient({
  className = "",
  from = "from-gold/5",
  to = "to-transparent",
}: BlurGradientProps) {
  return (
    <div
      className={`absolute inset-0 bg-gradient-to-b ${from} ${to} backdrop-blur-[80px] opacity-50 pointer-events-none ${className}`}
    />
  );
}