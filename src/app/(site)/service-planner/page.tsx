import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ServicePlanForm } from "@/components/forms/ServicePlanForm";
import { media } from "@/data/media";

export const metadata: Metadata = {
  title: "Plan your facilities services",
  description:
    "Tell Allied Force Group about your building and the facilities services you're thinking about, and we'll get in touch to talk it through.",
  alternates: { canonical: "/service-planner" },
  robots: { index: false, follow: true },
};

export default function ServicePlannerPage() {
  return (
    <>
      <PageHero
        title="Plan your facilities services"
        description="Use this short form to tell us about your building and the services you're thinking about. We'll get in touch to talk it through. If you already know what you need, the quote form asks for a little more detail."
        image={media.approach}
        breadcrumbs={[{ label: "Plan your facilities services", href: "/service-planner" }]}
        secondaryCta={{ label: "Request a quote", href: "/request-a-quote" }}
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
