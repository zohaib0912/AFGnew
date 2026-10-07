import type { ServicePlanDefaultKey } from "@/components/forms/ServicePlanForm";

export type ServiceOffering = {
  title: string;
  description: string;
  slug?: string;
  image?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SeoBlockItem = {
  title: string;
  text: string;
  image?: string;
};

export type ServiceTestimonial = {
  name: string;
  quote: string;
};

export type WhyChooseBlock = {
  eyebrow?: string;
  title: string;
  text: string;
};

export type ServiceNode = {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  heroTitle: string;
  heroDescription: string;
  heroImage?: string;
  planKey: ServicePlanDefaultKey;
  offeringsTitle?: string;
  offerings?: ServiceOffering[];
  whyChoose?: WhyChooseBlock;
  faqs?: FaqItem[];
  seoBlock?: { title: string; sections: SeoBlockItem[] };
  testimonials?: ServiceTestimonial[];
  children?: ServiceNode[];
};

export type ServiceCategory = {
  id: ServicePlanDefaultKey;
  basePath: string;
  label: string;
  hub: ServiceNode;
};
