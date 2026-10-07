import type { Metadata } from "next";
import { InsightsPageContent } from "@/components/blog/InsightsPageContent";
import { getBlogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Field notes from live contracts | Insights",
  description:
    "Practical guidance for estates and procurement teams on FM mobilisation, statutory compliance, water safety records, cleaning specifications and vacant property security.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return <InsightsPageContent posts={getBlogPosts()} />;
}
