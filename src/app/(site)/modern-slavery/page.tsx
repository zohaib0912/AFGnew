import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Modern Slavery Statement",
  description:
    "How to ask Allied Force Group for its current modern slavery statement. The confirmed document will be published on this page when available.",
  alternates: { canonical: "/modern-slavery" },
};

export default function ModernSlaveryPage() {
  return (
    <>
      <PageHero
        title="Modern Slavery Statement"
        description="This page is a placeholder until Allied Force Group supplies the current statement."
        breadcrumbs={[{ label: "Modern Slavery", href: "/modern-slavery" }]}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl space-y-4 leading-relaxed text-muted">
          <p>
            A modern slavery statement is not included in this website repository,
            so we have not drafted legal wording here.
          </p>
          <p>
            For the current document, email{" "}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold text-accent underline">
              {siteConfig.email}
            </a>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
