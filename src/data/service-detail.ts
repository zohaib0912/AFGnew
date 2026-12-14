export { servicesHubSeo } from "./services-hub-seo";

export type ServiceDetailPage = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  href: string;
  overviewHeading: string;
  overview: string[];
  whatMattersHeading: string;
  whatMatters: string[];
  offeringsHeading: string;
  offerings: { title: string; text: string }[];
  evidenceHeading: string;
  evidence: string[];
  approachHeading: string;
  approach: string;
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
};

/**
 * Old service detail copy is withdrawn. It carried claims that are not allowed under
 * Offer and claims rev 8a. The six service pages are written from the approved drafts.
 */
export const serviceDetailPages: ServiceDetailPage[] = [];

export function getServiceDetail(slug: string) {
  return serviceDetailPages.find((page) => page.slug === slug);
}
