"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { ServiceNode } from "@/data/services/types";
import { whyChooseImageSets } from "@/data/services/offering-images";
import { sanitizePublicCopy } from "@/lib/public-copy";

type ServiceWhyChooseSectionProps = {
  whyChoose: NonNullable<ServiceNode["whyChoose"]>;
  planKey: ServiceNode["planKey"];
  heroImage: string;
};

export function ServiceWhyChooseSection({
  whyChoose,
  planKey,
  heroImage,
}: ServiceWhyChooseSectionProps) {
  const reduceMotion = useReducedMotion();
  const [primary, secondary, tertiary] =
    whyChooseImageSets[planKey] ?? whyChooseImageSets.cleaning;
  const eyebrow = sanitizePublicCopy(whyChoose.eyebrow) || "Why Choose Allied Force Group";
  const title = sanitizePublicCopy(whyChoose.title);
  const text = sanitizePublicCopy(whyChoose.text);

  return (
    <section className="bg-background py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-[1.75rem] border border-border/80 bg-card shadow-[0_20px_60px_-24px_rgba(11, 31, 58,0.18)] sm:rounded-[2rem]">
            <div className="grid lg:grid-cols-5">
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-2 lg:p-12">
                <Reveal direction="up" delay={0.05} distance={18}>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    {eyebrow}
                  </p>
                  <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                    {text}
                  </p>
                </Reveal>

                <Reveal delay={0.28} distance={16} className="mt-8">
                  <Button href="/request-a-quote">Get a Free Quote</Button>
                </Reveal>
              </div>

              <div className="bg-surface p-4 sm:p-6 lg:col-span-3 lg:p-8">
                <div className="grid h-full min-h-[420px] grid-cols-12 grid-rows-6 gap-3 sm:min-h-[480px] sm:gap-4">
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="relative col-span-12 row-span-3 overflow-hidden rounded-2xl"
                  >
                    <Image
                      src={primary || heroImage}
                      alt={title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                        Allied Force Group
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                        A full facilities management company based in London
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="relative col-span-7 row-span-3 overflow-hidden rounded-2xl"
                  >
                    <Image
                      src={secondary}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 55vw, 30vw"
                      className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                    />
                  </motion.div>

                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                    className="relative col-span-5 row-span-3 overflow-hidden rounded-2xl bg-brand"
                  >
                    <Image
                      src={tertiary}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 40vw, 22vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-brand-gradient opacity-85 mix-blend-multiply" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                      <p className="text-3xl font-bold text-white sm:text-4xl">6</p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                        Services
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
