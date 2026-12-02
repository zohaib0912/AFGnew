import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About Allied Force Group",
  description:
    "A group of specialist companies behind a single contract — security delivery via GuardianFM Ltd and CSTM Services Ltd, plus aviation staffing, workforce software and software development.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
