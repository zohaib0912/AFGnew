import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

export default async function CaseStudyDetailPage({ params }: PageProps) {
  await params;
  notFound();
}
