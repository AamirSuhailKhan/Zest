"use client";

import { MotionConfig, motion, useScroll, useSpring } from "motion/react";

import { LenisProvider } from "@/components/marketing/lenis-provider";
import { ZestGlobalBackground } from "@/components/marketing/zest-global-background";
import { LandingAutomationSection } from "@/components/marketing/landing/landing-automation";
import { LandingFeaturesGrid } from "@/components/marketing/landing/landing-features";
import { LandingHero } from "@/components/marketing/landing/landing-hero";
import { LandingNav } from "@/components/marketing/landing/landing-nav";
import {
  LandingClosingAndFooter,
  LandingFaqSection,
  LandingIndustries,
  LandingPricingOverview,
} from "@/components/marketing/landing/landing-sections";
import { LandingStory } from "@/components/marketing/landing/landing-story";
import { LandingWorkspace } from "@/components/marketing/landing/landing-workspace";
import { useReducedMotion } from "@/lib/motion";
import "./zest-landing.css";

export function ZestLanding() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider>
        <div className="zl zest-marketing relative isolate min-h-screen bg-[#F5F6F8] text-[#0E1116] selection:bg-[#FEF9C3] selection:text-[#0E1116]">
          <ZestGlobalBackground />

          <motion.div
            aria-hidden="true"
            style={reducedMotion ? { scaleX: 0, opacity: 0 } : { scaleX }}
            className="fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-[#FACC15]"
          />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#FACC15] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0E1116] focus:ring-2 focus:ring-[#0E1116]"
          >
            Skip to main content
          </a>

          <LandingNav />

          <main id="main-content" className="relative z-10">
            <LandingHero />
            <LandingFeaturesGrid />
            <LandingStory />
            <LandingWorkspace />
            <LandingAutomationSection />
            <LandingIndustries />
            <LandingPricingOverview />
            <LandingFaqSection />
            <LandingClosingAndFooter />
          </main>
        </div>
      </LenisProvider>
    </MotionConfig>
  );
}
