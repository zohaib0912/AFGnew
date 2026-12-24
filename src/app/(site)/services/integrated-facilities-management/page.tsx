import type { Metadata } from "next";
import { RichServicePage } from "@/components/service/RichServicePage";
import { integratedFmContent as page } from "@/content/rich/integrated-facilities-management";
import { pageTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: pageTitle(page.title),
  description: page.description,
  alternates: { canonical: "/services/integrated-facilities-management" },
};

export default function IntegratedFmPage() {
  return <RichServicePage page={page} />;
}
