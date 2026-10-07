import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPageContent } from "@/components/service/ServiceDetailPageContent";
import { getServiceDetail } from "@/data/service-detail";

const page = getServiceDetail("consultancy");

export const metadata: Metadata = {
  title: page?.metaTitle ?? "Sustainability and energy",
  description: page?.metaDescription,
  alternates: { canonical: "/services/consultancy" },
};

export default function SustainabilityPage() {
  if (!page) notFound();
  return <ServiceDetailPageContent page={page} />;
}
