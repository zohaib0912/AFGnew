import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPageContent } from "@/components/service/ServiceDetailPageContent";
import { getServiceDetail } from "@/data/service-detail";

const page = getServiceDetail("vacant-property-management");

export const metadata: Metadata = {
  title: page?.metaTitle ?? "Vacant property management",
  description: page?.metaDescription,
  alternates: { canonical: "/services/vacant-property-management" },
};

export default function VacantPropertyManagementPage() {
  if (!page) notFound();
  return <ServiceDetailPageContent page={page} />;
}
