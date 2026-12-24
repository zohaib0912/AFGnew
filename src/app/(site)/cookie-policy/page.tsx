import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Allied Force Group uses cookies on this website: which are necessary, which are optional, and when analytics or marketing cookies load.",
  alternates: { canonical: "/cookie-policy" },
};

const sections = [
  {
    title: "Necessary cookies",
    content:
      "These cookies are required for the website to function, including storing your cookie preferences and theme choice.",
  },
  {
    title: "Analytics cookies",
    content:
      "Used only if you opt in. They help us understand how the site is used. They are not loaded until you accept them.",
  },
  {
    title: "Marketing cookies",
    content:
      "Used only if you opt in. Allied Force Group does not currently load marketing tags unless a future tool is added and consented to.",
  },
];

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero title="Cookie Policy" breadcrumbs={[{ label: "Cookie Policy", href: "/cookie-policy" }]} />
      <section className="bg-background py-16">
        <Container className="max-w-3xl space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="mb-3 font-serif text-xl font-semibold">{section.title}</h2>
              <p className="leading-relaxed text-muted">{section.content}</p>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
