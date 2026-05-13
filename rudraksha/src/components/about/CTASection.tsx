"use client";

import { motion, useReducedMotion } from "framer-motion";
import LuxurySectionReveal from "@/components/luxury/LuxurySectionReveal";

export default function CTASection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="cta" className="relative py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.75rem] border border-white/15 bg-white/5 backdrop-blur-md shadow-[0_0_0_1px_rgba(198,167,105,0.10)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-90"
            style={{
              background:
                "radial-gradient(900px circle at 20% 10%, rgba(198,167,105,0.22), transparent 55%), radial-gradient(700px circle at 90% 40%, rgba(99,102,241,0.10), transparent 50%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.10),transparent_40%)]"
          />

          <div className="relative grid gap-10 p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <LuxurySectionReveal>
                <p className="text-xs font-body tracking-[0.35em] text-primary uppercase">
                  Join Our Community
                </p>
              </LuxurySectionReveal>
              <LuxurySectionReveal delayMs={70}>
                <h2 className="mt-4 font-heading text-3xl sm:text-4xl leading-[1.08] text-foreground">
                  Receive spiritual insights,
                  <span className="block text-gradient-gold">new releases, premium drops.</span>
                </h2>
              </LuxurySectionReveal>
              <LuxurySectionReveal delayMs={120}>
                <p className="mt-5 text-base sm:text-lg text-muted-foreground font-body leading-relaxed max-w-xl">
                  Connect with like-minded souls on a journey of self-discovery. Subscribe for spiritual insights, new collection launches, and special offerings.
                </p>
              </LuxurySectionReveal>

              <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
                <LuxurySectionReveal delayMs={160}>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold/25 via-gold/10 to-transparent border border-gold/30 px-6 py-3 text-sm font-body text-foreground hover:bg-gradient-to-r hover:from-gold/30 hover:via-gold/15 hover:to-transparent transition-all"
                  >
                    Contact & collaborations
                    <span className="ml-2">→</span>
                  </a>
                </LuxurySectionReveal>

                <LuxurySectionReveal delayMs={200}>
                  <a
                    href="/collections"
                    className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-6 py-3 text-sm font-body text-foreground/90 hover:bg-white/10 transition-colors"
                  >
                    Explore collections
                  </a>
                </LuxurySectionReveal>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LuxurySectionReveal delayMs={220}>
                <div className="relative">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-3xl border border-white/15 bg-background/40 backdrop-blur-md overflow-hidden"
                  >
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs tracking-[0.28em] uppercase text-primary font-body">
                            TODAY’S RITUAL
                          </p>
                          <p className="mt-2 font-heading text-xl text-foreground">
                            3 minutes of intention
                          </p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/20 to-transparent text-gold">
                          ✦
                        </div>
                      </div>

                      <div className="mt-4 space-y-3">
                        {[
                          "Breath in + soften shoulders",
                          "Feel the bead’s texture",
                          "Set one intention for today",
                        ].map((line, idx) => (
                          <div
                            key={line}
                            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                          >
                            <div className="h-7 w-7 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-gold text-sm">
                              {idx + 1}
                            </div>
                            <p className="text-sm text-muted-foreground font-body">{line}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

                    <div className="p-5 flex items-center justify-between">
                      <p className="text-sm text-muted-foreground font-body">No spam. Premium cadence.</p>
                      <motion.span
                        aria-hidden="true"
                        className="text-gold font-heading"
                        animate={reduceMotion ? undefined : { x: [0, 4, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
                      >
                        ✶
                      </motion.span>
                    </div>
                  </motion.div>
                </div>
              </LuxurySectionReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

