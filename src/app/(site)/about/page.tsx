import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About Allied Force Group",
  description:
    "A four-company group behind a single contract — security delivery, aviation staffing, workforce software and software development built in-house.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
