"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { SectorVisual } from "@/components/sector/SectorVisual";
import { sectors } from "@/data/sectors";
import { media } from "@/data/media";

export function SectorsIndex() {
  return (
    <>
      <PageHero
        eyebrow="Sectors"
        title='Eight environments, eight different definitions of "done"'
        description="A permit-controlled data hall and a primary school are not the same contract with different uniforms. Access rules, operating hours and presentation standards are set per environment, then written into the service plan."
        image={media.commercial}
        breadcrumbs={[{ label: "Sectors", href: "/sectors" }]}
        secondaryCta={{ label: "View Services", href: "/services" }}
      />

      <section className="relative overflow-hidden bg-background py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 88% 0%, rgba(30, 111, 217, 0.07), transparent 48%), radial-gradient(ellipse at 8% 100%, rgba(11, 31, 58, 0.06), transparent 46%)",
          }}
        />
        <Container className="relative">
          <Reveal className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Where we work
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Sector expertise shaped around your sites
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Each environment has different access rules, operating hours and presentation
              standards. Choose a sector to see how we typically support it.
            </p>
          </Reveal>

          <Stagger
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            stagger={0.07}
          >
            {sectors.map((sector) => (
              <StaggerItem key={sector.slug}>
                <Link
                  href={`/sectors/${sector.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <SectorVisual
                    image={sector.image}
                    title={sector.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 transition-colors duration-300 group-hover:from-black/90" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                      Sector
                    </p>
                    <h3 className="mt-1 text-xl font-semibold leading-snug">
                      {sector.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-white/80">
                      {sector.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                      Explore
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Delivery
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                One accountable relationship across your sites
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                Security, cleaning and reception can be delivered as individual lines or a
                coordinated package. You get clear procedures, trained teams and a named
                contact for reviews — without unsupported sector claims.
              </p>
            </Reveal>
            <Stagger className="grid gap-4 sm:grid-cols-2" stagger={0.08}>
              {[
                {
                  title: "Site-specific plans",
                  text: "Coverage and procedures matched to how each location actually operates.",
                },
                {
                  title: "Trained teams",
                  text: "Personnel briefed on access rules, presentation and reporting before go-live.",
                },
                {
                  title: "Clear reporting",
                  text: "Incidents, inspections and service updates you can review with your account contact.",
                },
                {
                  title: "Flexible packaging",
                  text: "Start with one service line or combine security, cleaning and front of house.",
                },
              ].map((item) => (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl border border-border/80 bg-card p-5 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-accent/25">
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      <CTABand
        title="Discuss your sector requirements"
        buttonText="Discuss Your Requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
