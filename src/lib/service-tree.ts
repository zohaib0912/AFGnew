import type { ServiceCategory, ServiceNode } from "@/data/services/types";

export function resolveServiceNode(
  hub: ServiceNode,
  slug?: string[]
): ServiceNode | null {
  if (!slug || slug.length === 0) return hub;

  const [head, ...rest] = slug;
  const child = hub.children?.find((c) => c.slug === head);
  if (!child) return null;

  if (rest.length === 0) return child;
  return resolveServiceNode(child, rest);
}

export function buildServicePath(basePath: string, slug?: string[]): string {
  if (!slug || slug.length === 0) return basePath;
  return `${basePath}/${slug.join("/")}`;
}

export function collectStaticSlugs(node: ServiceNode, prefix: string[] = []): string[][] {
  const paths: string[][] = [];
  for (const child of node.children ?? []) {
    const next = [...prefix, child.slug];
    paths.push(next);
    paths.push(...collectStaticSlugs(child, next));
  }
  return paths;
}

export function generateCategoryStaticParams(category: ServiceCategory) {
  return collectStaticSlugs(category.hub).map((slug) => ({ slug }));
}

export function buildBreadcrumbs(
  category: ServiceCategory,
  slug?: string[]
): { label: string; href: string }[] {
  const crumbs = [{ label: category.label, href: category.basePath }];
  if (!slug?.length) return crumbs;

  let current = category.hub;
  let path: string[] = [];

  for (const segment of slug) {
    const child = current.children?.find((c) => c.slug === segment);
    if (!child) break;
    path = [...path, segment];
    crumbs.push({
      label: child.title,
      href: buildServicePath(category.basePath, path),
    });
    current = child;
  }

  return crumbs;
}
