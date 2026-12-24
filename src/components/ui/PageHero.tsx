"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "./Button";
import { Container } from "./Container";
import { Breadcrumbs } from "./Breadcrumbs";
import { mediaAlt } from "@/data/media";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  image?: string;
  primaryCta?: { label: string; href: string };
  /** Pass `null` to hide the secondary button. Omit to use the default Contact CTA. */
  secondaryCta?: { label: string; href: string } | null;
  breadcrumbs?: { label: string; href: string }[];
  compact?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function PageHero({
  title,
  description,
  eyebrow,
  image,
  primaryCta = { label: "Discuss Your Requirements", href: "/request-a-quote" },
  secondaryCta,
  breadcrumbs,
  compact = false,
}: PageHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-x-clip px-0 pt-[5.75rem] sm:px-4 sm:pt-28 md:pt-32 lg:px-5">
      <div
        className={cn(
          "relative overflow-hidden rounded-none bg-chrome sm:rounded-[1.75rem] lg:rounded-[2rem]",
          compact
            ? "min-h-[48vh] py-12 sm:min-h-[52vh] sm:py-16"
            : "min-h-[58vh] py-14 sm:min-h-[68vh] sm:py-20 md:py-24"
        )}
      >
        {image ? (
          <motion.div
            className="absolute inset-0"
            initial={reduceMotion ? false : { scale: 1.06, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.15, ease }}
          >
            <Image
              src={image}
              alt={mediaAlt[image] ?? ""}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        ) : null}
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
        />
        <Container className="relative z-10">
          {breadcrumbs ? (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <Breadcrumbs items={breadcrumbs} light className="mb-6" />
            </motion.div>
          ) : null}
          {eyebrow ? (
            <motion.p
              className="mb-4 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/90"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease }}
            >
              {eyebrow}
            </motion.p>
          ) : null}
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="max-w-4xl text-[1.75rem] font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
          {description ? (
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:mt-5 sm:text-lg"
            >
              {description}
            </motion.p>
          ) : null}
          <motion.div
            className="mt-7 flex w-full flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease }}
          >
            <Button href={primaryCta.href} size="lg" className="w-full sm:w-auto">
              {primaryCta.label}
            </Button>
            {secondaryCta === null ? null : secondaryCta ? (
              <Button
                href={secondaryCta.href}
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
              >
                {secondaryCta.label}
              </Button>
            ) : (
              <Button
                href="/contact"
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
              >
                Speak to the Team
              </Button>
            )}
          </motion.div>
        </Container>
      </div>
    </section>
  );
}

export function PageHeroLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-white underline-offset-4 hover:underline">
      {children}
    </Link>
  );
}
