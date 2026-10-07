"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { caseStudiesContent } from "@/data/about";
import { siteConfig, telHref } from "@/data/site";
import { cn } from "@/lib/utils";

export function CaseStudiesPageContent() {
  const { hero, studies, disclaimer, cta } = caseStudiesContent;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        image={hero.image}
        primaryCta={{ label: "Discuss your requirements", href: "/contact" }}
        secondaryCta={null}
        breadcrumbs={[{ label: "Case studies", href: "/case-studies" }]}
      />

      <section className="bg-background py-16 sm:py-20 lg:py-28">
        <Container>
          <div className="divide-y divide-border/70">
            {studies.map((study, index) => {
              const imageLeft = index % 2 === 0;

              return (
                <Reveal key={study.id} className="py-16 first:pt-0 sm:py-20 lg:py-28">
                  <article
                    className={cn(
                      "grid items-start gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-24",
                      !imageLeft && "lg:[&>*:first-child]:order-2"
                    )}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-border/80 shadow-[0_20px_60px_-24px_rgba(11,31,58,0.2)] sm:rounded-[1.75rem]">
                      <Image
                        src={study.image}
                        alt={study.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm sm:left-5 sm:top-5">
                        {study.number} · {study.sector}
                      </span>
                    </div>

                    <div className="min-w-0 lg:max-w-xl lg:pt-2 xl:max-w-none">
                      <p className="text-sm font-medium text-muted">
                        {study.client} · {study.location}
                      </p>
                      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                        {study.title}
                      </h2>
                      <p className="mt-5 text-base leading-relaxed text-muted">
                        {study.summary}
                      </p>

                      <div className="mt-10 space-y-8">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                            Scope
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {study.scope.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-foreground"
                              >
                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                                  <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                            What the client sees
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {study.outcomes.map((item) => (
                              <li
                                key={item}
                                className="text-sm leading-relaxed text-muted"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <p className="mx-auto mt-16 max-w-3xl text-center text-sm leading-relaxed text-muted sm:mt-20">
              {disclaimer}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-brand-gradient py-16 sm:py-20">
        <Container className="text-center">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
              {cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">{cta.subtitle}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact" size="lg" variant="inverse">
                Discuss your requirements
              </Button>
              <Button href={telHref(siteConfig.phone)} size="lg" variant="outlineLight">
                Call {siteConfig.phone}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
