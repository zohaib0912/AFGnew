import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";

export function TechnologyPageContent() {
  return (
    <>
      <PageHero
        title="How we use technology in facilities management"
        description="Allied Force Group is a full facilities management company based in London. We'll list the systems we use for job records and reporting on this page once the details are confirmed. Until then, call 0333 577 9988 and we'll explain how a job on your building would be recorded."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Technology", href: "/technology" },
        ]}
        primaryCta={{ label: "Request a quote", href: "/request-a-quote" }}
      />
      <section className="bg-background py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Records for your building
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Records of the work carried out are kept for your building. Ask us how that would work for your site.
          </p>
        </Container>
      </section>
      <CTABand
        title="Talk to us about your building"
        buttonText="Request a quote"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
