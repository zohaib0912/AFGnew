"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import type { Sector } from "@/data/sectors";
import { sectors } from "@/data/sectors";
import { sanitizePublicCopy } from "@/lib/public-copy";
import { SectorVisual } from "@/components/sector/SectorVisual";

type SectorDetailProps = {
  sector: Sector;
};

export function SectorDetail({ sector }: SectorDetailProps) {
  const title = sanitizePublicCopy(sector.title);
  const heroTitle = sanitizePublicCopy(sector.heroTitle);
  const overviewHeading = sanitizePublicCopy(sector.overviewHeading);
  const overview = sanitizePublicCopy(sector.overview);
  const approach = sanitizePublicCopy(sector.approach);
  const description = sanitizePublicCopy(sector.description);
  const otherSectors = sectors.filter((item) => item.slug !== sector.slug).slice(0, 4);
  const faqs = sector.faqs;

  return (
    <>
      <PageHero
        eyebrow="Sectors"
        title={heroTitle}
        description={description}
        image={sector.image}
        breadcrumbs={[
          { label: "Sectors", href: "/sectors" },
          { label: title, href: `/sectors/${sector.slug}` },
        ]}
      />

      <section className="relative overflow-hidden bg-background py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 12% 0%, rgba(11, 31, 58, 0.06), transparent 46%)",
          }}
        />
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Overview
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {overviewHeading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {overview}
              </p>
              <div className="mt-8">
                <Button href="/request-a-quote">Discuss Your Requirements</Button>
              </div>
            </Reveal>
            <Reveal delay={0.08} direction="left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-border/80 shadow-[0_20px_60px_-24px_rgba(11,31,58,0.2)]">
                <SectorVisual
                  image={sector.overviewImage ?? sector.image}
                  title={title}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              What matters
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              What matters in {title.toLowerCase()}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              The operational pressures we plan for when building a site-specific service model.
            </p>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2" stagger={0.07}>
            {sector.whatMatters.map((item, index) => (
              <StaggerItem key={item}>
                <div className="flex h-full gap-4 rounded-2xl border border-border/80 bg-card p-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_16px_40px_rgba(11, 31, 58,0.10)] sm:p-6">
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
              How it fits together
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              How the disciplines combine on site
            </h2>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2" stagger={0.07}>
            {sector.howItFitsTogether.map((item, index) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full gap-4 rounded-2xl border border-border/80 bg-card p-5 sm:p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-sm font-bold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
            <Reveal className="lg:col-span-2">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                How we run it
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                How we run it on your sites
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {approach}
              </p>
            </Reveal>
            <Stagger className="grid gap-3 sm:grid-cols-2 lg:col-span-3" stagger={0.06}>
              {sector.highlights.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex h-full items-start gap-3 rounded-2xl border border-border/80 bg-card px-4 py-4 transition-colors duration-300 hover:border-accent/25">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <p className="text-sm font-medium leading-relaxed text-foreground">
                      {item}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Evidence
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Evidence you receive
            </h2>
          </Reveal>
          <Stagger className="grid gap-3 sm:grid-cols-2" stagger={0.06}>
            {sector.evidenceYouReceive.map((item) => (
              <StaggerItem key={item}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-border/80 bg-card px-4 py-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <p className="text-sm font-medium leading-relaxed text-foreground">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Services
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Service lines for this sector
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Combine the elements below into a plan that matches your sites.
            </p>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {sector.services.map((service) => (
              <StaggerItem key={service.href}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_16px_40px_rgba(11, 31, 58,0.10)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <Shield className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                    {service.label}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
                    Explore service
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {otherSectors.length > 0 ? (
        <section className="bg-background py-16 sm:py-20">
          <Container>
            <Reveal className="mb-10 max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                More sectors
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Explore related environments
              </h2>
            </Reveal>
            <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
              {otherSectors.map((item) => (
                <StaggerItem key={item.slug}>
                  <Link
                    href={`/sectors/${item.slug}`}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-2xl"
                  >
                    <SectorVisual
                      image={item.image}
                      title={item.title}
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <h3 className="text-base font-semibold">{item.title}</h3>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white/90">
                        Explore
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </section>
      ) : null}

      <section className="bg-surface py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              FAQs
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Frequently asked questions
            </h2>
          </Reveal>
          <Accordion items={faqs} />
        </Container>
      </section>

      <CTABand
        title="Bring us the hardest site on your estate"
        buttonText="Discuss Your Requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
