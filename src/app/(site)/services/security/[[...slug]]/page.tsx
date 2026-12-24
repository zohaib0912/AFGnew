import type { Metadata } from "next";
import { RichServicePage } from "@/components/service/RichServicePage";
import { securityContent as page } from "@/content/rich/security";
import { pageTitle } from "@/lib/seo";

/** Sub-pages are withdrawn and redirect here (next.config.ts). */
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] as string[] }];
}

export const metadata: Metadata = {
  title: pageTitle(page.title),
  description: page.description,
  alternates: { canonical: "/services/security" },
  robots: { index: false, follow: true },
};

export default function SecurityAddOnPage() {
  return <RichServicePage page={page} withServiceData={false} />;
}
