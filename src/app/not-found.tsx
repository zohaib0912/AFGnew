import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-32 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          404
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold">Page not found</h1>
        <p className="mt-4 max-w-md text-muted">
          The page you requested is not available. Return home or explore our services.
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
        <form action="/search" className="mt-8 w-full max-w-md">
          <label htmlFor="q" className="sr-only">
            Search
          </label>
          <input
            id="q"
            name="q"
            placeholder="Search services, sectors and insights"
            className="input-field"
          />
        </form>
      </main>
      <Footer />
    </>
  );
}
