import type { Metadata } from "next";
import { ApproachPageContent } from "@/components/about/ApproachPageContent";

export const metadata: Metadata = {
  title: "Why us",
  description:
    "Security-grade discipline across facilities services. Approach, quality, health and safety, technology, social value and mobilisation.",
  alternates: { canonical: "/why-us" },
};

export default function WhyUsPage() {
  return <ApproachPageContent />;
}
