import { JsonLd } from "@/components/seo/JsonLd";
import { RichSections, plain } from "@/components/service/RichSections";
import { CTABand } from "@/components/ui/CTABand";
import { PageHero } from "@/components/ui/PageHero";
import type { RichPageData } from "@/content/rich/types";
import { faqJsonLd, serviceJsonLd } from "@/lib/seo";

/** Service page built from the copy in src/content/rich. PageHero adds the breadcrumb data. */
export function RichServicePage({
  page,
  withServiceData = true,
}: {
  page: RichPageData;
  withServiceData?: boolean;
}) {
  const path = `/services/${page.slug}`;
  const intro = page.intro.flatMap((b) => (b.t === "p" ? [plain(b.text)] : [])).join(" ");

  return (
    <>
      {withServiceData ? (
        <JsonLd data={serviceJsonLd({ name: page.name, description: page.description, path })} />
      ) : null}
      {page.faqs.length > 0 ? (
        <JsonLd data={faqJsonLd(page.faqs.map((f) => ({ question: f.q, answer: plain(f.a) })))} />
      ) : null}
      <PageHero
        eyebrow={page.name}
        title={page.h1}
        description={intro}
        image={page.image}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: page.name, href: path },
        ]}
        secondaryCta={{ label: "Call 0333 577 9988", href: "tel:03335779988" }}
      />
      <RichSections sections={page.sections} faqs={page.faqs} />
      <CTABand
        title={page.ctaTitle || "Talk to us about your building"}
        subtitle={page.ctaText}
        buttonText="Discuss your requirements"
        buttonHref="/request-a-quote"
        variant="accent"
      />
    </>
  );
}
