import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { getAllArticles } from "@/lib/insights";
import { HomeHero } from "@/components/sections/home-hero";
import { JourneysSection } from "@/components/sections/journeys";
import { IdealVendorsSection } from "@/components/sections/ideal-vendors";
import { ServicesRowsSection } from "@/components/sections/services-rows";
import { TechnologyGridSection } from "@/components/sections/technology-grid";
import { LaunchProgrammeSection } from "@/components/sections/launch-programme";
import { AdvantagesSection } from "@/components/sections/differentiators";
import { GeoFocusSection } from "@/components/sections/geo-focus";
import { InsightsPreviewSection } from "@/components/sections/insights-preview";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} | Enterprise Technology Commercialisation in Asia-Pacific`,
  description:
    "Singapore-based enterprise technology commercialisation: market validation, sales leadership and channel development for software vendors across Asia-Pacific.",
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
      <JourneysSection />
      <IdealVendorsSection tone="canvas" />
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
