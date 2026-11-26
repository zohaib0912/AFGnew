import type { SVGProps } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { siteConfig, telHref } from "@/data/site";
import { Logo } from "@/components/layout/Logo";
import { cn } from "@/lib/utils";

function LinkedInIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("fill-current", className)}
      aria-hidden="true"
      {...props}
    >
      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.48h4.56V24H.22V8.48zM8.34 8.48h4.37v2.12h.06c.61-1.16 2.1-2.38 4.32-2.38 4.62 0 5.47 3.04 5.47 7v8.78h-4.56v-7.78c0-1.86-.03-4.25-2.59-4.25-2.59 0-2.99 2.02-2.99 4.11V24H8.34V8.48z" />
    </svg>
  );
}

function FacebookIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("fill-current", className)}
      aria-hidden="true"
      {...props}
    >
      <path d="M22.68 0H1.32C.59 0 0 .59 0 1.32v21.36C0 23.41.59 24 1.32 24h11.5v-9.29H9.69V11.1h3.13V8.41c0-3.1 1.89-4.79 4.66-4.79 1.32 0 2.46.1 2.79.14v3.24h-1.92c-1.5 0-1.79.71-1.79 1.76v2.31h3.59l-.47 3.61h-3.12V24h6.12c.73 0 1.32-.59 1.32-1.32V1.32C24 .59 23.41 0 22.68 0z" />
    </svg>
  );
}

function InstagramIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("fill-current", className)}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.7.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm6.41-11.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z" />
    </svg>
  );
}

const socialLinks = [
  { href: siteConfig.social.linkedin, label: "LinkedIn", icon: LinkedInIcon },
  { href: siteConfig.social.facebook, label: "Facebook", icon: FacebookIcon },
  { href: siteConfig.social.instagram, label: "Instagram", icon: InstagramIcon },
].filter((item) => item.href);

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="h-1 bg-brand-gradient" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[1600px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-3">
            <Logo height={56} className="mb-5" />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Allied Force Group delivers security, engineering and site services
              across eight disciplines, ten UK regions and three international
              offices — under one contract, one reporting pack and one named
              accountable contact.
            </p>
            {socialLinks.length > 0 ? (
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <item.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            ) : null}
          </div>

          <FooterColumn title="Services" links={footerNav.services} />
          <FooterColumn title="Sectors" links={footerNav.sectors} />
          <FooterColumn title="Company" links={footerNav.company} />

          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={telHref(siteConfig.phone)}
                  className="flex items-center gap-3 text-muted transition-colors hover:text-accent"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-accent">
                    <Phone className="h-4 w-4" />
                  </span>
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={telHref(siteConfig.phoneAlt)}
                  className="flex items-center gap-3 text-muted transition-colors hover:text-accent"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-accent">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    {siteConfig.phoneAlt}
                    <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-accent">
                      {siteConfig.phoneAltLabel}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-muted transition-colors hover:text-accent"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-accent">
                    <Mail className="h-4 w-4" />
                  </span>
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <h3 className="mb-4 mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Offices
            </h3>
            <ul className="space-y-4 text-sm">
              {siteConfig.offices.map((office) => (
                <li key={office.city} className="flex items-start gap-3 text-muted">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-accent">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-semibold text-foreground">
                      {office.city} <span className="font-normal text-muted">— {office.role}</span>
                    </span>
                    {office.address}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-card">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            &copy; 2026 {siteConfig.legalName}. Registered in England and Wales.
            Company No. {siteConfig.companyReg}. Registered office:{" "}
            {siteConfig.registeredOffice}.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {footerNav.legal.map((link) => (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                className="transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="lg:col-span-2">
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
