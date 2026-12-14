import type { ServiceNode } from "./types";
import { defaultTestimonials } from "./shared";
import { serviceMedia } from "./service-media";

/**
 * Security is not one of the six Allied Force Group service lines.
 * It is available as an add-on through CSTM Services Ltd. Sub-pages are withdrawn
 * and 301 to this page (see next.config.ts). No SIA, accreditation or delivery claims
 * are made here (Offer and claims rev 8a).
 */
export const securityHub: ServiceNode = {
  slug: "",
  title: "Security",
  metaTitle: "Security Add-on | Allied Force Group",
  metaDescription:
    "Security is available as an add-on through CSTM Services, alongside the six facilities management services from Allied Force Group. Call 0333 577 9988.",
  heroTitle: "Security is available as an add-on through CSTM Services",
  heroDescription:
    "Allied Force Group is a full facilities management company based in London. Security is available as an add-on through CSTM Services. Call 0333 577 9988 to talk it through.",
  heroImage: serviceMedia.security.hub,
  planKey: "security",
  offeringsTitle: "Our six services",
  offerings: [
    {
      title: "Integrated FM",
      description: "One facilities team for your building.",
      slug: undefined,
      image: serviceMedia.security.hub,
    },
  ],
  faqs: [
    {
      question: "How do I ask about security?",
      answer:
        "Call 0333 577 9988 or use our request a quote form, and tell us about your building.",
    },
  ],
  testimonials: defaultTestimonials,
  children: [],
};
