import Image from "next/image";
import type { BlogPost } from "@/data/blog";

type BlogPostHeroProps = {
  post: Pick<BlogPost, "title" | "category" | "image" | "imageAlt">;
};

export function BlogPostHero({ post }: BlogPostHeroProps) {
  return (
    <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-chrome pb-16 pt-32">
      {post.image ? (
        <Image
          src={post.image}
          alt={post.imageAlt ?? post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      ) : null}
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
          {post.category}
        </span>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold text-white sm:text-5xl">
          {post.title}
        </h1>
      </div>
    </section>
  );
}
