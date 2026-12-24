import type { Metadata } from "next";
import { RichServicePage } from "@/components/service/RichServicePage";
import { vacantPropertyContent as page } from "@/content/rich/vacant-property-management";
import { pageTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: pageTitle(page.title),
  description: page.description,
  alternates: { canonical: "/services/vacant-property-management" },
};

export default function VacantPropertyPage() {
  return <RichServicePage page={page} />;
}
