import type { Metadata } from "next";
import { AccreditationsPageContent } from "@/components/about/AccreditationsPageContent";
import { accreditation } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Accreditations",
  description: accreditation.text,
  alternates: { canonical: "/accreditations" },
};

export default function AccreditationsPage() {
  return <AccreditationsPageContent />;
}
