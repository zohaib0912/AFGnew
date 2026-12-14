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
    subtitle: "One contract, one team",
    description:
      "Engineering, site services and security managed together, with a single point of contact, one reporting pack and a shared escalation route.",
    href: "/services/integrated-facilities-management",
  },
  {
    number: "02",
    title: "Hard FM",
    subtitle: "Mechanical, electrical & fabric",
    description:
      "Planned and reactive maintenance across HVAC, power, plumbing, fabric and fire and life-safety support, recorded against the asset register.",
    href: "/services/hard-fm",
  },
  {
    number: "03",
    title: "Soft services",
    subtitle: "Cleaning, waste & presentation",
    description:
      "Daily and periodic cleaning, hygiene, front of house, grounds and segregated waste handling, delivered to a written specification.",
    href: "/services/cleaning",
  },
  {
    number: "04",
    title: "Security personnel",
    subtitle: "Guarding, patrols & keyholding",
    description:
      "SIA-licensed officers for guarding, patrols, keyholding and reception security. Delivery arrangements confirmed following site review.",
    href: "/services/security",
  },
  {
    number: "05",
    title: "Security systems",
    subtitle: "CCTV, access control & alarms",
    description:
      "Systems delivered alongside personnel under one reporting pack so incidents are not split across suppliers.",
    href: "/services/security-systems",
  },
  {
    number: "06",
    title: "Water compliance",
    subtitle: "Legionella & water hygiene",
    description:
      "Risk assessment, monitoring and record-keeping with evidence captured at the point of work.",
    href: "/services/water-compliance",
  },
  {
    number: "07",
    title: "Vacant property management",
    subtitle: "Inspect, secure, handback",
    description:
      "Empty buildings inspected, secured, maintained and prepared for handback with photographic evidence at every visit.",
    href: "/services/vacant-property-management",
  },
  {
    number: "08",
    title: "Sustainability and energy",
    subtitle: "Responsible delivery",
    description:
      "Energy efficiency and responsible delivery reporting aligned to your estate and procurement requirements.",
    href: "/services/consultancy",
  },
];

const process = [
  { title: "Survey", text: "Site review, scope and written specification before mobilisation." },
  { title: "Mobilise", text: "Inductions, access planning and named account contact go live." },
  { title: "Operate", text: "Evidence captured at the point of work and reported in one pack." },
  { title: "Review", text: "Structured reviews against the plan we agreed with you." },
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
        secondaryCta={{ label: "Explore sectors", href: "/sectors" }}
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
              Eight service families
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              The eight service families
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Each family has its own page setting out what is included. Take one line or
              combine them under integrated management.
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
              Why this catalogue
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
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              How we deliver
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Survey → Mobilise → Operate → Review
            </h2>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
            {process.map((step, index) => (
              <StaggerItem key={step.title}>
                <article className="rounded-2xl border border-border/80 bg-card p-5">
                  <span className="text-xs font-bold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              For estates and procurement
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
        title="Tell us what your estate needs. We will tell you what it actually requires."
        buttonText="Discuss your requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
