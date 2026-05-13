"use client";

import { motion } from "framer-motion";
import type React from "react";
import { Droplet, Heart, Sparkles, Wrench } from "lucide-react";
import LuxurySectionReveal from "@/components/luxury/LuxurySectionReveal";

type ExpertiseItem = {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: "gold" | "primary";
};

const items: ExpertiseItem[] = [
  {
    title: "Spiritual-grade selection",
    description:
      "We prioritize resonance, texture, and authenticity—before any stringing begins.",
    icon: Sparkles,
    accent: "gold",
  },
  {
    title: "Ritual cleansing & intention",
    description:
      "Traditional cleansing practices paired with modern care standards for consistent quality.",
    icon: Droplet,
    accent: "gold",
  },
  {
    title: "Hand-finished craftsmanship",
    description:
      "Artisans hand-string each piece with precision, comfort, and premium detailing.",
    icon: Wrench,
    accent: "gold",
  },
  {
    title: "Modern wearable comfort",
    description:
      "Built for meditation-ready everyday use—balanced fit, refined finish.",
    icon: Heart,
    accent: "gold",
  },
];

export default function ExpertiseGrid() {
  return (
    <section id="expertise" className="relative py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <LuxurySectionReveal>
              <p className="text-xs font-body tracking-[0.35em] text-primary uppercase">
                EXPERTISE
              </p>
            </LuxurySectionReveal>
            <LuxurySectionReveal delayMs={70}>
              <h2 className="mt-4 font-heading text-3xl sm:text-4xl leading-[1.08] text-foreground">
                Precision craft.
                <span className="block text-gradient-gold">Intention built-in.</span>
              </h2>
            </LuxurySectionReveal>
            <LuxurySectionReveal delayMs={120}>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground font-body leading-relaxed">
                From selection to intention, every decision is designed to keep your practice grounded—clean, premium, and authentic.
              </p>
            </LuxurySectionReveal>
          </div>

          <div className="lg:col-span-8">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-gold/10 via-transparent to-primary/10 blur-3xl opacity-70"
              />

              <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2">
                {items.map((it, idx) => {
                  const Icon = it.icon;
                  return (
                    <motion.article
                      key={it.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-5 shadow-[0_0_0_1px_rgba(198,167,105,0.06)]"
                    >
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold/15 via-transparent to-transparent" />
                      <div className="relative">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/20 to-transparent flex items-center justify-center text-gold">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="font-heading text-lg text-foreground">{it.title}</h3>
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground font-body leading-relaxed">
                          {it.description}
                        </p>
                        <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

