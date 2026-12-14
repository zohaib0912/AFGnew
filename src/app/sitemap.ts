import type { MetadataRoute } from "next";
import { serviceCategories } from "@/data/services";
import { collectStaticSlugs } from "@/lib/service-tree";
import { vacanciesPage } from "@/data/pages";
import { confirmation } from "@/data/confirmation";
import { getResourceSlugs } from "@/data/resources";
import { getBlogPostSlugs } from "@/data/blog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alliedforcegroup.com";

/** Category pages that return a 301 are not listed. */
const redirected = new Set(["/services/front-of-house"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/about",
    "/technology",
    "/vacancies",
    "/insights",
    "/resources",
    "/faq",
    "/contact",
    "/request-a-quote",
    "/why-us",
    "/service-planner",
    "/privacy-policy",
    "/cookie-policy",
    "/accessibility",
    "/equality-diversity",
    "/health-safety",
    "/modern-slavery",
    "/terms-and-conditions",
    "/services/integrated-facilities-management",
    "/services/hard-fm",
    "/services/water-compliance",
    "/services/vacant-property-management",
    "/services/consultancy",
  ];

  const serviceRoutes = serviceCategories
    .filter((category) => !redirected.has(category.basePath))
    .flatMap((category) => [
      category.basePath,
      ...collectStaticSlugs(category.hub).map(
        (slug) => `${category.basePath}/${slug.join("/")}`
      ),
    ]);

  const careerRoutes = confirmation.vacanciesLive
    ? vacanciesPage.jobs.map((job) => `/careers/${job.slug}`)
    : [];
  const resourceRoutes = getResourceSlugs()
    .filter((slug) => slug !== "security-handover-sheet")
    .map((slug) => `/resources/${slug}`);
  const noindexInsights = new Set(["personnel-screening-in-practice", "reception-that-protects-and-welcomes"]);
  const insightRoutes = getBlogPostSlugs()
    .filter((slug) => !noindexInsights.has(slug))
    .map((slug) => `/insights/${slug}`);

  return Array.from(
    new Set([
      ...staticRoutes,
      ...serviceRoutes,
      ...careerRoutes,
      ...resourceRoutes,
      ...insightRoutes,
    ])
  ).map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
