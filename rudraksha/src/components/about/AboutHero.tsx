"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AuroraBackground } from "@/components/luxury/AuroraBackground";
import LuxurySectionReveal from "@/components/luxury/LuxurySectionReveal";
import { SectionSeparator } from "./SectionSeparator";

export default function AboutHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="about-title" className="relative">
      <AuroraBackground className="px-4 lg:px-8" showRadialGradient>
        <div className="mx-auto max-w-6xl py-14 md:py-20">
          <SectionSeparator label="ABOUT" className="px-0" />

          <div className="mt-8 grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <LuxurySectionReveal>
                <h1
                  id="about-title"
                  className="font-heading text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-foreground"
                >
                  A craft born in
                  <span className="block text-gradient-gold">Nepal. Styled for the future.</span>
                </h1>
              </LuxurySectionReveal>

              <LuxurySectionReveal delayMs={80} className="mt-5">
                <p className="text-base sm:text-lg text-muted-foreground font-body leading-relaxed max-w-xl">
                  We are dedicated to bringing the sacred energy of Rudraksha beads and handcrafted spiritual jewelry from the heart of Nepal to seekers worldwide.
                </p>
              </LuxurySectionReveal>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <LuxurySectionReveal delayMs={140}>
                  <a
                    href="#mission"
                    className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-5 py-3 text-sm font-body text-foreground shadow-[0_0_0_1px_rgba(198,167,105,0.08)] hover:bg-white/10 transition-colors"
                  >
                    Explore our story
                    <motion.span
                      aria-hidden="true"
                      className="ml-2 inline-flex"
                      animate={reduceMotion ? undefined : { x: [0, 4, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
                    >
                      ↗
                    </motion.span>
                  </a>
                </LuxurySectionReveal>

                <LuxurySectionReveal delayMs={200}>
                  <a
                    href="#values"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold/15 via-gold/5 to-transparent border border-gold/30 px-5 py-3 text-sm font-body text-foreground/90 hover:bg-gradient-to-r hover:from-gold/20 hover:via-gold/10 hover:to-transparent transition-all"
                  >
                    Our values
                  </a>
                </LuxurySectionReveal>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3 max-w-sm">
                <LuxurySectionReveal delayMs={240}>
                  <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md px-4 py-4">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-gold/20 via-transparent to-transparent" />
                    <p className="text-xs tracking-[0.22em] uppercase text-primary font-body">ORIGIN</p>
                    <p className="mt-2 font-heading text-lg text-foreground">Kathmandu</p>
                    <p className="mt-1 text-sm text-muted-foreground">Handcrafted in Nepal</p>
                  </div>
                </LuxurySectionReveal>

                <LuxurySectionReveal delayMs={280}>
                  <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md px-4 py-4">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-gold/20 via-transparent to-transparent" />
                    <p className="text-xs tracking-[0.22em] uppercase text-primary font-body">FOCUS</p>
                    <p className="mt-2 font-heading text-lg text-foreground">Meditation-ready</p>
                    <p className="mt-1 text-sm text-muted-foreground">Energy & intention</p>
                  </div>
                </LuxurySectionReveal>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="relative">
                <div className="absolute -inset-6 bg-gradient-to-r from-gold/10 via-transparent to-transparent blur-2xl" aria-hidden="true" />

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-3xl border border-white/15 bg-white/5 backdrop-blur-md overflow-hidden shadow-[0_0_0_1px_rgba(198,167,105,0.10)]"
                >
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-[radial-gradient(500px_circle_at_20%_15%,rgba(198,167,105,0.10),transparent_55%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08),transparent_40%)]" />
                  </div>

                  <div className="aspect-[4/3]">
                    <motion.img
                      src="/images/images5.jpg"
                      alt="Handcrafted rudraksha jewelry"
                      className="h-full w-full object-cover [mask-image:radial-gradient(circle_at_35%_30%,black,transparent_70%)]"
                      initial={{ scale: 1.04, filter: "saturate(1.05) contrast(1.02)" }}
                      whileHover={reduceMotion ? undefined : { scale: 1.06 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>

                  <div className="absolute -bottom-3 left-6 right-6">
                    <div className="rounded-2xl border border-white/10 bg-background/70 backdrop-blur-md p-4 shadow-xl">
                      <p className="text-xs tracking-[0.26em] uppercase text-primary font-body">SIGNATURE PROCESS</p>
                      <div className="mt-2 flex items-center justify-between">
                        <p className="font-heading text-base text-foreground">Selection → Cleansing → Intention</p>
                        <motion.div
                          aria-hidden="true"
                          className="h-9 w-9 rounded-xl border border-gold/30 bg-gradient-to-br from-gold/20 to-transparent flex items-center justify-center text-gold"
                          whileHover={reduceMotion ? undefined : { rotate: -6, y: -1 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          ✦
                        </motion.div>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Traditional rituals, premium finish, modern availability.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-gold/10 blur-2xl" aria-hidden="true" />
                <div className="absolute -bottom-12 -left-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </AuroraBackground>
    </section>
  );
}

