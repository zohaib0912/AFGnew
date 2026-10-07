import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPageContent } from "@/components/service/ServiceDetailPageContent";
import { getServiceDetail } from "@/data/service-detail";

const page = getServiceDetail("hard-fm");

export const metadata: Metadata = {
  title: page?.metaTitle ?? "Hard FM",
  description: page?.metaDescription,
  alternates: { canonical: "/services/hard-fm" },
};

export default function HardFmPage() {
  if (!page) notFound();
  return <ServiceDetailPageContent page={page} />;
}
