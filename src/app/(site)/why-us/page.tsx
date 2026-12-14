import type { Metadata } from "next";
import { ApproachPageContent } from "@/components/about/ApproachPageContent";

export const metadata: Metadata = {
  title: "Why us",
  description:
    "Why choose Allied Force Group: a full facilities management company based in London, with six services and one facilities team for your building.",
  alternates: { canonical: "/why-us" },
};

export default function WhyUsPage() {
  return <ApproachPageContent />;
}
