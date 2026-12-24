"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { approachContent } from "@/data/about";
import { media, mediaAlt } from "@/data/media";

export function ApproachPageContent() {
  const { hero, intro, steps, qualifyWork, principles, faqs } = approachContent;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title="Why us: facilities management, explained plainly"
        description={hero.description}
        image={hero.image}
        breadcrumbs={[
          { label: "Why us", href: "/why-us" },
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
                {intro.eyebrow}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {intro.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{intro.text}</p>
              <div className="mt-8">
                <Button href="/request-a-quote">Discuss your requirements</Button>
              </div>
            </Reveal>
            <Reveal delay={0.08} direction="left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-border/80 shadow-[0_20px_60px_-24px_rgba(11, 31, 58,0.2)]">
                <Image
                  src={media.approach}
                  alt={mediaAlt[media.approach]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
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
              Why Allied Force Group
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              How we work with you
            </h2>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-2" stagger={0.08}>
            {steps.map((step) => (
              <StaggerItem key={step.number}>
                <article className="flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_16px_40px_rgba(11, 31, 58,0.10)] sm:p-7">
                  <p className="text-sm font-bold tracking-wide text-accent">{step.number}</p>
                  <h3 className="mt-3 text-xl font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-border/70 pt-5">
                    {step.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-foreground">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                          <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {qualifyWork.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {qualifyWork.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {qualifyWork.intro}
            </p>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-2" stagger={0.08}>
            {qualifyWork.items.map((item) => (
              <StaggerItem key={item.number}>
                <article className="h-full rounded-2xl border border-border/80 bg-card p-6 sm:p-7">
                  <p className="text-sm font-bold tracking-wide text-accent">{item.number}</p>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {principles.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {principles.title}
            </h2>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3" stagger={0.08}>
            {principles.items.map((item, index) => (
              <StaggerItem key={item.title}>
                <article className="h-full rounded-2xl border border-border/80 bg-card p-6">
                  <span className="text-xs font-bold tracking-[0.18em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              FAQs
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Common questions about our approach
            </h2>
          </Reveal>
          <Accordion items={faqs} />
        </Container>
      </section>

      <CTABand
        title="Start a conversation"
        buttonText="Discuss Your Requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
