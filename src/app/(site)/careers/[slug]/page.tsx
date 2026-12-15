import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { vacanciesPage } from "@/data/pages";
import { confirmation } from "@/data/confirmation";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  if (!confirmation.vacanciesLive) return [];
  return vacanciesPage.jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = vacanciesPage.jobs.find((item) => item.slug === slug);
  if (!job || !confirmation.vacanciesLive) return { title: "Vacancy", robots: { index: false, follow: false } };
  return {
    title: job.headline,
    description: job.jobPurpose.slice(0, 150),
    alternates: { canonical: `/careers/${job.slug}` },
    robots: { index: false, follow: true },
  };
}

export default async function CareerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const job = vacanciesPage.jobs.find((item) => item.slug === slug);
  if (!job || !confirmation.vacanciesLive) notFound();

  return (
    <>
      <PageHero
        title={job.headline}
        description={`${job.meta.location} · ${job.meta.workingHours}`}
        breadcrumbs={[
          { label: "Vacancies", href: "/vacancies" },
          { label: job.headline, href: `/careers/${job.slug}` },
        ]}
        primaryCta={{ label: "Apply", href: vacanciesPage.typeformApplyUrl }}
        secondaryCta={{ label: "All vacancies", href: "/vacancies" }}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl space-y-8">
          <p className="text-lg leading-relaxed text-muted">{job.jobPurpose}</p>
          {job.responsibilities.map((group) => (
            <div key={group.title}>
              <h2 className="font-serif text-xl font-semibold">{group.title}</h2>
              <ul className="mt-3 space-y-2 text-muted">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="font-serif text-xl font-semibold">Requirements</h2>
            <ul className="mt-3 space-y-2 text-muted">
              {job.qualifications.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Button href="/vacancies">Back to vacancies</Button>
        </Container>
      </section>
    </>
  );
}
