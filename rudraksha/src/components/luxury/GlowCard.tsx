"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  gradient?: string;
  [key: string]: any;
}

export default function GlowCard({
  children,
  className = "",
  gradient = "from-gold/10 via-transparent to-gold/5",
  ...props
}: GlowCardProps) {
  return (
    <motion.div
      className={`relative rounded-2xl border border-white/10 bg-gradient-to-br ${gradient} backdrop-blur-xl p-px before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl before:bg-gradient-to-br before:from-white/5 before:via-transparent before:to-transparent before:opacity-0 before:transition-opacity hover:before:opacity-100 ${className}`}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      <div className="relative rounded-[calc(1rem-1px)] bg-card/95 backdrop-blur-sm p-6">
        {children}
      </div>
    </motion.div>
  );
}