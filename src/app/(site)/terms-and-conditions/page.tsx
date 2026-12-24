import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "How to ask Allied Force Group for its current website and contract terms. The confirmed document will be published on this page when available.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms and Conditions"
        description="This page is a placeholder until Allied Force Group supplies the current terms document."
        breadcrumbs={[{ label: "Terms and Conditions", href: "/terms-and-conditions" }]}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl space-y-4 leading-relaxed text-muted">
          <p>
            Website and contract terms are not included in this repository, so we
            have not invented legal wording for this page.
          </p>
          <p>
            For current terms, email{" "}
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
