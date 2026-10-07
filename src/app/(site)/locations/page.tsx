import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { siteConfig, telHref } from "@/data/site";
import { media } from "@/data/media";

export const metadata: Metadata = {
  title: "Global locations",
  description:
    "Allied Force Group is headquartered in London, with offices in Frankfurt and New York.",
  alternates: { canonical: "/locations" },
};

const regionalPrinciples = [
  {
    number: "01",
    title: "One point of contact",
    text: "Whichever region a site sits in, the contract is managed through a single named contact rather than a chain of local suppliers.",
  },
  {
    number: "02",
    title: "Consistent standards",
    text: "The same written scope, safe systems of work and reporting format apply across every site we support, in every region.",
  },
  {
    number: "03",
    title: "Local delivery teams",
    text: "Attendance is delivered by teams working to local licensing, screening and employment requirements for the country concerned.",
  },
  {
    number: "04",
    title: "One reporting line",
    text: "Planned work, reactive attendance and compliance records are reported in one place so an estate can be reviewed as a whole.",
  },
] as const;

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Global locations"
        title="One group. Three regions."
        description="Allied Force Group is headquartered in London, with offices in Frankfurt and New York. Scope, attendance patterns and local delivery arrangements are confirmed for your sites following a review."
        image={media.commercial}
        breadcrumbs={[{ label: "Global locations", href: "/locations" }]}
        primaryCta={{ label: "Discuss your requirements", href: "/contact" }}
        secondaryCta={{ label: `Call ${siteConfig.phone}`, href: telHref(siteConfig.phone) }}
      />

      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <Container>
          <Stagger className="grid gap-6 md:grid-cols-3 md:gap-7" stagger={0.08}>
            {siteConfig.offices.map((office, index) => (
              <StaggerItem key={office.city}>
                <article className="flex h-full flex-col rounded-[1.5rem] border border-border/80 bg-card p-7 shadow-[0_12px_40px_-28px_rgba(11,31,58,0.18)] sm:rounded-[1.75rem] sm:p-8 lg:p-9">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {String(index + 1).padStart(2, "0")} / {office.country}
                  </p>

                  <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
                    {office.city}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-accent">{office.role}</p>

                  <address className="mt-6 not-italic text-sm leading-relaxed text-muted">
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>

                  <div className="mt-5 space-y-1.5">
                    <a
                      href={telHref(office.phone)}
                      className="block text-sm font-semibold text-foreground transition-colors hover:text-accent"
                    >
                      {office.phone}
                    </a>
                    <a
                      href={`mailto:${office.email}`}
                      className="block text-sm font-semibold text-accent transition-colors hover:underline"
                    >
                      {office.email}
                    </a>
                  </div>

                  <p className="mt-6 flex-1 text-sm leading-relaxed text-muted">
                    {office.description}
                  </p>

                  <Link
                    href={office.cta.href}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    {office.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20 lg:py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              How we work across regions
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              The same contract discipline in every office
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              Multi-region estates are run from one contract structure, with local teams delivering
              to the standards and licensing that apply in each country.
            </p>
          </Reveal>

          <Stagger
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-7"
            stagger={0.07}
          >
            {regionalPrinciples.map((item) => (
              <StaggerItem key={item.number}>
                <article className="h-full rounded-2xl border border-border/80 bg-card p-6">
                  <p className="text-xs font-bold tracking-[0.18em] text-accent">{item.number}</p>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CTABand
        title="Sites in more than one country?"
        buttonText="Discuss your requirements"
        buttonHref="/contact"
        variant="accent"
      />
    </>
  );
}
