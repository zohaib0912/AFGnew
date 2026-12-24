import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How Allied Force Group makes this website easier to use, with clear headings, labelled forms and image descriptions, and how to report a barrier.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        title="Accessibility"
        description="We aim to make this website usable for as many people as possible."
        breadcrumbs={[{ label: "Accessibility", href: "/accessibility" }]}
      />
      <section className="bg-background py-16">
        <Container className="max-w-3xl space-y-4 text-muted leading-relaxed">
          <p>
            Pages use semantic headings, labelled forms, visible focus states and
            alternative text on informative images. Motion is reduced when your
            device requests it.
          </p>
          <p>
            If you find a barrier, email info@alliedforcegroup.com and we will work to
            improve it.
          </p>
        </Container>
      </section>
    </>
  );
}
