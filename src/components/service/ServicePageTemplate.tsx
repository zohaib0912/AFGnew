"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ServiceExpertiseSection } from "@/components/service/ServiceExpertiseSection";
import { ServiceOfferingsGrid } from "@/components/service/ServiceOfferingsGrid";
import { ServiceWhyChooseSection } from "@/components/service/ServiceWhyChooseSection";
import type { ServiceCategory, ServiceNode } from "@/data/services/types";
import { defaultCta } from "@/data/services/shared";
import { getOfferingImage } from "@/data/services/offering-images";
import { buildServicePath } from "@/lib/service-tree";
import { sectors } from "@/data/sectors";
import {
  getServiceSectorImage,
  serviceMedia,
} from "@/data/services/service-media";
import { SectorVisual } from "@/components/sector/SectorVisual";
import { sanitizePublicCopy } from "@/lib/public-copy";
import { siteConfig, telHref } from "@/data/site";

const heroEase = [0.22, 1, 0.36, 1] as const;

type ServicePageTemplateProps = {
  category: ServiceCategory;
  node: ServiceNode;
  slug?: string[];
  breadcrumbs: { label: string; href: string }[];
};

const categoryImages: Record<string, string> = {
  security: serviceMedia.security.hub,
  cleaning: serviceMedia.cleaning.hub,
  concierge: serviceMedia.concierge.hub,
};

export function ServicePageTemplate({
  category,
  node,
  slug,
  breadcrumbs,
}: ServicePageTemplateProps) {
  const reduceMotion = useReducedMotion();
  const heroImage = node.heroImage ?? categoryImages[category.id];
  const heroTitle = sanitizePublicCopy(node.heroTitle);
  const heroDescription = sanitizePublicCopy(node.heroDescription);
  const offerings = (node.offerings ?? []).map((offering) => ({
    ...offering,
    title: sanitizePublicCopy(offering.title),
    description: sanitizePublicCopy(offering.description),
  }));
  const offeringItems = offerings.map((offering, index) => ({
    title: offering.title,
    description: offering.description,
    image: getOfferingImage(offering, node.planKey, index),
    href: offering.slug
      ? buildServicePath(
          category.basePath,
          slug ? [...slug, offering.slug] : [offering.slug]
        )
      : undefined,
  }));
  const faqs = (node.faqs ?? []).map((item) => ({
    ...item,
    question: sanitizePublicCopy(item.question),
    answer: sanitizePublicCopy(item.answer),
  }));
  const relatedSectors = sectors.filter((sector) =>
    sector.services.some((service) => service.href.startsWith(category.basePath))
  );
  const parentHref =
    breadcrumbs.length > 1
      ? breadcrumbs[breadcrumbs.length - 2]?.href
      : "/services";
  const backLabel =
    breadcrumbs.length > 1
      ? breadcrumbs[breadcrumbs.length - 2]?.label ?? "Services"
      : "Services";

  return (
    <>
      <section className="overflow-x-clip px-0 pt-[5.75rem] sm:px-4 sm:pt-32 lg:px-5">
        <div className="relative min-h-[62vh] overflow-hidden rounded-none bg-chrome py-14 sm:min-h-[68vh] sm:rounded-[2rem] sm:py-20">
          {heroImage ? (
            <motion.div
              className="absolute inset-0"
              initial={reduceMotion ? false : { scale: 1.06, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.15, ease: heroEase }}
            >
              <Image
                src={heroImage}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          ) : null}
          <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
          <Container className="relative z-10">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: heroEase }}
            >
              <Link
                href={parentHref}
                className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to {backLabel}
              </Link>
              <Breadcrumbs
                light
                className="mb-6"
                items={[{ label: "Services", href: "/services" }, ...breadcrumbs]}
              />
            </motion.div>
            <motion.p
              className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent-light"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: heroEase }}
            >
              {category.label}
            </motion.p>
            <motion.h1
              className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: heroEase }}
            >
              {heroTitle}
            </motion.h1>
            <motion.p
              className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: heroEase }}
            >
              {heroDescription}
            </motion.p>
            <motion.div
              className="mt-7 flex w-full flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: heroEase }}
            >
              <Button href="/request-a-quote" size="lg" className="w-full sm:w-auto">
                Discuss Your Requirements
              </Button>
              <Button
                href={telHref(siteConfig.phoneAlt)}
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Phone className="h-4 w-4" />
                Call {siteConfig.phoneAlt}
              </Button>
            </motion.div>
          </Container>
        </div>
      </section>

      {offeringItems.length > 0 ? (
        <section className="relative overflow-hidden bg-surface py-16 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 12% 0%, rgba(11, 31, 58, 0.06), transparent 46%), radial-gradient(ellipse at 90% 100%, rgba(30, 111, 217, 0.08), transparent 50%)",
            }}
          />
          <Container className="relative">
            <Reveal className="mb-10 max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Services
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {sanitizePublicCopy(node.offeringsTitle) || "What we provide"}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Service elements that can be combined into a site-specific plan.
              </p>
            </Reveal>
            <ServiceOfferingsGrid items={offeringItems} />
          </Container>
        </section>
      ) : null}

      {node.whyChoose ? (
        <ServiceWhyChooseSection
          whyChoose={node.whyChoose}
          planKey={node.planKey}
          heroImage={heroImage}
        />
      ) : null}

      {node.seoBlock ? (
        <ServiceExpertiseSection
          seoBlock={node.seoBlock}
          planKey={node.planKey}
        />
      ) : null}

      {relatedSectors.length > 0 ? (
        <section className="relative overflow-hidden bg-surface py-16 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 88% 0%, rgba(30, 111, 217, 0.07), transparent 48%), radial-gradient(ellipse at 8% 100%, rgba(11, 31, 58, 0.06), transparent 46%)",
            }}
          />
          <Container className="relative">
            <Reveal className="mb-10 max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Sectors
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Who we support
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Related environments where this service is commonly used.
              </p>
            </Reveal>
            <Stagger
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
              stagger={0.07}
            >
              {relatedSectors.map((sector) => (
                <StaggerItem key={sector.slug}>
                  <Link
                    href={`/sectors/${sector.slug}`}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1.5 sm:aspect-[3/4]"
                  >
                    <SectorVisual
                      image={getServiceSectorImage(
                        sector.slug,
                        sector.image,
                        category.id
                      )}
                      title={sector.title}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 20vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 transition-colors duration-300 group-hover:from-black/85" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                      <h3 className="text-base font-semibold leading-snug sm:text-lg">
                        {sector.title}
                      </h3>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white/90 sm:text-sm">
                        Explore
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </Container>
        </section>
      ) : null}

      {faqs.length > 0 ? (
        <section className="relative overflow-hidden bg-background py-16 sm:py-20">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(30, 111, 217, 0.06), transparent 48%)",
            }}
          />
          <Container className="relative max-w-3xl">
            <Reveal className="mb-10 text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                FAQs
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Frequently asked questions
              </h2>
            </Reveal>
            <Accordion items={faqs} />
          </Container>
        </section>
      ) : null}

      <CTABand
        title={defaultCta.title}
        buttonText={defaultCta.buttonText}
        buttonHref={defaultCta.buttonHref}
        variant="accent"
      />
    </>
  );
}
