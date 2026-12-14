"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { FuturisticHeading } from "@/components/ui/FuturisticHeading";
import { accreditation } from "@/data/homepage";

export function AccreditationSection() {
  if (accreditation.logos.length === 0) return null;
  return (
    <section className="relative overflow-hidden border-y border-border bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FuturisticHeading
          eyebrow="Trust & Compliance"
          title={accreditation.title}
          description={accreditation.text}
        />

        <Reveal>
          <Stagger
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-8"
            stagger={0.08}
          >
            {accreditation.logos.map((logo) => (
              <StaggerItem key={logo.src}>
                <div className="flex h-28 w-44 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 transition-shadow hover:shadow-md sm:h-32 sm:w-52">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={200}
                    height={120}
                    className="max-h-14 w-auto object-contain sm:max-h-16"
                  />
                  <p className="text-center text-[10px] font-medium leading-tight text-muted">
                    {logo.caption}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}
