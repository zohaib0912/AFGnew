import type { Metadata } from "next";
import { RichServicePage } from "@/components/service/RichServicePage";
import { softServicesContent as page } from "@/content/rich/cleaning";
import { pageTitle } from "@/lib/seo";

/** Sub-pages are withdrawn and redirect here (next.config.ts). */
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] as string[] }];
}

export const metadata: Metadata = {
  title: pageTitle(page.title),
  description: page.description,
  alternates: { canonical: "/services/cleaning" },
};

export default function SoftServicesPage() {
  return <RichServicePage page={page} />;
}
