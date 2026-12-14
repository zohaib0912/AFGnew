"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  ShieldAlert,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import type { ResourceGuide } from "@/data/resources";
import { getRelatedResources } from "@/data/resources";
import { siteConfig, telHref } from "@/data/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

function sectionId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function ResourceDetailContent({ guide }: { guide: ResourceGuide }) {
  const related = getRelatedResources(guide.slug);
  const reduceMotion = useReducedMotion();

  return (
    <>
      {/* Hero */}
      <section className="overflow-x-clip px-0 pt-[5.75rem] sm:px-4 sm:pt-28 md:pt-32 lg:px-5">
        <div className="relative overflow-hidden rounded-none bg-chrome sm:rounded-[1.75rem] lg:rounded-[2rem]">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse at 15% 20%, rgba(63,169,245,0.35), transparent 42%), radial-gradient(ellipse at 90% 80%, rgba(30,111,217,0.28), transparent 45%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <motion.span
            aria-hidden
            className="pointer-events-none absolute -right-6 -top-8 select-none font-semibold leading-none text-white/[0.06] sm:-right-4 sm:-top-12"
            style={{ fontSize: "clamp(10rem, 28vw, 22rem)" }}
            initial={reduceMotion ? false : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            {guide.number}
          </motion.span>

          <Container className="relative z-10 py-14 sm:py-16 md:py-20">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <Breadcrumbs
                light
                items={[
                  { label: "Resources", href: "/resources" },
                  { label: guide.title, href: `/resources/${guide.slug}` },
                ]}
                className="mb-8"
              />
            </motion.div>

            <div className="max-w-3xl">
              <motion.div
                className="flex flex-wrap items-center gap-3"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm">
                  <FileText className="h-3.5 w-3.5 text-accent-light" />
                  {guide.type}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                  Resource {guide.number} of 06
                </span>
              </motion.div>

              <motion.h1
                className="mt-5 text-[1.85rem] font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease }}
              >
                {guide.title}
              </motion.h1>

              <motion.p
                className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease }}
              >
                {guide.intro}
              </motion.p>

              <motion.div
                className="mt-8 flex flex-wrap gap-3"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26, ease }}
              >
                <Button href="/resources" variant="outlineLight" size="md">
                  <ArrowLeft className="h-4 w-4" />
                  All resources
                </Button>
                <Button href="#checklist" size="md">
                  Jump to checklist
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          </Container>
        </div>
      </section>

      {/* Body */}
      <section id="checklist" className="scroll-mt-28 bg-background py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-12">
            {/* Checklist panels */}
            <div className="mx-auto min-w-0 w-full max-w-3xl space-y-6 sm:space-y-8 xl:mx-0 xl:max-w-none">
              {guide.sections.map((section, sectionIndex) => (
                <Reveal key={section.title} delay={sectionIndex * 0.05}>
                  <article
                    id={sectionId(section.title)}
                    className="scroll-mt-32 overflow-hidden rounded-[1.5rem] border border-border/80 bg-card shadow-[0_18px_50px_-36px_rgba(11,31,58,0.35)] sm:rounded-[1.75rem]"
                  >
                    <header className="flex items-start gap-4 border-b border-border/70 bg-surface/80 px-5 py-5 sm:gap-5 sm:px-7 sm:py-6">
                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-sm font-bold text-white shadow-sm sm:h-14 sm:w-14 sm:text-base"
                        aria-hidden
                      >
                        {String(sectionIndex + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                          Step {sectionIndex + 1} of {guide.sections.length}
                        </p>
                        <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                          {section.title}
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                          {section.items.length}{" "}
                          {section.items.length === 1 ? "checkpoint" : "checkpoints"}
                        </p>
                      </div>
                    </header>

                    <ul className="divide-y divide-border/60">
                      {section.items.map((item, itemIndex) => (
                        <li key={item}>
                          <div
                            className={cn(
                              "group flex items-start gap-3.5 px-5 py-4 transition-colors sm:gap-4 sm:px-7 sm:py-5",
                              "hover:bg-surface/70"
                            )}
                          >
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                              <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm leading-relaxed text-foreground sm:text-[0.95rem]">
                                {item}
                              </p>
                            </div>
                            <span className="mt-0.5 hidden font-mono text-[10px] font-medium uppercase tracking-wider text-muted-light sm:block">
                              {String(itemIndex + 1).padStart(2, "0")}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}

              <Reveal>
                <aside className="flex gap-4 rounded-[1.5rem] border border-amber-200/80 bg-amber-50/80 px-5 py-5 sm:px-6">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <ShieldAlert className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Guidance only</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{guide.footnote}</p>
                  </div>
                </aside>
              </Reveal>

              <Reveal>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button href="/contact" size="lg">
                    Discuss your requirements
                  </Button>
                  <Button href={telHref(siteConfig.phone)} variant="outline" size="lg">
                    Call {siteConfig.phone}
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Desktop progress rail */}
            <aside className="hidden xl:block">
              <div className="sticky top-32">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Progress
                </p>
                <ol className="relative mt-5 space-y-0">
                  <span
                    className="absolute left-[11px] top-2 bottom-2 w-px bg-border"
                    aria-hidden
                  />
                  {guide.sections.map((section, index) => (
                    <li key={section.title} className="relative flex gap-3 pb-6 last:pb-0">
                      <span className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-card text-[10px] font-bold text-accent">
                        {index + 1}
                      </span>
                      <a
                        href={`#${sectionId(section.title)}`}
                        className="pt-0.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Related */}
      <section className="border-t border-border/70 bg-surface py-14 sm:py-16 lg:py-20">
        <Container>
          <Reveal className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Continue reading
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                More resources
              </h2>
            </div>
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              All guides and checklists
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {related.slice(0, 3).map((item) => (
              <StaggerItem key={item.slug}>
                <Link
                  href={`/resources/${item.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/80 bg-card p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_22px_50px_-30px_rgba(11,31,58,0.35)] sm:p-7"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-4 -right-1 select-none text-8xl font-semibold leading-none text-accent/[0.06] transition-colors group-hover:text-accent/12"
                  >
                    {item.number}
                  </span>
                  <p className="relative text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {item.number} / {item.type}
                  </p>
                  <h3 className="relative mt-3 text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                  <span className="relative mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    Read the {item.title.charAt(0).toLowerCase() + item.title.slice(1)}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CTABand
        title="Need help putting this into practice?"
        subtitle="We can walk your site, confirm the sequence, and mobilise against a written plan."
        buttonText="Discuss your requirements"
        buttonHref="/contact"
        variant="accent"
      />
    </>
  );
}
