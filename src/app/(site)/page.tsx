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
import { RichSections } from "@/components/service/RichSections";
import { homeContent } from "@/content/rich/home";
import { pageTitle } from "@/lib/seo";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = {
  title: pageTitle("Facilities Management Company in London"),
  description:
    "Allied Force Group is a facilities management company based in London. Six services for your building, from Integrated and Hard FM to Water compliance.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <OurStorySection />
      <ServicesPreview />
      <RichSections sections={homeContent.sections} />
      <WhyAlliedForceSection />
      <GroupFamilySection />
      <SectorsPreview />
      <ApproachSection />
      <TechnologyPreview />
      <HomeFaqSection />
      <CTABand
        title="Start with the site you are least happy with"
        subtitle="Tell us about the building and the services you need, and we will come back to you with a quote."
        buttonText="Discuss Your Requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
