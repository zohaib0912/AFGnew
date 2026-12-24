import type { Metadata } from "next";
import { pageTitle } from "@/lib/seo";
import { notFound } from "next/navigation";
import { ResourceDetailContent } from "@/components/resources/ResourceDetailContent";
import {
  getResourceBySlug,
  getResourceSlugs,
} from "@/data/resources";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getResourceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getResourceBySlug(slug);
  if (!guide) return { title: "Resource not found" };

  return {
    title: pageTitle(guide.title),
    description: guide.summary,
    alternates: { canonical: `/resources/${guide.slug}` },
    ...(guide.slug === "security-handover-sheet" ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ResourceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getResourceBySlug(slug);
  if (!guide) notFound();

  return <ResourceDetailContent guide={guide} />;
}
