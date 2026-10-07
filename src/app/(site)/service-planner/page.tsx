import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ServicePlanForm } from "@/components/forms/ServicePlanForm";
import { media } from "@/data/media";

export const metadata: Metadata = {
  title: "Scope your estate in four fields",
  description:
    "Tell us the sites, the sectors and the services in scope. Allied Force Group will talk it through.",
  alternates: { canonical: "/service-planner" },
};

export default function ServicePlannerPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Scope your estate in four fields"
        description="Tell us the sites, the sectors and the services in scope. We will talk it through and confirm a practical delivery model following a site review."
        image={media.approach}
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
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
