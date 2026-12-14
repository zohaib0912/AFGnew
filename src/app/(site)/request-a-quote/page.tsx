import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { siteConfig, telHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Request a quote from Allied Force Group, a full facilities management company based in London. Tell us about your building and the services you need.",
  alternates: { canonical: "/request-a-quote" },
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Tell us about your building"
        description="Send us the building's address, type and size, the services you need now and any dates that matter. We will come back to you and suggest where to start."
        breadcrumbs={[{ label: "Request a quote", href: "/request-a-quote" }]}
        primaryCta={{ label: "Call the team", href: telHref(siteConfig.phone) }}
        secondaryCta={{ label: "Contact Our Team", href: "/contact" }}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <QuoteForm />
          </div>
        </Container>
      </section>
    </>
  );
}
