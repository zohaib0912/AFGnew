import type { Metadata } from "next";
import { TechnologyPageContent } from "@/components/about/TechnologyPageContent";

export const metadata: Metadata = {
  title: "How we use technology in FM",
  description:
    "How Allied Force Group keeps records of facilities work for your building. Call 0333 577 9988 to ask how a job on your site would be recorded.",
  alternates: { canonical: "/technology" },
  robots: { index: false, follow: true },
};

export default function TechnologyPage() {
  return <TechnologyPageContent />;
}
