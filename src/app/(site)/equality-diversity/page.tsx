import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { csrPage } from "@/data/pages";

export const metadata: Metadata = {
  title: "Equality and Diversity",
  description: "Read a summary of the Allied Force Group equality and diversity policy, then download the full company policy document as a PDF.",
  alternates: { canonical: "/equality-diversity" },
};

const policy = csrPage.policies.find((item) =>
  item.title.toLowerCase().includes("equality")
);

export default function EqualityPage() {
  return (
    <>
      <PageHero
        title="Equality and Diversity"
        breadcrumbs={[{ label: "Equality & Diversity", href: "/equality-diversity" }]}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl space-y-4 text-muted">
          <p>{policy?.description}</p>
          {policy ? (
            <a href={policy.href} className="font-semibold text-accent underline" target="_blank" rel="noopener noreferrer">
              Download the company policy (PDF)
            </a>
          ) : null}
        </Container>
      </section>
    </>
  );
}
