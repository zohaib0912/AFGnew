"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import {
  formatPostDate,
  getBlogCategories,
  type BlogPostCard,
} from "@/data/blog";
import { cn } from "@/lib/utils";

type InsightsPageContentProps = {
  posts: BlogPostCard[];
};

export function InsightsPageContent({ posts }: InsightsPageContentProps) {
  const categories = useMemo(() => ["All", ...getBlogCategories()], []);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  // Featured layout only on All with enough posts; category filters use a full card grid.
  const useFeatured = activeCategory === "All" && filtered.length > 3;
  const featured = useFeatured ? filtered[0] : null;
  const gridPosts = useFeatured ? filtered.slice(1) : filtered;

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Field notes from live contracts"
        description="Nine pieces on mobilisation, statutory compliance, water safety records, specification writing and the technology that earns its place — written from contracts we actually run."
        primaryCta={{ label: "Discuss your requirements", href: "/contact" }}
        secondaryCta={{ label: "Browse resources", href: "/resources" }}
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
        ]}
      />

      <section className="bg-surface py-14 sm:py-16 lg:py-20">
        <Container>
          <Reveal className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Library
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Browse by topic
              </h2>
            </div>
            <p className="text-sm text-muted">
              {filtered.length} article{filtered.length === 1 ? "" : "s"}
            </p>
          </Reveal>

          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  activeCategory === category
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-card text-muted hover:border-accent/40 hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {featured ? (
            <Reveal key={`featured-${featured.slug}`} className="mb-8 sm:mb-10">
              <Link
                href={`/insights/${featured.slug}`}
                className="group grid overflow-hidden rounded-[1.5rem] border border-border/80 bg-card shadow-[0_24px_60px_-40px_rgba(11,31,58,0.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-36px_rgba(11,31,58,0.5)] sm:rounded-[1.75rem] lg:grid-cols-2"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-chrome lg:aspect-auto lg:min-h-[360px]">
                  {featured.image ? (
                    <Image
                      src={featured.image}
                      alt={featured.imageAlt ?? featured.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-brand-gradient" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-chrome/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-chrome/10" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                    Featured
                  </span>
                </div>

                <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-12">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {featured.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl lg:text-[2.1rem] lg:leading-tight">
                    {featured.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {featured.excerpt}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
                    <span>{formatPostDate(featured.publishedAt)}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {featured.readingMinutes} min read
                    </span>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                    Read article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ) : null}

          {gridPosts.length > 0 ? (
            <Stagger
              key={activeCategory}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              stagger={0.06}
              trigger="load"
            >
              {gridPosts.map((post) => (
                <StaggerItem key={post.id}>
                  <ArticleCard post={post} />
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <p className="rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center text-muted">
              No articles in this category yet.
            </p>
          )}
        </Container>
      </section>

      <CTABand
        title="Need advice for your estate?"
        subtitle="Talk to us about mobilisation, compliance, cleaning or security-led integrated FM."
        buttonText="Discuss your requirements"
        buttonHref="/contact"
        variant="accent"
      />
    </>
  );
}

function ArticleCard({ post }: { post: BlogPostCard }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border/80 bg-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_22px_50px_-30px_rgba(11,31,58,0.35)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        {post.image ? (
          <Image
            src={post.image}
            alt={post.imageAlt ?? post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-brand-gradient opacity-80" />
        )}
        <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/70 pt-4 text-xs uppercase tracking-[0.12em] text-muted">
          <span>{formatPostDate(post.publishedAt)}</span>
          <span className="inline-flex items-center gap-1 normal-case tracking-normal">
            <Clock className="h-3.5 w-3.5" />
            {post.readingMinutes} min
          </span>
        </div>
      </div>
    </Link>
  );
}
