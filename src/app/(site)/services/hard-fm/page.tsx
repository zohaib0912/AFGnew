import type { Metadata } from "next";
import { RichServicePage } from "@/components/service/RichServicePage";
import { hardFmContent as page } from "@/content/rich/hard-fm";
import { pageTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: pageTitle(page.title),
  description: page.description,
  alternates: { canonical: "/services/hard-fm" },
};

export default function HardFmPage() {
  return <RichServicePage page={page} />;
}
