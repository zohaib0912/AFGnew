export type RichBlock =
  | { t: "p"; text: string }
  | { t: "ul" | "ol" | "check"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "cta"; label: string; href: string };

export type RichSection = { id: string; h: string; kind: "body" | "faq"; blocks: RichBlock[] };

export type RichFaq = { q: string; a: string };

export type RichCopy = {
  h1: string;
  intro: RichBlock[];
  sections: RichSection[];
  faqs: RichFaq[];
  ctaTitle: string;
  ctaText: string;
};

export type RichPageMeta = {
  slug: string;
  name: string;
  image: string;
  title: string;
  description: string;
};

export type RichPageData = RichPageMeta & RichCopy;
