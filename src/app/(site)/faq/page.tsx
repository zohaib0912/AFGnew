import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { homeFaqs } from "@/data/home";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers about Allied Force Group security, cleaning, reception and quoting.",
  alternates: { canonical: "/faq" },
};

const extra = [
  {
    question: "How do I apply for a job?",
    answer:
      "Submit a general application on the Vacancies page. Confirmed roles are listed there when they are open.",
  },
  {
    question: "Where is Allied Force Group based?",
    answer:
      "Our headquarters is at Level 18, 40 Bank Street (HQ3), Canary Wharf, London. Offices in Frankfurt and New York are listed on the Locations page.",
  },
];

const items = [...homeFaqs, ...extra];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(items)} />
      <PageHero
        title="What estates teams ask before they switch provider"
        description="Practical answers about Allied Force Group services, proposals and recruitment."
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
