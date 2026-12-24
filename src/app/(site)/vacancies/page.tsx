import type { Metadata } from "next";
import { pageTitle } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Reveal } from "@/components/motion/Reveal";
import { VacancyJobAccordion } from "@/components/vacancies/VacancyJobAccordion";
import { VacancyApplicationSection } from "@/components/vacancies/VacancyApplicationSection";
import { vacanciesPage } from "@/data/pages";
import { confirmation } from "@/data/confirmation";
import { media } from "@/data/media";

export const metadata: Metadata = {
  title: pageTitle("Current vacancies"),
  description: "Current vacancies at Allied Force Group. See the open roles or send a general application.",
  alternates: { canonical: "/vacancies" },
  robots: { index: false, follow: true },
};

export default function VacanciesPage() {
  const jobs = confirmation.vacanciesLive ? vacanciesPage.jobs : [];

  return (
    <>
      <PageHero
        eyebrow="Open roles"
        title={vacanciesPage.title}
        description={vacanciesPage.description}
        image={media.careers}
        breadcrumbs={[{ label: "Vacancies", href: "/vacancies" }]}
        primaryCta={{ label: "General application", href: "#apply" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Current opportunities
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Expand each role to view full details and apply
            </h2>
          </Reveal>

          {jobs.length > 0 ? (
            <VacancyJobAccordion
              jobs={jobs}
              applyUrl={vacanciesPage.typeformApplyUrl}
            />
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-12 text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                No confirmed vacancies at the moment
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted">
                Roles will be listed here when they are open. You can still send a
                general application below.
              </p>
            </div>
          )}
        </Container>
      </section>

      <div id="apply">
        <VacancyApplicationSection />
      </div>

      <CTABand
        title="Not seeing your role?"
        buttonText="Contact Our Team"
        buttonHref="/contact"
        variant="accent"
      />
    </>
  );
}
