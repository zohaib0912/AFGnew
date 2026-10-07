import { Button } from "@/components/ui/Button";

export default function SiteNotFound() {
  return (
    <section className="px-4 py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">
        The page you requested is not available.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Back to Home</Button>
        <Button href="/services" variant="outline">
          Explore Services
        </Button>
        <Button href="/contact" variant="ghost">
          Contact Us
        </Button>
      </div>
    </section>
  );
}
