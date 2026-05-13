"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

type Stat = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export default function StatCounter({
  stats,
  className = "",
}: {
  stats: Stat[];
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    amount: 0.3,
    margin: "-20% 0px",
    once: true,
  });


  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (inView) setStarted(true);
  }, [inView]);



  const format = useMemo(
    () =>
      (n: number) =>
        String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","),
    []
  );

  return (
    <section ref={ref} className={`relative py-14 lg:py-20 ${className}`} aria-label="About stats">

      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, idx) => (
            <StatCard
              key={s.label}
              stat={s}
              index={idx}
              started={started}
              format={format}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  index,
  started,
  format,
}: {
  stat: Stat;
  index: number;
  started: boolean;
format: (n: number) => string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;

    const duration = 1600;
    const steps = 60;
    const increment = stat.value / steps;
    const interval = duration / steps;

    let current = 0;
    const t = window.setInterval(() => {
      current += increment;
      if (current >= stat.value) {
        setCount(stat.value);
        window.clearInterval(t);
      } else {
        setCount(Math.floor(current));
      }
    }, interval);

    return () => window.clearInterval(t);
  }, [started, stat.value]);

  return (
    <motion.div
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md px-6 py-7 shadow-[0_0_0_1px_rgba(198,167,105,0.07)]"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20% 0px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold/10 via-transparent to-primary/10"
      />
      <div className="relative">
        <div className="text-4xl font-heading font-bold text-foreground tabular-nums">
          {stat.prefix}
          {format(count)}
          {stat.suffix}
        </div>
        <p className="mt-3 text-sm font-body tracking-wide uppercase text-muted-foreground">
          {stat.label}
        </p>
        <div className="mt-6 h-px w-14 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
}

