"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  Award,
  ClipboardList,
  Shield,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { ServiceNode } from "@/data/services/types";
import { whyChooseImageSets } from "@/data/services/offering-images";
import { confirmation } from "@/data/confirmation";
import { sanitizePublicCopy } from "@/lib/public-copy";
import { cn } from "@/lib/utils";

type Highlight = { icon: LucideIcon; label: string };

/** Confirmed highlights only — no 24/7 or unconfirmed coverage/years claims. */
const planHighlights: Record<string, Highlight[]> = {
  cleaning: [
    { icon: ClipboardList, label: "Written task specification" },
    { icon: Award, label: "Planned audit cycles" },
    { icon: Sparkles, label: "Remedials tracked to closure" },
    { icon: Users, label: "Segregated waste handling" },
  ],
  security: [
    { icon: Shield, label: "SIA-licensed officers" },
    { icon: Award, label: "Written assignment instructions" },
    { icon: ClipboardList, label: "Site-specific procedures" },
    { icon: Users, label: "Dedicated account management" },
  ],
  concierge: [
    { icon: Users, label: "Professional front-of-house" },
    { icon: ClipboardList, label: "Visitor management" },
    { icon: Shield, label: "Security-aware staff" },
    { icon: Award, label: "Audit trail at the desk" },
  ],
};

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
  const highlights = planHighlights[planKey] ?? planHighlights.cleaning;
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

                <Stagger className="mt-8 grid gap-3 sm:grid-cols-2" stagger={0.07} delayChildren={0.12}>
                  {highlights.map((item) => (
                    <StaggerItem key={item.label}>
                      <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:shadow-sm">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent/15">
                          <item.icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {item.label}
                        </span>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>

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
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                          Allied Force Group
                        </p>
                        <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                          Trusted facilities management partner
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-accent shadow-sm">
                        SIA-licensed
                      </span>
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
                    className={cn(
                      "relative col-span-5 row-span-3 overflow-hidden rounded-2xl",
                      !confirmation.yearsClaimLive && "bg-brand"
                    )}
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
                      {confirmation.yearsClaimLive ? (
                        <>
                          <p className="text-3xl font-bold text-white sm:text-4xl">15+</p>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                            Years Experience
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-2xl font-bold text-white sm:text-3xl">SIA</p>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                            Licensed officers
                          </p>
                        </>
                      )}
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
