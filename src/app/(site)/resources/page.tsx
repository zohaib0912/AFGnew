import type { Metadata } from "next";
import { ResourcesPageContent } from "@/components/resources/ResourcesPageContent";

export const metadata: Metadata = {
  title: "FM guides and checklists",
  description:
    "Facilities management guides and checklists: contract mobilisation, site audits, water compliance records, cleaning specifications and statutory planning.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return <ResourcesPageContent />;
}
