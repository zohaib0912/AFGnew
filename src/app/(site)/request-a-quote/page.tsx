import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { siteConfig, telHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Request a facilities management quote",
  description:
    "Request a quote from Allied Force Group for Integrated FM, Hard FM, Soft services, Water compliance, vacant property or energy work. Or call 0333 577 9988.",
  alternates: { canonical: "/request-a-quote" },
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        title="Request a facilities management quote"
        description="To get a quote, send us the details of your building below. Tell us which of our services you need, where the building is and when you'd like to start. We'll get in touch to talk it through. You can also call 0333 577 9988."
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
