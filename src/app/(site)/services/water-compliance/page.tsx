import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPageContent } from "@/components/service/ServiceDetailPageContent";
import { getServiceDetail } from "@/data/service-detail";

const page = getServiceDetail("water-compliance");

export const metadata: Metadata = {
  title: page?.metaTitle ?? "Water compliance",
  description: page?.metaDescription,
  alternates: { canonical: "/services/water-compliance" },
};

export default function WaterCompliancePage() {
  if (!page) notFound();
  return <ServiceDetailPageContent page={page} />;
}
