import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { homeFaqs } from "@/content/company";
import { buildMetadata } from "@/lib/metadata";
import { getAllArticles } from "@/lib/insights";
import { HomeHero } from "@/components/sections/home-hero";
import { JourneysSection } from "@/components/sections/journeys";
import { ServicesOverviewSection } from "@/components/sections/services-overview";
import { TechnologyGridSection } from "@/components/sections/technology-grid";
import { GeoFocusSection } from "@/components/sections/geo-focus";
import { OperatingModelSection } from "@/components/sections/operating-model";
import { ProcessSection } from "@/components/sections/process";
import { DifferentiatorsSection } from "@/components/sections/differentiators";
import { FounderSection } from "@/components/sections/founder";
import { InsightsPreviewSection } from "@/components/sections/insights-preview";
import { FaqSection } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} | ASEAN Market Entry & Enterprise Sales for Technology Companies`,
  description:
    "Singapore-based ASEAN market entry and outsourced enterprise sales partner for international technology companies. Market validation, fractional ASEAN sales leadership and Southeast Asia channel development.",
  path: "/",
  absoluteTitle: true,
  hasOwnImage: true,
});

export default function HomePage() {
  const articles = getAllArticles();
  return (
    <>
      <HomeHero />
      <JourneysSection />
      <ServicesOverviewSection />
      <TechnologyGridSection />
      <GeoFocusSection />
      <OperatingModelSection />
      <ProcessSection />
      <DifferentiatorsSection />
      <FounderSection />
      <InsightsPreviewSection articles={articles} />
      <FaqSection faqs={homeFaqs} />
      <CtaBand />
    </>
  );
}
