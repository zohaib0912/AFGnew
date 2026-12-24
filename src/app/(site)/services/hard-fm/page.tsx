import type { Metadata } from "next";
import { RichServicePage } from "@/components/service/RichServicePage";
import { hardFmContent } from "@/content/rich/hard-fm";

export const metadata: Metadata = {
  title: { absolute: `${hardFmContent.title} | Allied Force Group` },
  description: hardFmContent.description,
  alternates: { canonical: "/services/hard-fm" },
};

export default function HardFmPage() {
  return <RichServicePage page={hardFmContent} />;
}
