import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { BlogPostHero } from "@/components/blog/BlogPostHero";
import { PostBody } from "@/components/blog/PostBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { Container } from "@/components/ui/Container";
import {
  formatPostDate,
  getBlogPostBySlug,
  getBlogPosts,
  getBlogPostSlugs,
} from "@/data/blog";
import { articleJsonLd, pageTitle } from "@/lib/seo";

/** The service page each article belongs with. */
const relatedServices: Record<string, { label: string; href: string }> = {
  "mobilising-a-multi-site-contract": {
    label: "Integrated facilities management",
    href: "/services/integrated-facilities-management",
  },
  "statutory-compliance-who-owns-what": { label: "Hard FM services", href: "/services/hard-fm" },
  "water-compliance-records-that-stand-up": {
    label: "Water compliance services",
    href: "/services/water-compliance",
  },
  "writing-a-cleaning-specification-that-survives-audit": {
    label: "Soft FM services",
    href: "/services/cleaning",
  },
  "vacant-property-security-without-theatre": {
    label: "Vacant property management",
    href: "/services/vacant-property-management",
  },
  "energy-and-sustainability-reporting-for-estates": {
    label: "Sustainability and energy",
    href: "/services/consultancy",
  },
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: pageTitle(post.seoTitle ?? post.title),
    description: post.excerpt,
    alternates: { canonical: `/insights/${slug}` },
    ...(["personnel-screening-in-practice", "reception-that-protects-and-welcomes"].includes(slug)
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      url: `/insights/${slug}`,
      ...(post.image ? { images: [{ url: post.image, alt: post.imageAlt ?? post.title }] } : {}),
    },
  };
}

export default async function InsightPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getBlogPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const service = relatedServices[post.slug];

  return (
    <article>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.excerpt,
          path: `/insights/${post.slug}`,
          image: post.image,
          publishedAt: post.publishedAt,
        })}
      />
      <BlogPostHero post={post} />

      <section className="border-b border-border/70 bg-surface py-6">
        <Container className="max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              { label: post.title, href: `/insights/${post.slug}` },
            ]}
            className="mb-4"
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <span className="font-medium uppercase tracking-[0.14em] text-accent">
              {post.category}
            </span>
            <span aria-hidden>·</span>
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.readingMinutes} min read
            </span>
          </div>
        </Container>
      </section>

      <section className="bg-background py-14 sm:py-20">
        <Container className="max-w-3xl">
          <p className="text-xl font-medium leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed">
            {post.excerpt}
          </p>
          <div className="mt-10">
            <PostBody blocks={post.body} />
          </div>
          {service ? (
            <p className="mt-10 text-base text-muted sm:text-lg">
              Related service:{" "}
              <Link
                href={service.href}
                className="font-medium text-accent underline-offset-4 hover:underline"
              >
                {service.label}
              </Link>
            </p>
          ) : null}
          <div className="mt-14 flex flex-wrap gap-3 border-t border-border pt-10">
            <Button href="/contact">Discuss your requirements</Button>
            <Button href="/insights" variant="outline">
              All facilities management insights
            </Button>
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-border/70 bg-surface py-14 sm:py-16">
          <Container>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              More articles
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/insights/${item.slug}`}
                  className="group rounded-2xl border border-border/80 bg-card p-5 transition-[transform,border-color] hover:-translate-y-0.5 hover:border-accent/30"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-foreground group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CTABand
        title="Need facilities management support?"
        buttonText="Discuss Your Requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </article>
  );
}
