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
      answer: `Tell us about your building and what you need from ${topic}. Call 0333 577 9988 or use our request a quote form and we will come back to you.`,
    },
    {
      question: "Can I take this with other services?",
      answer:
        "Yes. Allied Force Group offers six services, and you can take one on its own or bring several together as one facilities team for your building.",
    },
    {
      question: "How do I get a quote?",
      answer:
        "Call 0333 577 9988 or use our request a quote form.",
    },
  ];
}
