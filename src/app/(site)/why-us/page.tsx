import type { Metadata } from "next";
import { ApproachPageContent } from "@/components/about/ApproachPageContent";

export const metadata: Metadata = {
  title: "Why choose Allied Force Group",
  description:
    "Why building managers talk to Allied Force Group: six facilities management services, one facilities team for your building, and a simple way to get a quote.",
  alternates: { canonical: "/why-us" },
};

export default function WhyUsPage() {
  return <ApproachPageContent />;
}
