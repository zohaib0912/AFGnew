"use client";

import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import type { ServiceDetailPage } from "@/data/service-detail";
import { evidenceOutros } from "@/data/service-detail-outro";

type ServiceDetailPageContentProps = {
  page: ServiceDetailPage;
};

export function ServiceDetailPageContent({ page }: ServiceDetailPageContentProps) {
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={page.image}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: page.eyebrow, href: page.href },
        ]}
      />

      <section className="bg-background py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Overview
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {page.overviewHeading}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {page.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              What matters
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {page.whatMattersHeading}
            </h2>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2" stagger={0.06}>
            {page.whatMatters.map((item, index) => (
              <StaggerItem key={item}>
                <div className="flex h-full gap-4 rounded-2xl border border-border/80 bg-card p-5 sm:p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-sm font-bold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-2 text-base font-medium text-foreground">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              What we deliver
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {page.offeringsHeading}
            </h2>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2" stagger={0.07}>
            {page.offerings.map((item) => (
              <StaggerItem key={item.title}>
                <article className="h-full rounded-2xl border border-border/80 bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Evidence
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {page.evidenceHeading}
              </h2>
              {page.evidenceIntro ? (
                <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                  {page.evidenceIntro}
                </p>
              ) : null}
              <ul className="mt-8 space-y-4">
                {page.evidence.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {evidenceOutros[page.slug] ? (
                <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                  {evidenceOutros[page.slug]}
                </p>
              ) : null}
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Approach
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {page.approachHeading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {page.approach}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              FAQs
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Questions estates teams ask
            </h2>
          </Reveal>
          <Accordion items={page.faqs} />
        </Container>
      </section>

      <CTABand
        title={page.ctaTitle}
        buttonText="Discuss your requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
