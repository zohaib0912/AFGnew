import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { privacyPage } from "@/data/pages";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Allied Force Group Ltd collects, uses and protects personal information under UK GDPR — website enquiries, contracts and recruitment.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={privacyPage.title}
        description={`Last updated ${privacyPage.lastUpdated}. How we collect, use and protect personal information.`}
        breadcrumbs={[{ label: "Privacy Policy", href: "/privacy-policy" }]}
      />
      <section className="bg-background py-16 sm:py-20">
        <Container className="max-w-3xl">
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {privacyPage.intro}
          </p>

          <div className="mt-12 space-y-10">
            {privacyPage.sections.map((section) => (
              <article key={section.title}>
                <h2 className="font-serif text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {section.title}
                </h2>
                {"paragraphs" in section && section.paragraphs
                  ? section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 text-sm leading-relaxed text-muted sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))
                  : null}
                {"bullets" in section && section.bullets ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {"paragraphsAfter" in section && section.paragraphsAfter
                  ? section.paragraphsAfter.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 text-sm leading-relaxed text-muted sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))
                  : null}
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
