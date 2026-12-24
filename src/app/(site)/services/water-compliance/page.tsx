import type { Metadata } from "next";
import { RichServicePage } from "@/components/service/RichServicePage";
import { waterComplianceContent as page } from "@/content/rich/water-compliance";
import { pageTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: pageTitle(page.title),
  description: page.description,
  alternates: { canonical: "/services/water-compliance" },
};

export default function WaterCompliancePage() {
  return <RichServicePage page={page} />;
}
