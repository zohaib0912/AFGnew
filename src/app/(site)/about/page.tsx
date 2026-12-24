import type { Metadata } from "next";
import { pageTitle } from "@/lib/seo";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: pageTitle("About Allied Force Group, a London FM Company"),
  description:
    "About Allied Force Group, a facilities management company based in London: who we are, the six services we offer and how to get in touch with the team.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
