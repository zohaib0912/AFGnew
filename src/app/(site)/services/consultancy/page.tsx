import type { Metadata } from "next";
import { RichServicePage } from "@/components/service/RichServicePage";
import { sustainabilityContent as page } from "@/content/rich/consultancy";
import { pageTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: pageTitle(page.title),
  description: page.description,
  alternates: { canonical: "/services/consultancy" },
};

export default function SustainabilityPage() {
  return <RichServicePage page={page} />;
}
