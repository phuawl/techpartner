import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { getAllArticles } from "@/lib/insights";
import { HomeHero } from "@/components/sections/home-hero";
import { FounderBand } from "@/components/sections/founder-band";
import { JourneysSection } from "@/components/sections/journeys";
import { ServicesRowsSection } from "@/components/sections/services-rows";
import { TechnologyGridSection } from "@/components/sections/technology-grid";
import { LaunchProgrammeSection } from "@/components/sections/launch-programme";
import { AdvantagesSection } from "@/components/sections/differentiators";
import { GeoFocusSection } from "@/components/sections/geo-focus";
import { InsightsPreviewSection } from "@/components/sections/insights-preview";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} | Outsourced Asia-Pacific Enterprise Software Sales`,
  description:
    "Singapore-based, founder-led outsourced sales for enterprise technology vendors across Asia-Pacific, starting with Southeast Asia. We help cybersecurity, cloud infrastructure, DevOps and AI software companies win enterprise customers and build channels.",
  path: "/",
  absoluteTitle: true,
  hasOwnImage: true,
});

/**
 * Homepage, ordered for busy executives: proposition, credibility, fit,
 * offer, proof of focus, entry offer, differentiation, coverage, thinking,
 * action. Detailed methodology and FAQs live on the subpages.
 */
export default function HomePage() {
  const articles = getAllArticles();
  return (
    <>
      <HomeHero />
      <FounderBand />
      <JourneysSection />
      <ServicesRowsSection />
      <TechnologyGridSection />
      <LaunchProgrammeSection />
      <AdvantagesSection />
      <GeoFocusSection />
      <InsightsPreviewSection articles={articles} />
      <CtaBand />
    </>
  );
}
