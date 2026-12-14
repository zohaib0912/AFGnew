import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { media } from "@/data/media";
import { servicesHubSeo } from "@/data/services-hub-seo";

export const metadata: Metadata = {
  title: servicesHubSeo.metaTitle,
  description: servicesHubSeo.metaDescription,
  alternates: { canonical: "/services" },
};

const catalogue = [
  {
    number: "01",
    title: "Integrated FM",
    subtitle: "Services brought together",
    description: "Our service lines brought together and run by the same team.",
    href: "/services/integrated-facilities-management",
  },
  {
    number: "02",
    title: "Hard FM",
    subtitle: "The building and its systems",
    description: "The building itself: its fabric and the systems that keep it running.",
    href: "/services/hard-fm",
  },
  {
    number: "03",
    title: "Soft services",
    subtitle: "Cleaning and day-to-day services",
    description: "The day-to-day services that keep a building clean and pleasant to use.",
    href: "/services/cleaning",
  },
  {
    number: "04",
    title: "Water compliance",
    subtitle: "Water hygiene and records",
    description: "Water hygiene for your building's water systems, and the records that go with it.",
    href: "/services/water-compliance",
  },
  {
    number: "05",
    title: "Vacant property management",
    subtitle: "Looking after empty buildings",
    description: "Looking after buildings while they are empty.",
    href: "/services/vacant-property-management",
  },
  {
    number: "06",
    title: "Sustainability and energy",
    subtitle: "Energy use and reporting",
    description: "Help with how your building uses energy and what you report about it.",
    href: "/services/consultancy",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesHubSeo.eyebrow}
        title={servicesHubSeo.title}
        description={servicesHubSeo.description}
        image={media.facilities}
        breadcrumbs={[{ label: "Services", href: "/services" }]}
        secondaryCta={{ label: "Request a quote", href: "/request-a-quote" }}
      />

      <section className="bg-background py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Overview
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {servicesHubSeo.introHeading}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {servicesHubSeo.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-surface py-16 sm:py-20">
        <Container className="relative">
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Six services
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              The six services
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Each service has its own page. Take one on its own or combine them under
              Integrated FM.
            </p>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2" stagger={0.07}>
            {catalogue.map((service) => (
              <StaggerItem key={service.href}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_16px_40px_rgba(11,31,58,0.10)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                      {service.number} / {service.subtitle}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-foreground group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    View service detail
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Why one facilities team
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {servicesHubSeo.whyHeading}
            </h2>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2" stagger={0.07}>
            {servicesHubSeo.why.map((item) => (
              <StaggerItem key={item.title}>
                <article className="h-full rounded-2xl border border-border/80 bg-card p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Your building
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {servicesHubSeo.seoArticleHeading}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {servicesHubSeo.seoArticle.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <CTABand
        title="Tell us about your building"
        buttonText="Request a quote"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
