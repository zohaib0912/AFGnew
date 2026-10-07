import type { Metadata } from "next";
import { ResourcesPageContent } from "@/components/resources/ResourcesPageContent";

export const metadata: Metadata = {
  title: "Resources | Facilities Guides and Checklists",
  description:
    "Practical facilities guides and checklists: contract mobilisation, site audits, water compliance records, security handovers, cleaning specifications and statutory planning.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return <ResourcesPageContent />;
}
