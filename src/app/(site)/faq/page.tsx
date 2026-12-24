import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd, pageTitle } from "@/lib/seo";

export const metadata: Metadata = {
  title: pageTitle("Facilities Management FAQs"),
  description:
    "Short answers about Allied Force Group: our six facilities management services, how to get a quote, the Building Compliance Health Check and more.",
  alternates: { canonical: "/faq" },
};

const items = [
  {
    question: "What facilities management services do you offer?",
    answer:
      "We offer six services: Integrated FM, Hard FM, Soft services, Water compliance, Vacant property management, and Sustainability and energy. Security is available as an add-on through CSTM Services.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "To get a quote, send us the details of your building through the quote form, or call 0333 577 9988. We'll talk through what you need before anything is agreed.",
  },
  {
    question: "What is the Building Compliance Health Check?",
    answer:
      "It's one way to start working with us. The Building Compliance Health Check costs £495 per building, ex VAT. Call 0333 577 9988 to ask what it would cover for your building.",
  },
  {
    question: "Can I ask for one service or several?",
    answer:
      "Yes. You can ask about one service on its own, such as Water compliance, or several together through Integrated FM.",
  },
  {
    question: "Do you provide security?",
    answer:
      "Security is available as an add-on through CSTM Services. It isn't one of our six main facilities management services.",
  },
  {
    question: "Where is Allied Force Group based?",
    answer:
      "We're based in London. Our registered office is Allied Force Group Ltd, 167-169 Great Portland Street, London W1W 5PF.",
  },
  {
    question: "How do I apply for a job?",
    answer: "See our vacancies page for current roles.",
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(items)} />
      <PageHero
        title="Facilities management questions and answers"
        description="Short answers to common questions about Allied Force Group, a full facilities management company based in London: what we offer, how to get a quote, the Building Compliance Health Check and where we're based. If your question isn't here, call 0333 577 9988 or send us a message."
        breadcrumbs={[{ label: "FAQs", href: "/faq" }]}
        primaryCta={{ label: "Request a quote", href: "/request-a-quote" }}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl">
          <Accordion items={items} />
        </Container>
      </section>
    </>
  );
}
