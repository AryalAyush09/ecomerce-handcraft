"use client";

import { motion } from "framer-motion";
import LuxurySectionReveal from "@/components/luxury/LuxurySectionReveal";

export default function BentoGrid() {
  const cards = [
    {
      title: "Origin-first selection",
      body: "We start with resonance—texture, look, and intention—so your ritual begins with authenticity.",
      span: "lg:col-span-6",
    },
    {
      title: "Cleansing ritual",
      body: "A refined cleanse cycle designed to honor tradition while keeping your experience consistent.",
      span: "lg:col-span-3",
    },
    {
      title: "Energizing intention",
      body: "Each piece is treated with care that supports your meditation and daily practice.",
      span: "lg:col-span-3",
    },
    {
      title: "Hand-finished comfort",
      body: "Soft edges, premium stringing, and wearable balance—built for repeated use.",
      span: "lg:col-span-4",
    },
    {
      title: "Quality checks",
      body: "We verify details end-to-end: consistency, finish, and readiness to ship.",
      span: "lg:col-span-4",
    },
    {
      title: "World-class delivery",
      body: "Protected packing and premium handling—so Nepal reaches you in perfect condition.",
      span: "lg:col-span-4",
    },
  ];

  return (
    <section id="values" className="relative py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <LuxurySectionReveal>
              <p className="text-xs font-body tracking-[0.35em] text-primary uppercase">VALUES & PROCESS</p>
            </LuxurySectionReveal>
            <LuxurySectionReveal delayMs={70}>
              <h2 className="mt-4 font-heading text-3xl sm:text-4xl leading-[1.08] text-foreground">
                Built like a premium product.
                <span className="block text-gradient-gold">Crafted like a ritual.</span>
              </h2>
            </LuxurySectionReveal>
            <LuxurySectionReveal delayMs={120}>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground font-body leading-relaxed">
                A modern, minimalist pipeline—without losing the sacred origin of every Rudraksha piece.
              </p>
            </LuxurySectionReveal>
          </div>

          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/5 backdrop-blur-md p-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-80 bg-[radial-gradient(700px_circle_at_15%_10%,rgba(198,167,105,0.18),transparent_55%)]"
              />

              <div className="relative grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-6">
                {cards.map((c, idx) => (
                  <motion.article
                    key={c.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className={`group col-span-1 ${c.span} rounded-[1.7rem] bg-background/55 backdrop-blur-md border border-white/10 p-5 hover:border-gold/30 transition-all duration-500 overflow-hidden relative`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold/15 via-transparent to-transparent"
                    />

                    <div className="relative">
                      <h3 className="font-heading text-lg text-foreground">
                        {c.title}
                      </h3>
                      <p className="mt-3 text-sm text-muted-foreground font-body leading-relaxed">
                        {c.body}
                      </p>

                      <div className="mt-5 h-px w-16 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

