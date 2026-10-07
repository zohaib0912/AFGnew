import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectorDetail } from "@/components/sector/SectorDetail";
import { getSector, sectors } from "@/data/sectors";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sectors.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) return { title: "Sector" };
  return {
    title: sector.title,
    description: sector.description,
    alternates: { canonical: `/sectors/${sector.slug}` },
  };
}

export default async function SectorPage({ params }: PageProps) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  return <SectorDetail sector={sector} />;
}
