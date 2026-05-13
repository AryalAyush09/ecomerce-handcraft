"use client";

import { motion } from "framer-motion";
import LuxurySectionReveal from "@/components/luxury/LuxurySectionReveal";

const highlights = [
  {
    year: "01",
    title: "Ritual-ready cleansing",
    body: "A premium cleansing cycle that keeps your practice grounded—clean, consistent, intentional.",
  },
  {
    year: "02",
    title: "Energized intention",
    body: "Traditional care with modern finish standards—so each piece feels refined from day one.",
  },
  {
    year: "03",
    title: "Comfort-first stringing",
    body: "Balanced wear for meditation and daily life. Premium threading that stays comfortable." ,
  },
];

export default function ExperienceHighlights() {
  return (
    <section id="experience" className="relative py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <LuxurySectionReveal>
              <p className="text-xs font-body tracking-[0.35em] text-primary uppercase">EXPERIENCE</p>
            </LuxurySectionReveal>
            <LuxurySectionReveal delayMs={70}>
              <h2 className="mt-4 font-heading text-3xl sm:text-4xl leading-[1.08] text-foreground">
                Every detail is engineered for
                <span className="block text-gradient-gold">your daily ritual.</span>
              </h2>
            </LuxurySectionReveal>
            <LuxurySectionReveal delayMs={120}>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground font-body leading-relaxed">
                From cleansing to energizing and finishing, we keep the process intentional and consistent—so your practice feels premium.
              </p>
            </LuxurySectionReveal>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-md p-2 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-70 bg-[radial-gradient(700px_circle_at_20%_10%,rgba(198,167,105,0.18),transparent_55%)]"
              />
              <div className="relative space-y-3 p-4 sm:p-6">
                {highlights.map((h, idx) => (
                  <motion.article
                    key={h.year}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex flex-col sm:flex-row gap-5 sm:items-start rounded-3xl border border-white/10 bg-background/40 p-5 hover:border-gold/30 transition-colors"
                  >
                    <div className="flex items-center justify-start">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/20 to-transparent text-gold font-heading">
                        {h.year}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-lg text-foreground">{h.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground font-body leading-relaxed">
                        {h.body}
                      </p>
                      <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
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

