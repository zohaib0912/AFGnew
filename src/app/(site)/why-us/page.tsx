import type { Metadata } from "next";
import { pageTitle } from "@/lib/seo";
import { ApproachPageContent } from "@/components/about/ApproachPageContent";

export const metadata: Metadata = {
  title: pageTitle("Why Choose Our London Facilities Management Team"),
  description:
    "Why choose Allied Force Group: a London-based facilities management company with six services and a clear starting price for a building Health Check.",
  alternates: { canonical: "/why-us" },
};

export default function WhyUsPage() {
  return <ApproachPageContent />;
}
