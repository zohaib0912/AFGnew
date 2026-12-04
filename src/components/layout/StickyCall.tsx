import { Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig, telHref } from "@/data/site";

export function StickyCall() {
  return (
    <div className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex">
      <a
        href={telHref(siteConfig.phoneAlt)}
        className="rounded-lg bg-accent px-2.5 py-3.5 text-center text-[11px] font-bold uppercase tracking-wider text-white shadow-md transition-transform hover:-translate-x-0.5 [writing-mode:vertical-rl]"
      >
        Call Us
      </a>
      <a
        href={telHref(siteConfig.phoneAlt)}
        className="flex items-center gap-1.5 rounded-lg bg-brand px-2.5 py-3.5 text-[11px] font-bold text-white shadow-md transition-transform hover:-translate-x-0.5 [writing-mode:vertical-rl]"
      >
        <Phone className="h-3.5 w-3.5 rotate-90" />
        {siteConfig.phoneAlt}
      </a>
    </div>
  );
}

export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-background lg:hidden">
      <a
        href={telHref(siteConfig.phoneAlt)}
        className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-foreground"
      >
        <Phone className="h-4 w-4" />
        Call
      </a>
      <Link
        href="/request-a-quote"
        className="bg-accent py-3 text-center text-sm font-semibold text-white"
      >
        Discuss Your Requirements
      </Link>
    </div>
  );
}
