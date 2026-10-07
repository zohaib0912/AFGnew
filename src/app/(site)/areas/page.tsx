import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { Reveal } from "@/components/motion/Reveal";
import { UkCoverageMap } from "@/components/coverage/UkCoverageMap";
import { siteConfig } from "@/data/site";
import { media } from "@/data/media";
import { ukRegions } from "@/data/uk-coverage";

export const metadata: Metadata = {
  title: "UK coverage",
  description:
    "Ten UK regions supported under one Allied Force Group contract and one point of contact.",
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Coverage"
        title="UK-wide, region by region"
        description="Ten regions supported under one contract and one point of contact. Scope and delivery arrangements are confirmed following a site review."
        image={media.commercial}
        breadcrumbs={[
          { label: "Coverage", href: "/areas" },
          { label: "UK coverage", href: "/areas#regions" },
        ]}
        secondaryCta={{ label: "Global locations", href: "/locations" }}
      />

      <section id="regions" className="bg-background py-16 sm:py-20">
        <Container>
          <Reveal className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Coverage map
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Explore the ten regions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Hover any region on the map to see how we cover that part of the UK.
              Head office: London Canary Wharf.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <UkCoverageMap />
          </Reveal>

          <Reveal className="mt-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Region directory
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ukRegions.map((region) => (
                <article
                  key={region.id}
                  className="rounded-2xl border border-border/80 bg-card p-4"
                >
                  <h3 className="text-sm font-semibold text-foreground">{region.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {region.cities.slice(0, 3).join(" · ")}
                    {region.cities.length > 3 ? "…" : ""}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-10 text-sm text-muted">
            Registered office: {siteConfig.headOffice}.{" "}
            <Link href="/locations" className="font-semibold text-accent hover:underline">
              View global locations →
            </Link>
          </Reveal>
        </Container>
      </section>

      <CTABand
        title="Tell us what your estate needs."
        buttonText="Discuss your requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
