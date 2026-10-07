import type { FaqItem, ServiceTestimonial } from "./types";

/** No public testimonials until client-approved quotes are available. */
export const defaultTestimonials: ServiceTestimonial[] = [];

export const defaultCta = {
  title: "Start with the site you are least happy with",
  buttonText: "Discuss Your Requirements",
  buttonHref: "/request-a-quote",
};

export function leafFaqs(topic: string): FaqItem[] {
  return [
    {
      question: `What does ${topic} include?`,
      answer: `${topic.charAt(0).toUpperCase()}${topic.slice(1)} is scoped as tasks, frequencies and outcomes in a written service plan. Exact content is confirmed following a site review.`,
    },
    {
      question: "How is mobilisation timed?",
      answer:
        "Lead time depends on access, inductions and the scope we write with you. We do not mobilise without those arrangements in place.",
    },
    {
      question: "Can this run with other FM disciplines?",
      answer:
        "Yes. Soft services, security and hard FM can run standalone or under one integrated contract with a single reporting pack.",
    },
  ];
}
