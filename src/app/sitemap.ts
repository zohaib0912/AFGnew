import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/data/blog";
import { getResourceSlugs } from "@/data/resources";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alliedforcegroup.com";

/**
 * Indexable pages only: no redirects and no noindex pages.
 * The second value is the date the page copy last changed. Update it with the
 * copy, and leave it out where the date is not known.
 */
const staticRoutes: [path: string, lastModified?: string][] = [
  ["", "2026-12-24"],
  ["/services", "2026-12-24"],
  ["/services/integrated-facilities-management", "2026-12-24"],
  ["/services/hard-fm", "2026-12-24"],
  ["/services/cleaning", "2026-12-24"],
  ["/services/water-compliance", "2026-12-24"],
  ["/services/vacant-property-management", "2026-12-24"],
  ["/services/consultancy", "2026-12-24"],
  ["/why-us", "2026-12-24"],
  ["/about"],
  ["/faq"],
  ["/contact"],
  ["/request-a-quote"],
  ["/insights"],
  ["/resources"],
  ["/privacy-policy"],
  ["/cookie-policy"],
  ["/accessibility"],
  ["/equality-diversity"],
  ["/health-safety"],
  ["/modern-slavery"],
  ["/terms-and-conditions"],
];

const noindexInsights = ["personnel-screening-in-practice", "reception-that-protects-and-welcomes"];
const noindexResources = ["security-handover-sheet"];

export default function sitemap(): MetadataRoute.Sitemap {
  const resources = getResourceSlugs().filter((slug) => !noindexResources.includes(slug));
  const posts = getBlogPosts().filter((post) => !noindexInsights.includes(post.slug));

  return [
    ...staticRoutes.map(([path, lastModified]) => ({ url: `${siteUrl}${path}`, lastModified })),
    ...resources.map((slug) => ({ url: `${siteUrl}/resources/${slug}` })),
    ...posts.map((post) => ({
      url: `${siteUrl}/insights/${post.slug}`,
      lastModified: post.publishedAt,
    })),
  ];
}
