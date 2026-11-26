import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { siteConfig, telHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Speak to Allied Force Group about new requirements, live contracts and tender enquiries. London headquarters, with offices in Frankfurt and New York.",
  alternates: { canonical: "/contact" },
};

const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  `${siteConfig.headOfficeCoordinates.lat},${siteConfig.headOfficeCoordinates.lng}`
)}&z=17&hl=en&ie=UTF8&output=embed`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Speak to the group directly"
        description="New requirements, live contracts and tender enquiries. London headquarters, with offices in Frankfurt and New York."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        primaryCta={{ label: "Discuss Your Requirements", href: "/request-a-quote" }}
        secondaryCta={{ label: "Call Us", href: telHref(siteConfig.phone) }}
      />

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Offices
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Three offices. One group.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              London is the contracting base for UK work. Frankfurt and New York are points of
              contact for regional enquiries — scope and local delivery are confirmed after a
              site review.
            </p>
          </Reveal>

          <Stagger className="grid gap-6 md:grid-cols-3 md:gap-7" stagger={0.08}>
            {siteConfig.offices.map((office, index) => (
              <StaggerItem key={office.city}>
                <article className="flex h-full flex-col rounded-[1.5rem] border border-border/80 bg-card p-7 shadow-[0_12px_40px_-28px_rgba(11,31,58,0.18)] sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {String(index + 1).padStart(2, "0")} / {office.country}
                  </p>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
                    {office.city}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-accent">{office.role}</p>
                  <address className="mt-6 not-italic text-sm leading-relaxed text-muted">
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <div className="mt-5 space-y-1.5">
                    <a
                      href={telHref(office.phone)}
                      className="block text-sm font-semibold text-foreground transition-colors hover:text-accent"
                    >
                      {office.phone}
                    </a>
                    <a
                      href={`mailto:${office.email}`}
                      className="block text-sm font-semibold text-accent transition-colors hover:underline"
                    >
                      {office.email}
                    </a>
                  </div>
                  <p className="mt-6 flex-1 text-sm leading-relaxed text-muted">
                    {office.description}
                  </p>
                  <Link
                    href={office.cta.href}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    {office.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="bg-background py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold">Get in touch</h2>
            <ul className="mt-6 space-y-4 text-muted">
              <li>
                <a
                  href={telHref(siteConfig.phone)}
                  className="inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Phone className="h-4 w-4 text-accent" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={telHref(siteConfig.phoneAlt)}
                  className="inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Phone className="h-4 w-4 text-accent" />
                  {siteConfig.phoneAlt}
                  <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                    {siteConfig.phoneAltLabel}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 hover:text-foreground"
                >
                  <Mail className="h-4 w-4 text-accent" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Allied Force Group Head Office"
                src={mapUrl}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="mb-6 font-serif text-2xl font-semibold">Send a message</h2>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
