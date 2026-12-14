import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { homeFaqs } from "@/data/home";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers about Allied Force Group, a full facilities management company based in London: our six services, getting a quote and applying for a job.",
  alternates: { canonical: "/faq" },
};

const extra = [
  {
    question: "How do I apply for a job?",
    answer:
      "Submit a general application on the Vacancies page. Confirmed roles are listed there when they are open.",
  },
];

const items = [...homeFaqs, ...extra];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(items)} />
      <PageHero
        title="Questions about Allied Force Group"
        description="Answers about our six services, how to get a quote, and recruitment."
        breadcrumbs={[{ label: "FAQs", href: "/faq" }]}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl">
          <Accordion items={items} />
        </Container>
      </section>
    </>
  );
}
