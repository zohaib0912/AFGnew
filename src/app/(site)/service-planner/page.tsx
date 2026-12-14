import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ServicePlanForm } from "@/components/forms/ServicePlanForm";
import { media } from "@/data/media";

export const metadata: Metadata = {
  title: "Service planner",
  description:
    "Tell us about your building and the services you want to look at. Allied Force Group will talk it through with you.",
  alternates: { canonical: "/service-planner" },
};

export default function ServicePlannerPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Plan your services"
        description="Tell us about your building and the services you want to look at. We will talk it through with you."
        image={media.approach}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Service planner", href: "/service-planner" },
        ]}
        secondaryCta={{ label: "Contact", href: "/contact" }}
      />
      <section className="bg-background py-16 sm:py-20">
        <Container className="max-w-3xl">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <ServicePlanForm />
          </div>
        </Container>
      </section>
    </>
  );
}
