import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { csrPage } from "@/data/pages";

export const metadata: Metadata = {
  title: "Health and Safety",
  description: "Allied Force Group health and safety policies, covering risk assessment, violence at work, driving at work and related procedures.",
  alternates: { canonical: "/health-safety" },
};

const policy = csrPage.policies.find((item) =>
  item.title.toLowerCase().includes("risk assessment")
);

export default function HealthSafetyPage() {
  return (
    <>
      <PageHero
        title="Health and Safety"
        breadcrumbs={[{ label: "Health & Safety", href: "/health-safety" }]}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl space-y-4 text-muted">
          <p>
            Allied Force Group publishes operational policies covering risk assessment,
            violence at work, driving at work and related procedures. The documents
            below are the company source — this page does not invent additional legal text.
          </p>
          {policy ? (
            <a href={policy.href} className="font-semibold text-accent underline" target="_blank" rel="noopener noreferrer">
              Download the Risk Assessment Policy (PDF)
            </a>
          ) : null}
        </Container>
      </section>
    </>
  );
}
