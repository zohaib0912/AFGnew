import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPageContent } from "@/components/service/ServiceDetailPageContent";
import { getServiceDetail } from "@/data/service-detail";

const page = getServiceDetail("security-systems");

export const metadata: Metadata = {
  title: page?.metaTitle ?? "Security systems",
  description: page?.metaDescription,
  alternates: { canonical: "/services/security-systems" },
};

export default function SecuritySystemsPage() {
  if (!page) notFound();
  return <ServiceDetailPageContent page={page} />;
}
