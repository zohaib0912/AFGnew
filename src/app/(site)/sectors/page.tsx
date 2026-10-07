import type { Metadata } from "next";
import { SectorsIndex } from "@/components/sector/SectorsIndex";

export const metadata: Metadata = {
  title: "Sectors",
  description:
    "Facilities management for commercial, retail, healthcare, education, construction and public sector environments.",
  alternates: { canonical: "/sectors" },
};

export default function SectorsPage() {
  return <SectorsIndex />;
}
