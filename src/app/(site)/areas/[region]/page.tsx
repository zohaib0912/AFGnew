import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";
import { CTABand } from "@/components/ui/CTABand";

const regions = {
  london: {
    title: "Allied Force Group in London",
    description:
      "Security, cleaning, reception and facilities support delivered from our Romford head office for London organisations.",
  },
  uk: {
    title: "Allied Force Group across the UK",
    description:
      "Nationwide cover is arranged by contract. We do not publish invented postcode maps or response-time guarantees.",
  },
} as const;

type PageProps = { params: Promise<{ region: string }> };

export function generateStaticParams() {
  return Object.keys(regions).map((region) => ({ region }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { region } = await params;
  const data = regions[region as keyof typeof regions];
  if (!data) return { title: "Area" };
  return { title: data.title, description: data.description };
}

export default async function AreaPage({ params }: PageProps) {
  const { region } = await params;
  const data = regions[region as keyof typeof regions];
  if (!data) notFound();

  return (
    <>
      <PageHero
        title={data.title}
        description={data.description}
        breadcrumbs={[
          { label: "Areas", href: "/areas" },
          { label: data.title, href: `/areas/${region}` },
        ]}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl space-y-4 text-muted">
          <p>
            Services available: security, soft services, front of house, consultancy and
            integrated facilities support.
          </p>
          <p>Contact: {siteConfig.phone} · {siteConfig.email}</p>
          <p>Head office: {siteConfig.headOffice}</p>
        </Container>
      </section>
      <CTABand title="Request local support" buttonText="Discuss Your Requirements" buttonHref="/request-a-quote" />
    </>
  );
}
