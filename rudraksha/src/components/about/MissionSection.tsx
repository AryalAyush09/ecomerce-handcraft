"use client";

import { motion } from "framer-motion";
import LuxurySectionReveal from "@/components/luxury/LuxurySectionReveal";

const promises = [
  {
    title: "Authenticity, verified by craft",
    description:
      "Each bead is selected for spiritual resonance and finished with care that respects tradition.",
  },
  {
    title: "Meditation-forward design",
    description:
      "Comfortable wear, intentional stringing, and premium finishing—built for everyday ritual.",
  },
  {
    title: "Nepal to the world",
    description:
      "Sourced from the heart of Nepal and delivered globally with premium attention to detail.",
  },
];

export default function MissionSection() {
  return (
    <section id="mission" className="relative py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">

          <div className="lg:col-span-5">
            <LuxurySectionReveal delayMs={20}>
              <p className="text-xs font-body tracking-[0.35em] text-primary uppercase">
                OUR MISSION
              </p>
            </LuxurySectionReveal>
            <LuxurySectionReveal delayMs={70}>
              <h2 className="mt-4 font-heading text-3xl sm:text-4xl leading-[1.08] text-foreground">
                Sacred energy,
                <span className="block text-gradient-gold">crafted with intention.</span>
              </h2>
            </LuxurySectionReveal>
            <LuxurySectionReveal delayMs={120}>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground font-body leading-relaxed">
                To provide authentic, spiritually charged Rudraksha beads and jewelry that support meditation, healing, and spiritual growth, while preserving traditional Nepalese craftsmanship.
              </p>
            </LuxurySectionReveal>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-sm">
              {["Selection", "Cleansing", "Energizing", "Stringing"].map((t, i) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md px-4 py-3"
                >
                  <p className="text-xs tracking-[0.28em] uppercase text-primary font-body">
                    Step {i + 1}
                  </p>
                  <p className="mt-1 font-heading text-base text-foreground">{t}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <LuxurySectionReveal delayMs={50}>
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 backdrop-blur-md shadow-[0_0_0_1px_rgba(198,167,105,0.10)]">
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(600px_circle_at_20%_20%,rgba(198,167,105,0.18),transparent_55%)]" />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.10),transparent_40%)]" />

                <div className="relative grid gap-4 p-5 sm:p-7 md:grid-cols-3">
                  {promises.map((p, idx) => (
                    <motion.article
                      key={p.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className="group rounded-2xl border border-white/10 bg-background/40 p-4 hover:border-gold/30 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-xl border border-gold/25 bg-gradient-to-br from-gold/20 to-transparent text-gold">
                          {idx + 1}
                        </div>
                        <div>
                          <h3 className="font-heading text-lg text-foreground">{p.title}</h3>
                          <p className="mt-2 text-sm text-muted-foreground font-body leading-relaxed">
                            {p.description}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.article>
                  ))}
                </div>
              </div>
            </LuxurySectionReveal>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <LuxurySectionReveal delayMs={140}>
                <p className="text-sm text-muted-foreground font-body">
                  A premium, minimalist process—built for resonance and refined for modern life.
                </p>
              </LuxurySectionReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

