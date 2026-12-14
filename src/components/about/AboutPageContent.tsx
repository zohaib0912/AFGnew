"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, HeartHandshake, Shield, Target } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { AccreditationCards } from "@/components/ui/AccreditationCards";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import { aboutContent } from "@/data/about";
import { accreditation } from "@/data/homepage";

const valueIcons = [Shield, HeartHandshake, CheckCircle2, Eye] as const;

export function AboutPageContent() {
  const { hero, whoWeAre, story, missionVision, values, howWeWork, links } = aboutContent;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        image={hero.image}
        breadcrumbs={[{ label: "About", href: "/about" }]}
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
                {whoWeAre.eyebrow}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {whoWeAre.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {whoWeAre.text}
              </p>
              <ul className="mt-8 space-y-3">
                {whoWeAre.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="/request-a-quote">Discuss Your Requirements</Button>
              </div>
            </Reveal>
            <Reveal delay={0.08} direction="left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-border/80 shadow-[0_20px_60px_-24px_rgba(11, 31, 58,0.2)]">
                <Image
                  src={whoWeAre.image}
                  alt="Facilities team supporting a commercial site"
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
              {story.eyebrow}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {story.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{story.text}</p>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3" stagger={0.08}>
            {story.pillars.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <article className="flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_16px_40px_rgba(11, 31, 58,0.10)]">
                  <h3 className="text-lg font-semibold text-foreground">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{pillar.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-[1.75rem] border border-border/80 bg-card p-8 sm:p-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Target className="h-5 w-5" />
                </span>
                <h2 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
                  {missionVision.mission.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {missionVision.mission.text}
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="h-full rounded-[1.75rem] border border-border/80 bg-gradient-to-br from-brand to-accent p-8 text-white sm:p-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <Eye className="h-5 w-5" />
                </span>
                <h2 className="mt-6 text-2xl font-semibold tracking-tight">
                  {missionVision.vision.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/85">
                  {missionVision.vision.text}
                </p>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Values
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              What guides our work
            </h2>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
            {values.map((value, index) => {
              const Icon = valueIcons[index] ?? Shield;
              return (
                <StaggerItem key={value.title}>
                  <article className="flex h-full flex-col rounded-2xl border border-border/80 bg-card p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent/25 sm:p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-foreground">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
            <Reveal className="lg:col-span-2">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {howWeWork.eyebrow}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {howWeWork.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {howWeWork.text}
              </p>
              <div className="mt-8">
                <Button href="/why-us" variant="outline">
                  See our approach
                </Button>
              </div>
            </Reveal>
            <Stagger className="grid gap-3 sm:grid-cols-2 lg:col-span-3" stagger={0.06}>
              {howWeWork.pillars.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex h-full items-center gap-3 rounded-2xl border border-border/80 bg-card px-4 py-4 transition-colors duration-300 hover:border-accent/25">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                    <p className="text-sm font-medium text-foreground">{item}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {accreditation.logos.length > 0 ? (
        <section className="relative overflow-hidden py-16 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 88% 100%, rgba(30, 111, 217, 0.10), transparent 52%), radial-gradient(ellipse at 8% 0%, rgba(11, 31, 58, 0.07), transparent 46%)",
            }}
          />
          <Container className="relative">
            <Reveal className="mx-auto mb-12 max-w-3xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {accreditation.eyebrow}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {accreditation.titleLead}{" "}
                <span className="text-accent">{accreditation.titleAccent}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {accreditation.text}
              </p>
            </Reveal>
            <AccreditationCards />
          </Container>
        </section>
      ) : null}

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Explore
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              More about Allied Force Group
            </h2>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
            {links.map((link) => (
              <StaggerItem key={link.href}>
                <Link
                  href={link.href}
                  className="group flex h-full flex-col rounded-2xl border border-border/80 bg-card p-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_16px_40px_rgba(11, 31, 58,0.10)]"
                >
                  <h3 className="text-base font-semibold text-foreground transition-colors group-hover:text-accent">
                    {link.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{link.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent">
                    View
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CTABand
        title="Talk to Allied Force Group"
        buttonText="Discuss Your Requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
