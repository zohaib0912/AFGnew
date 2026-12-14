import type { Metadata } from "next";
import { InsightsPageContent } from "@/components/blog/InsightsPageContent";
import { getBlogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Facilities management insights",
  description:
    "Plain-English guides on facilities management for building managers: contract mobilisation, statutory compliance, water records, cleaning and vacant property.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return <InsightsPageContent posts={getBlogPosts()} />;
}
