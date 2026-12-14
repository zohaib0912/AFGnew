"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { resourceGuides, resourcesIndex } from "@/data/resources";

export function ResourcesPageContent() {
  const { hero } = resourcesIndex;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        primaryCta={{ label: "Discuss your requirements", href: "/contact" }}
        secondaryCta={null}
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: "Resources", href: "/resources" },
        ]}
      />

      <section className="bg-background py-16 sm:py-20 lg:py-24">
        <Container>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {resourceGuides.map((guide) => (
              <StaggerItem key={guide.slug}>
                <Link
                  href={`/resources/${guide.slug}`}
                  className="group flex h-full flex-col rounded-[1.5rem] border border-border/80 bg-card p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_20px_50px_-28px_rgba(11,31,58,0.22)] sm:rounded-[1.75rem] sm:p-7"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {guide.number} / {guide.type}
                  </p>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground group-hover:text-accent sm:text-[1.35rem]">
                    {guide.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {guide.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    Read the {guide.title.toLowerCase()}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
