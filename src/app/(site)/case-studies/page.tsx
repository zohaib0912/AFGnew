import type { Metadata } from "next";
import { CaseStudiesPageContent } from "@/components/about/CaseStudiesPageContent";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Security-led facilities work across logistics, commercial, healthcare and education estates: what was in scope, how it was delivered and what the client saw.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return <CaseStudiesPageContent />;
}
