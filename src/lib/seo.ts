import { siteConfig } from "@/data/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alliedforcegroup.com";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteUrl,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    vatID: siteConfig.vatNo,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Units A & B The Business Centre",
      addressLocality: "Romford",
      postalCode: "RM3 8EN",
      addressCountry: "GB",
    },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    url: siteUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.headOffice,
      addressCountry: "GB",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.headOfficeCoordinates.lat,
      longitude: siteConfig.headOfficeCoordinates.lng,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function canonical(path: string) {
  return `${siteUrl}${path}`;
}
