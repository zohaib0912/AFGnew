import Link from "next/link";
import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import type { RichBlock, RichPageData } from "@/content/rich/types";

const SITE = "https://alliedforcegroup.com";

const plain = (text: string) =>
  text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");

/** Renders [text](href) and **bold** from the audited copy. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3]) {
      out.push(
        <strong key={k++} className="font-semibold text-foreground">
          {m[3]}
        </strong>,
      );
    } else {
      const cls = "font-medium text-accent underline-offset-4 hover:underline";
      out.push(
        m[2].startsWith("/") ? (
          <Link key={k++} href={m[2]} className={cls}>
            {m[1]}
          </Link>
        ) : (
          <a key={k++} href={m[2]} className={cls}>
            {m[1]}
          </a>
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Block({ block, lead }: { block: RichBlock; lead?: boolean }) {
  switch (block.t) {
    case "p":
      return (
        <p
          className={
            lead
              ? "text-lg leading-relaxed text-foreground sm:text-xl"
              : "text-base leading-relaxed text-muted sm:text-lg"
          }
        >
          {inline(block.text)}
        </p>
      );
    case "ul":
      return (
        <ul className="grid gap-3 sm:grid-cols-2">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-2xl border border-border/80 bg-card p-4 text-base text-foreground"
            >
              <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span>{inline(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="space-y-3">
          {block.items.map((item, i) => (
            <li
              key={item}
              className="flex gap-4 rounded-2xl border border-border/80 bg-card p-4 sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-sm font-bold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="pt-2 text-base text-foreground">{inline(item)}</span>
            </li>
          ))}
        </ol>
      );
    case "check":
      return (
        <ul className="space-y-3 rounded-2xl border border-border/80 bg-card p-5 sm:p-6">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base text-foreground">
              <CheckCircle2 aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>{inline(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-2xl border border-border/80 bg-card">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="bg-surface">
                {block.head.map((h, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold text-foreground">
                    {h || <span className="sr-only">Topic</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-border/70 align-top">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="px-4 py-3 font-semibold text-foreground">
                        {inline(cell)}
                      </th>
                    ) : (
                      <td key={c} className="px-4 py-3 text-muted">
                        {inline(cell)}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cta":
      return (
        <Link
          href={block.href}
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          {block.label}
        </Link>
      );
  }
}

export function RichServicePage({ page }: { page: RichPageData }) {
  const url = `${SITE}/services/${page.slug}`;
  const first = page.intro[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.name,
        url,
        description: page.description,
        provider: { "@type": "Organization", name: "Allied Force Group", url: SITE },
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: page.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow={page.name}
        title={page.h1}
        description={first && first.t === "p" ? plain(first.text) : page.description}
        image={page.image}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: page.name, href: `/services/${page.slug}` },
        ]}
        secondaryCta={{ label: "Call 0333 577 9988", href: "tel:+443335779988" }}
      />

      {page.sections.map((section, idx) => (
        <section
          key={section.h}
          className={`${idx % 2 === 0 ? "bg-background" : "bg-surface"} py-14 sm:py-20`}
        >
          <Container className="max-w-4xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {String(idx + 1).padStart(2, "0")}
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {section.h}
            </h2>
            <div className="mt-6 space-y-6">
              {section.blocks.map((b, i) => (
                <Block key={i} block={b} lead={i === 0 && b.t === "p"} />
              ))}
              {section.kind === "faq" ? (
                <div className="space-y-3">
                  {page.faqs.map((f) => (
                    <details
                      key={f.q}
                      className="group rounded-2xl border border-border/80 bg-card p-5 open:shadow-sm"
                    >
                      <summary className="cursor-pointer text-base font-semibold text-foreground sm:text-lg">
                        {f.q}
                      </summary>
                      <p className="mt-3 text-base leading-relaxed text-muted">{inline(f.a)}</p>
                    </details>
                  ))}
                </div>
              ) : null}
            </div>
          </Container>
        </section>
      ))}

      <CTABand
        title={page.ctaTitle || "Talk to us about your building"}
        subtitle={`${page.ctaText} Call 0333 577 9988.`}
        buttonText="Discuss your requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
