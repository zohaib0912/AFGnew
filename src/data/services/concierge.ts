import type { ServiceNode } from "./types";
import { defaultTestimonials } from "./shared";
import { serviceMedia } from "./service-media";

/**
 * Front of house is not one of the six Allied Force Group service lines.
 * The page is withdrawn and /services/front-of-house returns a 301 to /services
 * (see next.config.ts). Offer and claims rev 8a.
 */
export const conciergeHub: ServiceNode = {
  slug: "",
  title: "Front of house",
  metaTitle: "Front of House | Allied Force Group",
  metaDescription:
    "Allied Force Group is a full facilities management company based in London. See our six services. Call 0333 577 9988.",
  heroTitle: "One facilities team for your building",
  heroDescription:
    "Allied Force Group is a full facilities management company based in London. See all our services or call 0333 577 9988.",
  heroImage: serviceMedia.concierge.hub,
  planKey: "concierge",
  offeringsTitle: "Our services",
  offerings: [],
  faqs: [],
  testimonials: defaultTestimonials,
  children: [],
};
