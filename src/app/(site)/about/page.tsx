import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About Allied Force Group",
  description:
    "Allied Force Group is a full facilities management company based in London, with six services and a group of companies that includes CSTM Services Ltd for security.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
