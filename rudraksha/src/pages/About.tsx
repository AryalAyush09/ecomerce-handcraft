import Layout from "@/components/Layout";
import { AuroraBackground } from "@/components/luxury/AuroraBackground";
import {
  AboutHero,
  MissionSection,
  ExpertiseGrid,
  ExperienceHighlights,
  StatCounter,
  BentoGrid,
  Marquee,
  CTASection,
} from "@/components/about";

export default function About() {
  return (
    <Layout>
      <div className="relative">
        <AuroraBackground className="absolute inset-0 -z-10" showRadialGradient />

        <AboutHero />
        <MissionSection />
        <ExpertiseGrid />
        <ExperienceHighlights />
        <Marquee className="px-4 sm:px-8" />
        <StatCounter
          stats={[
            { label: "Artisans", value: 18, suffix: "+" },
            { label: "Craft steps", value: 24, suffix: "+" },
            { label: "Years refined", value: 10, suffix: "+" },
            { label: "Ritual-ready", value: 365, suffix: "/yr" },
          ]}
          className="-mt-4"
        />
        <BentoGrid />
        <CTASection />
      </div>
    </Layout>
  );
}

