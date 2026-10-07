"use client";

import Image from "next/image";
import { BarChart3, ClipboardList, MessageSquare, Search, Users, Video } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { technologyContent } from "@/data/about";

const icons = {
  clipboard: ClipboardList,
  users: Users,
  search: Search,
  chart: BarChart3,
  message: MessageSquare,
  video: Video,
};

export function TechnologyPageContent() {
  const { hero, intro, items, imageCaption, benefits, faqs } = technologyContent;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        image={hero.image}
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Technology", href: "/technology" },
        ]}
      />

      <section className="relative overflow-hidden bg-background py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 12% 0%, rgba(11, 31, 58, 0.06), transparent 46%), radial-gradient(ellipse at 92% 100%, rgba(30, 111, 217, 0.08), transparent 52%)",
          }}
        />
        <Container className="relative">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {intro.eyebrow}
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {intro.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{intro.text}</p>
              </Reveal>
              <Stagger className="mt-8 grid gap-3 sm:grid-cols-2" stagger={0.07}>
                {items.map((item) => {
                  const Icon = icons[item.icon];
                  return (
                    <StaggerItem key={item.title}>
                      <article className="flex h-full gap-3 rounded-2xl border border-border/80 bg-card p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent/25">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                        </div>
                      </article>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>

            <Reveal delay={0.08} direction="left">
              <div className="relative min-h-[420px] overflow-hidden rounded-[1.75rem] border border-border/80 shadow-[0_20px_60px_-24px_rgba(11, 31, 58,0.2)] sm:min-h-[520px]">
                <Image
                  src={hero.image}
                  alt="Operations team reviewing site reporting and monitoring"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(12, 18, 38, 0.15) 0%, rgba(12, 18, 38, 0.78) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8">
                  <p className="text-2xl font-semibold text-white">{imageCaption}</p>
                  <div className="mt-6">
                    <Button href="/why-us">Discover Our Approach</Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Why it matters
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Technology in service of the contract
            </h2>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3" stagger={0.08}>
            {benefits.map((item) => (
              <StaggerItem key={item.title}>
                <article className="h-full rounded-2xl border border-border/80 bg-card p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent/25">
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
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
              Technology questions
            </h2>
          </Reveal>
          <Accordion items={faqs} />
        </Container>
      </section>

      <CTABand
        title="Want visibility built into your service plan?"
        buttonText="Discuss Your Requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
