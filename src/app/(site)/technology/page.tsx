import type { Metadata } from "next";
import { TechnologyPageContent } from "@/components/about/TechnologyPageContent";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "The records Allied Force Group keeps for your building: maintenance, water and energy records, and what a useful record holds.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyPage() {
  return <TechnologyPageContent />;
}
