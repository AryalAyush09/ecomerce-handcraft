"use client";

import { motion, useReducedMotion } from "framer-motion";

const defaultItems = [
  "AUTHENTIC",
  "SPIRITUALLY-CHARGED",
  "NEPAL ORIGIN",
  "HAND-FINISHED",
  "MEDITATION-READY",
  "PREMIUM CARE",
  "INTENTION FIRST",
];

export default function Marquee({
  items = defaultItems,
  className = "",
}: {
  items?: string[];
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  const doubled = [...items, ...items];

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.0),rgba(0,0,0,0.25),rgba(0,0,0,0.0))] dark:bg-[linear-gradient(to_right,rgba(0,0,0,0.0),rgba(0,0,0,0.35),rgba(0,0,0,0.0))]" />
      <div className="relative overflow-hidden rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
        <motion.div
          className="flex gap-10 whitespace-nowrap px-6 py-3"
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, -50 * (items.length / 2)],
                }
          }
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 18,
                  repeat: Infinity,
                  ease: "linear",
                }
          }
        >
          {doubled.map((t, idx) => (
            <span
              key={`${t}-${idx}`}
              className="text-xs font-body tracking-[0.35em] uppercase text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

