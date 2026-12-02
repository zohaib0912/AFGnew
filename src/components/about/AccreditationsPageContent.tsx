"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { accreditationsContent } from "@/data/about";

export function AccreditationsPageContent() {
  const { hero, intro, items, note } = accreditationsContent;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Accreditations", href: "/accreditations" },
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
          <Reveal className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {intro.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {intro.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro.text}</p>
          </Reveal>

          <Stagger className="grid gap-5 md:grid-cols-2" stagger={0.08}>
            {items.map((item) => (
              <StaggerItem key={item.name}>
                <article className="group flex h-full gap-5 rounded-2xl border border-border/80 bg-card p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_16px_40px_rgba(11, 31, 58,0.10)] sm:p-7">
                  <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-surface p-2 transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={80}
                      height={56}
                      className="h-12 w-auto max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                      {item.focus}
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-foreground">{item.name}</h2>
                    <p className="mt-1 text-sm font-medium text-accent">{item.status}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.explanation}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-[1.75rem] border border-border/80 bg-gradient-to-br from-brand to-accent px-8 py-10 text-white sm:px-12 sm:py-12">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{note.title}</h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">{note.text}</p>
              <div className="mt-8">
                <Button href="/request-a-quote" variant="inverse">
                  Discuss compliance requirements
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTABand
        title="Need accreditation evidence for a tender?"
        buttonText="Contact Us"
        buttonHref="/contact"
        variant="accent"
      />
    </>
  );
}
