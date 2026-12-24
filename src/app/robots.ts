import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alliedforcegroup.com";

/** Search and AI assistant crawlers, named so their access is explicit. */
const namedCrawlers = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api"] },
      { userAgent: namedCrawlers, allow: "/", disallow: ["/api"] },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
