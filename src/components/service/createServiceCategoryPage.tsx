import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageTemplate } from "@/components/service/ServicePageTemplate";
import {
  getCategoryByBasePath,
  type ServiceCategory,
} from "@/data/services";
import { sanitizePublicCopy } from "@/lib/public-copy";
import {
  buildBreadcrumbs,
  generateCategoryStaticParams,
  resolveServiceNode,
} from "@/lib/service-tree";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

function createCategoryPage(category: ServiceCategory) {
  async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const node = resolveServiceNode(category.hub, slug);
    if (!node) return { title: "Not Found" };

    const path = slug?.length
      ? `${category.basePath}/${slug.join("/")}`
      : category.basePath;

    return {
      title: sanitizePublicCopy(node.metaTitle ?? node.title),
      description: sanitizePublicCopy(node.metaDescription ?? node.heroDescription),
      alternates: { canonical: path },
    };
  }

  function generateStaticParams() {
    return generateCategoryStaticParams(category);
  }

  async function Page({ params }: PageProps) {
    const { slug } = await params;
    const node = resolveServiceNode(category.hub, slug);
    if (!node) notFound();

    return (
      <ServicePageTemplate
        category={category}
        node={node}
        slug={slug}
        breadcrumbs={buildBreadcrumbs(category, slug)}
      />
    );
  }

  return { Page, generateMetadata, generateStaticParams };
}

export function createServiceCategoryRoutes(basePath: string) {
  const category = getCategoryByBasePath(basePath);
  if (!category) {
    throw new Error(`Unknown service category: ${basePath}`);
  }
  return createCategoryPage(category);
}
