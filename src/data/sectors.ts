export type Sector = {
  slug: string;
  title: string;
  shortTitle: string;
  /** Claim-led H1 for the sector detail page (not a bare label). */
  heroTitle: string;
  description: string;
  overviewHeading: string;
  overview: string;
  whatMatters: string[];
  howItFitsTogether: { title: string; text: string }[];
  approach: string;
  highlights: string[];
  evidenceYouReceive: string[];
  services: { label: string; href: string }[];
  faqs: { question: string; answer: string }[];
  /** Sectors without a matching stock photo render a branded gradient panel instead. */
  image?: string;
  overviewImage?: string;
};

/**
 * Sector pages are withdrawn: sector claims are not allowed under Offer and claims rev 8a.
 * /sectors and /sectors/* return a 301 to /services (see next.config.ts).
 */
export const sectors: Sector[] = [];

export function getSector(slug: string) {
  return sectors.find((sector) => sector.slug === slug);
}
