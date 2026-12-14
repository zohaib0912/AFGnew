import { postsA } from "./blog-posts-a";
import { postsB } from "./blog-posts-b";

export type BlogPostBodyBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  image?: string;
  imageAlt?: string;
  seoTitle?: string;
  body: BlogPostBodyBlock[];
};

export type BlogPostCard = Omit<BlogPost, "body">;

function readingMinutesFromBody(body: BlogPostBodyBlock[]): number {
  const words = body.reduce((total, block) => {
    if (block.type === "ul") {
      return total + block.items.join(" ").split(/\s+/).length;
    }
    return total + block.text.split(/\s+/).length;
  }, 0);
  return Math.max(4, Math.round(words / 200));
}

const rawPosts: Omit<BlogPost, "readingMinutes">[] = [...postsA, ...postsB];

export const blogPosts: BlogPost[] = rawPosts.map((post) => ({
  ...post,
  readingMinutes: readingMinutesFromBody(post.body),
}));

export function formatPostDate(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function getBlogPosts(): BlogPostCard[] {
  return [...blogPosts]
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .map(({ body: _body, ...card }) => card);
}

export function getRecentBlogPosts(limit = 3): BlogPostCard[] {
  return getBlogPosts().slice(0, limit);
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}

export function getBlogPostSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

export function getBlogCategories(): string[] {
  return [...new Set(blogPosts.map((post) => post.category))];
}
