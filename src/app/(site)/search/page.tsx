import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { serviceCategories } from "@/data/services";
import { sectors } from "@/data/sectors";
import { mainNav } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

type PageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: PageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();

  const pages = [
    ...mainNav.flatMap((item) => [
      { title: item.label, href: item.href },
      ...(item.children ?? []).map((child) => ({ title: child.label, href: child.href })),
    ]),
    ...serviceCategories.map((item) => ({ title: item.label, href: item.basePath })),
    ...sectors.map((item) => ({ title: item.title, href: `/sectors/${item.slug}` })),
  ];

  const results = query
    ? pages.filter((item) => item.title.toLowerCase().includes(query))
    : [];

  return (
    <>
      <PageHero title="Search" breadcrumbs={[{ label: "Search", href: "/search" }]} />
      <section className="bg-background py-16">
        <Container className="max-w-2xl">
          <form className="mb-8">
            <label htmlFor="q" className="mb-2 block text-sm font-medium">
              Search
            </label>
            <input
              id="q"
              name="q"
              defaultValue={q}
              className="input-field"
              placeholder="Services, sectors, company pages"
            />
          </form>
          {query && results.length === 0 ? (
            <p className="text-muted">No results for “{q}”.</p>
          ) : null}
          <ul className="space-y-3">
            {results.map((item) => (
              <li key={item.href + item.title}>
                <Link href={item.href} className="font-semibold text-accent hover:underline">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
