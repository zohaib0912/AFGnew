import Image from "next/image";
import { ArrowRight, BarChart3, CheckCircle2, ClipboardList, MessageSquare, Search, Shield, Users, Video } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AccreditationCards } from "@/components/ui/AccreditationCards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectorCard } from "@/components/ui/SectorCard";
import { Accordion } from "@/components/ui/Accordion";
import { groupFamily, homeFaqs, homeProcess, homeServices, homeTechnology, whyAlliedForce, accreditation } from "@/data/home";
import { sectors } from "@/data/sectors";
import { media } from "@/data/media";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export { HeroSection } from "@/components/home/HeroSection";

export function TrustStrip() {
  return (
    <section className="relative overflow-x-clip py-10 sm:py-12 lg:py-14">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 88% 100%, rgba(30, 111, 217, 0.10), transparent 52%), radial-gradient(ellipse at 8% 0%, rgba(11, 31, 58, 0.07), transparent 46%)",
        }}
      />
      <Container className="relative">
        <Reveal className="mx-auto mb-6 max-w-5xl text-center sm:mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {accreditation.eyebrow}
          </p>
          <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
            {accreditation.titleLead}{" "}
            <span className="text-accent">{accreditation.titleAccent}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {accreditation.text}
          </p>
        </Reveal>
        <AccreditationCards />
      </Container>
    </section>
  );
}

export function ServicesPreview() {
  return (
    <section className="overflow-x-clip bg-background py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Eight disciplines. One contract. One reporting pack."
          description="Engineering, security, cleaning and statutory compliance managed as a single relationship — so an incident never falls between two suppliers."
        />
        <Stagger className="grid gap-5 sm:gap-6 sm:grid-cols-2 xl:grid-cols-4" stagger={0.08}>
          {homeServices.slice(0, 4).map((service) => (
            <StaggerItem key={service.href} className="h-full min-w-0">
              <ServiceCard {...service} />
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <Button href="/services" variant="outline">
            View more
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

const commitmentIcons = {
  shield: Shield,
  users: Users,
  clipboard: ClipboardList,
};

export function WhyAlliedForceSection() {
  return (
    <section className="overflow-x-clip bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {whyAlliedForce.eyebrow}
            </p>
            <h2 className="max-w-xl font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
              {whyAlliedForce.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {whyAlliedForce.description}
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {whyAlliedForce.checks.map((item, index) => (
                <Reveal
                  as="li"
                  key={item}
                  delay={index * 0.05}
                  className="flex items-start gap-2.5 text-sm font-medium text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span>{item}</span>
                </Reveal>
              ))}
            </ul>
            <div className="mt-9">
              <Button href="/why-us">
                Learn why us
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.12}>
            <div className="relative min-h-[360px] overflow-hidden rounded-[1.5rem] sm:min-h-[420px] sm:rounded-[1.75rem] md:min-h-[460px] lg:rounded-[2rem]">
              <Image
                src={media.commitment}
                alt="Allied Force Group team supporting client sites"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: "var(--hero-overlay)" }}
              />
              <div className="relative z-10 flex h-full min-h-[360px] flex-col justify-center p-6 text-white sm:min-h-[420px] sm:p-7 md:min-h-[460px] md:p-10">
                <h3 className="font-serif text-2xl font-semibold sm:text-3xl">
                  {whyAlliedForce.commitmentTitle}
                </h3>
                <ul className="mt-8 space-y-6">
                  {whyAlliedForce.commitments.map((item) => {
                    const Icon = commitmentIcons[item.icon];
                    return (
                      <li key={item.title} className="flex gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-semibold">{item.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-white/80">
                            {item.text}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function GroupFamilySection() {
  return (
    <section className="overflow-x-clip bg-surface py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={groupFamily.eyebrow}
          title={groupFamily.title}
          description={groupFamily.description}
        />
        <Stagger
          className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          stagger={0.08}
        >
          {groupFamily.companies.map((company) => (
            <StaggerItem key={company.id} className="h-full min-w-0">
              <a
                href={company.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-border/80 bg-card p-5 transition-colors hover:border-accent/40 hover:bg-background sm:p-6"
              >
                {company.badge ? (
                  <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {company.badge}
                  </p>
                ) : (
                  <span className="mb-4 block h-[1.1rem]" aria-hidden />
                )}

                <div className="relative mb-5 h-14 w-full max-w-[11rem]">
                  <Image
                    src={company.logo}
                    alt={company.logoAlt}
                    fill
                    sizes="176px"
                    className="object-contain object-left"
                  />
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {company.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {company.tagline}
                </p>
                {company.description ? (
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {company.description}
                  </p>
                ) : (
                  <span className="flex-1" aria-hidden />
                )}

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                  Visit site
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export function SectorsPreview() {
  return (
    <section className="overflow-x-clip bg-background py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Sectors"
          title="Facilities management for different environments"
          description="Each site has different risks and operating hours. We match security, cleaning and front-of-house support to the environment."
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3" stagger={0.1}>
          {sectors.slice(0, 3).map((sector) => (
            <StaggerItem key={sector.slug} className="h-full min-w-0">
              <SectorCard sector={sector} />
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <Button href="/sectors" variant="outline">
            View more
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

export function ApproachSection() {
  return (
    <section className="overflow-x-clip bg-surface py-16 sm:py-20">
      <Container>
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={media.approach}
                alt="Consultation and mobilisation planning"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our Approach"
              title="From first conversation to ongoing management"
              description="A straightforward four-step process used across security, cleaning and reception contracts."
            />
            <ol className="space-y-5">
              {homeProcess.map((step, index) => (
                <Reveal as="li" key={step.number} delay={index * 0.08} className="flex gap-4">
                  <span className="font-serif text-2xl font-semibold text-accent">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-8" delay={0.15}>
              <Button href="/why-us" variant="outline">
                Discover why us
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

const technologyIcons = {
  clipboard: ClipboardList,
  users: Users,
  search: Search,
  chart: BarChart3,
  message: MessageSquare,
  video: Video,
};

export function TechnologyPreview() {
  return (
    <section className="relative overflow-x-clip bg-background py-16 sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 12% 0%, rgba(11, 31, 58, 0.07), transparent 46%), radial-gradient(ellipse at 92% 100%, rgba(30, 111, 217, 0.10), transparent 52%)",
        }}
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {homeTechnology.eyebrow}
            </p>
            <h2 className="max-w-xl font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
              {homeTechnology.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {homeTechnology.description}
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {homeTechnology.items.map((item, index) => {
                const Icon = technologyIcons[item.icon];
                return (
                  <Reveal as="li" key={item.title} delay={index * 0.06}>
                    <div className="flex gap-3 rounded-2xl border border-border/80 bg-card p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{item.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">{item.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
            <div className="mt-9">
              <Button href="/technology">
                Explore our technology
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.12}>
            <div className="relative min-h-[420px] overflow-hidden rounded-[1.75rem] sm:min-h-[500px] sm:rounded-[2rem]">
              <Image
                src={media.technology}
                alt="Operations team reviewing site reporting and monitoring"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(12, 18, 38, 0.15) 0%, rgba(12, 18, 38, 0.72) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 z-10 p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
                  Site operations
                </p>
                <p className="mt-2 max-w-sm font-serif text-2xl font-semibold leading-snug text-white">
                  {homeTechnology.imageCaption}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function HomeFaqSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(30, 111, 217, 0.08), transparent 48%)",
        }}
      />
      <Container className="relative max-w-3xl">
        <Reveal className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            FAQs
          </p>
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Questions procurement teams ask first
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
            Straight answers about services, quotes and how we work. Coverage and
            hours are agreed in your service plan.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion items={homeFaqs} />
        </Reveal>
        <Reveal className="mt-8 text-center" delay={0.16}>
          <Button href="/faq" variant="outline">
            View all FAQs
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
