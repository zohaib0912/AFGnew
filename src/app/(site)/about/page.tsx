import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Allied Force Group is a full facilities management company based in London, offering six services from Integrated FM to Sustainability and energy.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
