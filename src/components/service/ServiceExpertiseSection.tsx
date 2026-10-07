"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Container } from "@/components/ui/Container";
import type { ServiceNode } from "@/data/services/types";
import { getOfferingImage } from "@/data/services/offering-images";
import { sanitizePublicCopy } from "@/lib/public-copy";

type ServiceExpertiseSectionProps = {
  seoBlock: NonNullable<ServiceNode["seoBlock"]>;
  planKey: ServiceNode["planKey"];
};

export function ServiceExpertiseSection({
  seoBlock,
  planKey,
}: ServiceExpertiseSectionProps) {
  const title = sanitizePublicCopy(seoBlock.title);
  const sections = seoBlock.sections.map((section) => ({
    title: sanitizePublicCopy(section.title),
    text: sanitizePublicCopy(section.text),
    image: section.image,
  }));
  const [featured, ...rest] = sections;
  if (!featured) return null;

  const featuredImage =
    featured.image ??
    getOfferingImage({ title: featured.title }, planKey, 0);

  return (
    <section className="relative overflow-hidden bg-surface py-16 sm:py-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 10% 0%, rgba(11, 31, 58, 0.06), transparent 46%), radial-gradient(ellipse at 92% 100%, rgba(30, 111, 217, 0.07), transparent 50%)",
        }}
      />
      <Container className="relative">
        <Reveal className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            About this service
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            How Allied Force Group delivers this service across your sites.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <article className="group mb-6 overflow-hidden rounded-[1.75rem] border border-border/80 bg-card shadow-[0_20px_60px_-24px_rgba(11, 31, 58,0.14)] transition-[box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:shadow-[0_28px_70px_-28px_rgba(11, 31, 58,0.2)] sm:rounded-[2rem]">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[220px] overflow-hidden lg:min-h-[300px]">
                <Image
                  src={featuredImage}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/10" />
                <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-accent shadow-sm">
                  01
                </span>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {featured.text}
                </p>
              </div>
            </div>
          </article>
        </Reveal>

        {rest.length > 0 ? (
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {rest.map((section, index) => {
              const sectionImage =
                section.image ??
                getOfferingImage({ title: section.title }, planKey, index + 1);

              return (
                <StaggerItem key={section.title}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-accent/25 hover:shadow-[0_16px_40px_rgba(11, 31, 58,0.10)]">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={sectionImage}
                        alt={section.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-bold text-accent shadow-sm">
                        {String(index + 2).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                        {section.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {section.text}
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        ) : null}
      </Container>
    </section>
  );
}
