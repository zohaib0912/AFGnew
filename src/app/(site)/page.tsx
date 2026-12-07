import type { Metadata } from "next";
import {
  ApproachSection,
  GroupFamilySection,
  HeroSection,
  HomeFaqSection,
  ServicesPreview,
  SectorsPreview,
  TechnologyPreview,
  TrustStrip,
  WhyAlliedForceSection,
} from "@/components/home/HomeSections";
import { OurStorySection } from "@/components/home/OurStorySection";
import { CTABand } from "@/components/ui/CTABand";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Facilities Management UK",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <OurStorySection />
      <ServicesPreview />
      <WhyAlliedForceSection />
      <GroupFamilySection />
      <SectorsPreview />
      <ApproachSection />
      <TechnologyPreview />
      <HomeFaqSection />
      <CTABand
        title="Start with the site you are least happy with"
        subtitle="We will walk it, write the scope down, and price against what we have written."
        buttonText="Discuss Your Requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
