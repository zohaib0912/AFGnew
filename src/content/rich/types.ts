export type RichBlock =
  | { t: "p"; text: string }
  | { t: "ul" | "ol" | "check"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "cta"; label: string; href: string };

export type RichSection = { h: string; kind: "body" | "faq"; blocks: RichBlock[] };

export type RichPageData = {
  slug: string;
  name: string;
  image: string;
  title: string;
  description: string;
  h1: string;
  intro: RichBlock[];
  sections: RichSection[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
};
