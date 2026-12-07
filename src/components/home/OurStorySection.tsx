"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Phone, Radio } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { FuturisticHeading } from "@/components/ui/FuturisticHeading";
import { ourStory } from "@/data/homepage";
import { media } from "@/data/media";
import { siteConfig, telHref } from "@/data/site";

export function OurStorySection() {
  return (
    <section className="relative overflow-x-clip bg-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 31, 58, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 31, 58, 0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "rgba(30, 111, 217, 0.12)" }}
      />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full blur-3xl"
        style={{ background: "rgba(11, 31, 58, 0.10)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <FuturisticHeading
              eyebrow="About Allied Force Group"
              title={ourStory.title}
              align="left"
              className="mb-6"
            />
            <Reveal direction="up" delay={0.1} trigger="load">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {ourStory.text}
              </p>
            </Reveal>
          </div>

          <Reveal direction="left" trigger="load">
            <div className="group relative">
              <div
                className="absolute -inset-1 rounded-2xl opacity-40 blur-lg transition-opacity duration-300 group-hover:opacity-60"
                style={{
                  background:
                    "linear-gradient(135deg, #4b2c7f 0%, #b02e7c 100%)",
                }}
              />
              <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card p-1 shadow-[0_20px_50px_-20px_rgba(11, 31, 58,0.35)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-auto sm:h-96">
                  <Image
                    src={media.story}
                    alt="Modern commercial facilities managed by Allied Force Group"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/85 via-[#0f172a]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5">
                    <p className="font-mono text-xs uppercase tracking-widest text-[#5eead4]">
                      // Facilities Command Center
                    </p>
                    <p className="mt-1 text-sm text-white/90">
                      Scope written before attendance. Evidence captured where the work happens.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative bg-surface py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-stretch justify-between gap-5 px-4 sm:flex-row sm:items-center sm:gap-6 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 sm:items-center sm:gap-4">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand/20 bg-brand/10 sm:h-12 sm:w-12"
            >
              <Radio className="h-5 w-5 text-brand" />
            </motion.div>
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Live Operations
              </p>
              <p className="max-w-xl text-base font-semibold text-foreground sm:text-lg">
                Facilities operations across ten UK regions
              </p>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Trained, briefed and deployed to site-specific procedures. Cover
                hours are set in your service plan.
              </p>
            </div>
          </div>
          <motion.a
            href={telHref(siteConfig.phoneAlt)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3.5 text-sm font-bold text-white shadow-md transition-opacity hover:opacity-90 sm:w-auto sm:gap-3 sm:px-8 sm:py-4 sm:text-base"
          >
            <Phone className="h-5 w-5" />
            {siteConfig.phoneAlt}
            <span className="text-xs font-semibold opacity-90 sm:text-sm">
              {siteConfig.phoneAltLabel}
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
