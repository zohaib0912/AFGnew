import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPageContent } from "@/components/service/ServiceDetailPageContent";
import { getServiceDetail } from "@/data/service-detail";

const page = getServiceDetail("integrated-facilities-management");

export const metadata: Metadata = {
  title: page?.metaTitle ?? "Integrated FM",
  description: page?.metaDescription,
  alternates: { canonical: "/services/integrated-facilities-management" },
};

export default function IntegratedFmPage() {
  if (!page) notFound();
  return <ServiceDetailPageContent page={page} />;
}
