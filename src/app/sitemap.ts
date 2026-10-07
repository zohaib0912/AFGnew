import type { MetadataRoute } from "next";
import { sectors } from "@/data/sectors";
import { serviceCategories } from "@/data/services";
import { collectStaticSlugs } from "@/lib/service-tree";
import { vacanciesPage } from "@/data/pages";
import { confirmation } from "@/data/confirmation";
import { getResourceSlugs } from "@/data/resources";
import { getBlogPostSlugs } from "@/data/blog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alliedforcegroup.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/sectors",
    "/about",
    "/accreditations",
    "/technology",
    "/case-studies",
    "/vacancies",
    "/insights",
    "/resources",
    "/faq",
    "/contact",
    "/request-a-quote",
    "/areas",
    "/locations",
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
    "/services/consultancy",
  ];

  const serviceRoutes = serviceCategories.flatMap((category) => [
    category.basePath,
    ...collectStaticSlugs(category.hub).map(
      (slug) => `${category.basePath}/${slug.join("/")}`
    ),
  ]);

  const sectorRoutes = sectors.map((sector) => `/sectors/${sector.slug}`);
  const careerRoutes = confirmation.vacanciesLive
    ? vacanciesPage.jobs.map((job) => `/careers/${job.slug}`)
    : [];
  const resourceRoutes = getResourceSlugs().map((slug) => `/resources/${slug}`);
  const insightRoutes = getBlogPostSlugs().map((slug) => `/insights/${slug}`);

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...sectorRoutes,
    ...careerRoutes,
    ...resourceRoutes,
    ...insightRoutes,
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
