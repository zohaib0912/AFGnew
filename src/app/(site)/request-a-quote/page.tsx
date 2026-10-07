import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { siteConfig, telHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Tell us about your estate",
  description:
    "Request a proposal for security, cleaning, engineering or integrated facilities management across your estate.",
  alternates: { canonical: "/request-a-quote" },
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Tell us about your estate"
        description="Sites, sectors, services and your preferred start date. We will come back with a proposal built against a written scope — after we have walked the site. We respond to estate enquiries within one working day."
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
