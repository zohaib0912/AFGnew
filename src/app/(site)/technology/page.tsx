import type { Metadata } from "next";
import { TechnologyPageContent } from "@/components/about/TechnologyPageContent";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "How Allied Force Group uses reporting, inspections and monitoring to support service delivery.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyPage() {
  return <TechnologyPageContent />;
}
